// Common JavaScript Functions

// Get current user from localStorage
function getCurrentUser() {
    var userStr = localStorage.getItem('user');
    if (userStr) {
        try {
            return JSON.parse(userStr);
        } catch (e) {
            return null;
        }
    }
    return null;
}

// Save user to localStorage
function saveUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
}

// Remove user from localStorage
function removeUser() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
}

// Get token from localStorage
function getToken() {
    return localStorage.getItem('token');
}

// Check if user is logged in
function isLoggedIn() {
    return getToken() !== null && getCurrentUser() !== null;
}

// Check user role
function hasRole(role) {
    var user = getCurrentUser();
    if (user && user.role) {
        return user.role === role;
    }
    return false;
}

// Redirect to login if not authenticated
function requireAuth() {
    if (!isLoggedIn()) {
        window.location.href = '/pages/auth/login.html';
        return false;
    }
    return true;
}

// Redirect based on role
function redirectByRole() {
    var user = getCurrentUser();
    console.log('Redirecting user:', user);
    if (user) {
        switch (user.role) {
            case 'membership_assistant':
                window.location.href = '/pages/member/member-list.html';
                break;
            case 'coach':
                window.location.href = '/pages/player/skill-assessment.html';
                break;
            case 'event_assistant':
                window.location.href = '/pages/fixture/fixture-list.html';
                break;
            case 'chairperson':
                window.location.href = '/pages/dashboard/dashboard.html';
                break;
            case 'youth_player':
            case 'player_member':
                window.location.href = '/pages/dashboard/my-profile.html';
                break;
            case 'non_player_member':
                window.location.href = '/pages/dashboard/my-profile.html';
                break;
            default:
                window.location.href = '/pages/dashboard/dashboard.html';
        }
    }
}

// Format date
function formatDate(dateStr) {
    if (!dateStr) return '-';
    var date = new Date(dateStr);
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
}

// Format datetime
function formatDateTime(dateStr) {
    if (!dateStr) return '-';
    var date = new Date(dateStr);
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    var hours = String(date.getHours()).padStart(2, '0');
    var minutes = String(date.getMinutes()).padStart(2, '0');
    return year + '-' + month + '-' + day + ' ' + hours + ':' + minutes;
}

// Show alert message
function showAlert(message, type) {
    var alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-' + type;
    alertDiv.textContent = message;
    
    var container = document.querySelector('.main-content') || document.body;
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(function() {
        alertDiv.remove();
    }, 3000);
}

// Show modal
function showModal(modalId) {
    var modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
    }
}

// Hide modal
function hideModal(modalId) {
    var modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Get query parameter
function getQueryParam(param) {
    var urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Validate email
function isValidEmail(email) {
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Validate phone (UK format)
function isValidPhone(phone) {
    var regex = /^(\+44|0)[1-9]\d{8,9}$/;
    return regex.test(phone);
}

// Truncate text
function truncateText(text, maxLength) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// Get member type label
function getMemberTypeLabel(type) {
    var types = {
        'player_member': 'Player Member',
        'youth_player': 'Youth Player',
        'non_player_member': 'Non-Player Member'
    };
    return types[type] || type;
}

// Get compliance status label
function getComplianceLabel(status) {
    var statuses = {
        'valid': 'Valid',
        'pending': 'Pending',
        'invalid': 'Invalid'
    };
    return statuses[status] || status;
}

// Get compliance badge class
function getComplianceBadgeClass(status) {
    var classes = {
        'valid': 'badge-success',
        'pending': 'badge-warning',
        'invalid': 'badge-danger'
    };
    return classes[status] || 'badge-info';
}

// Get team level label
function getTeamLevelLabel(level) {
    var levels = {
        'junior': 'Junior',
        'midi': 'Midi',
        'senior': 'Senior'
    };
    return levels[level] || level;
}

// Get fixture status label
function getFixtureStatusLabel(status) {
    var statuses = {
        'upcoming': 'Upcoming',
        'completed': 'Completed',
        'rescheduled': 'Rescheduled',
        'cancelled': 'Cancelled'
    };
    return statuses[status] || status;
}

// Get fixture status badge class
function getFixtureBadgeClass(status) {
    var classes = {
        'upcoming': 'badge-primary',
        'completed': 'badge-success',
        'rescheduled': 'badge-warning',
        'cancelled': 'badge-danger'
    };
    return classes[status] || 'badge-info';
}

// Get match type label
function getMatchTypeLabel(type) {
    var types = {
        'league': 'League',
        'friendly': 'Friendly',
        'tournament': 'Tournament'
    };
    return types[type] || type;
}

// Get attendance status label
function getAttendanceLabel(status) {
    var statuses = {
        'present': 'Present',
        'absent': 'Absent',
        'late': 'Late'
    };
    return statuses[status] || status;
}

// Get attendance badge class
function getAttendanceBadgeClass(status) {
    var classes = {
        'present': 'badge-success',
        'absent': 'badge-danger',
        'late': 'badge-warning'
    };
    return classes[status] || 'badge-info';
}

// Get skill rating label
function getSkillLabel(rating) {
    var labels = {
        1: 'Beginner',
        2: 'Basic',
        3: 'Intermediate',
        4: 'Good',
        5: 'Excellent'
    };
    return labels[rating] || 'Not Rated';
}

// Initialize page header for dashboard pages
function initDashboardHeader() {
    var user = getCurrentUser();
    if (user) {
        var userNameEl = document.getElementById('userName');
        if (userNameEl) {
            userNameEl.textContent = user.name || user.username;
        }
    }
}

// Logout function
function logout() {
    removeUser();
    window.location.href = '/index.html';
}

// Initialize common elements
document.addEventListener('DOMContentLoaded', function() {
    // Add click event to logout buttons
    var logoutBtns = document.querySelectorAll('.logout-btn');
    logoutBtns.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    });
});
