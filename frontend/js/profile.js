// Profile Page JavaScript

// Mock skill data
var mockSkills = {
    passing: 4,
    tackling: 3,
    kicking: 4,
    ballControl: 3,
    teamwork: 5
};

// Mock attendance data
var mockAttendance = [
    { date: '2026-03-15', training: 'Team Practice', status: 'present' },
    { date: '2026-03-12', training: 'Fitness Training', status: 'present' },
    { date: '2026-03-08', training: 'Team Practice', status: 'late' },
    { date: '2026-03-05', training: 'Skills Session', status: 'present' },
    { date: '2026-03-01', training: 'Team Practice', status: 'absent' }
];

// Mock match data
var mockMatches = [
    { date: '2026-03-13', opponent: 'Watsonians', result: 'Win 24-18' },
    { date: '2026-03-06', opponent: 'Currie RFC', result: 'Draw 31-31' },
    { date: '2026-02-27', opponent: 'Heriots', result: 'Loss 15-22' },
    { date: '2026-02-20', opponent: 'Edinburgh Accies', result: 'Win 28-14' }
];

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!requireAuth()) {
        return;
    }
    
    // Get current user
    var user = getCurrentUser();
    
    // Update page with user data
    updateProfileData(user);
    
    // Setup tab navigation
    setupTabs();
    
    // Load records
    loadRecords();
    
    // Form handlers
    setupForms(user);
});

function updateProfileData(user) {
    // Update sidebar
    var avatarInitial = document.getElementById('avatarInitial');
    var profileName = document.getElementById('profileName');
    var profileRole = document.getElementById('profileRole');
    var userName = document.getElementById('userName');
    
    if (avatarInitial) {
        avatarInitial.textContent = (user.name || user.username).charAt(0).toUpperCase();
    }
    
    if (profileName) {
        profileName.textContent = user.name || user.username;
    }
    
    if (profileRole) {
        profileRole.textContent = getRoleDisplayName(user.role);
    }
    
    if (userName) {
        userName.textContent = user.name || user.username;
    }
    
    // Update form
    document.getElementById('username').value = user.username;
    document.getElementById('email').value = user.email;
    document.getElementById('fullName').value = user.name || '';
    document.getElementById('phone').value = user.phone || '';
    document.getElementById('memberType').value = getRoleDisplayName(user.role);
    document.getElementById('complianceStatus').value = 'Valid';
}

function setupTabs() {
    var menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(function(item) {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all
            menuItems.forEach(function(mi) {
                mi.classList.remove('active');
            });
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Hide all tabs
            var tabs = document.querySelectorAll('.tab-content');
            tabs.forEach(function(tab) {
                tab.classList.remove('active');
            });
            
            // Show selected tab
            var tabId = this.getAttribute('data-tab') + '-tab';
            var selectedTab = document.getElementById(tabId);
            if (selectedTab) {
                selectedTab.classList.add('active');
            }
        });
    });
}

function loadRecords() {
    // Load skills
    var skillGrid = document.getElementById('skillGrid');
    skillGrid.innerHTML = '';
    
    var skillLabels = {
        passing: 'Passing',
        tackling: 'Tackling',
        kicking: 'Kicking',
        ballControl: 'Ball Control',
        teamwork: 'Teamwork'
    };
    
    for (var key in mockSkills) {
        var skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        skillItem.innerHTML = 
            '<div class="skill-name">' + skillLabels[key] + '</div>' +
            '<div class="skill-value">' + mockSkills[key] + '/5</div>';
        skillGrid.appendChild(skillItem);
    }
    
    // Load attendance
    var attendanceTable = document.getElementById('attendanceTable');
    attendanceTable.innerHTML = '';
    
    for (var i = 0; i < mockAttendance.length; i++) {
        var attendance = mockAttendance[i];
        var row = document.createElement('tr');
        row.innerHTML = 
            '<td>' + formatDate(attendance.date) + '</td>' +
            '<td>' + attendance.training + '</td>' +
            '<td><span class="badge ' + getAttendanceBadgeClass(attendance.status) + '">' + getAttendanceLabel(attendance.status) + '</span></td>';
        attendanceTable.appendChild(row);
    }
    
    // Load matches
    var matchTable = document.getElementById('matchTable');
    matchTable.innerHTML = '';
    
    for (var i = 0; i < mockMatches.length; i++) {
        var match = mockMatches[i];
        var row = document.createElement('tr');
        row.innerHTML = 
            '<td>' + formatDate(match.date) + '</td>' +
            '<td>vs ' + match.opponent + '</td>' +
            '<td>' + match.result + '</td>';
        matchTable.appendChild(row);
    }
}

function setupForms(user) {
    // Profile form
    var profileForm = document.getElementById('profileForm');
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        var email = document.getElementById('email').value.trim();
        var fullName = document.getElementById('fullName').value.trim();
        var phone = document.getElementById('phone').value.trim();
        
        // Validation
        if (!email) {
            showAlert('Please enter email', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showAlert('Please enter a valid email', 'error');
            return;
        }
        
        // Update user
        var result = updateProfile({
            email: email,
            name: fullName,
            phone: phone
        });
        
        if (result.success) {
            showAlert('Profile updated successfully', 'success');
            
            // Update display
            document.getElementById('profileName').textContent = fullName;
            document.getElementById('userName').textContent = fullName;
            document.getElementById('avatarInitial').textContent = fullName.charAt(0).toUpperCase();
        } else {
            showAlert(result.message, 'error');
        }
    });
    
    // Password form
    var passwordForm = document.getElementById('passwordForm');
    passwordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        var currentPassword = document.getElementById('currentPassword').value;
        var newPassword = document.getElementById('newPassword').value;
        var confirmPassword = document.getElementById('confirmPassword').value;
        
        // Validation
        if (!currentPassword) {
            showAlert('Please enter current password', 'error');
            return;
        }
        
        if (!newPassword) {
            showAlert('Please enter new password', 'error');
            return;
        }
        
        if (newPassword.length < 6) {
            showAlert('Password must be at least 6 characters', 'error');
            return;
        }
        
        if (newPassword !== confirmPassword) {
            showAlert('Passwords do not match', 'error');
            return;
        }
        
        // Change password
        var result = changePassword(currentPassword, newPassword);
        
        if (result.success) {
            showAlert('Password changed successfully', 'success');
            passwordForm.reset();
        } else {
            showAlert(result.message, 'error');
        }
    });
}
