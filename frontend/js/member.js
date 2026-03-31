// Member Page JavaScript

// Mock member data for demo
var mockMembers = [
    { id: '1', firstName: 'John', lastName: 'Smith', email: 'john.smith@email.com', phone: '+44 7700 900001', dob: '1995-03-15', memberType: 'player_member', complianceStatus: 'valid', teamId: '1', teamName: 'Senior A' },
    { id: '2', firstName: 'Emma', lastName: 'Wilson', email: 'emma.wilson@email.com', phone: '+44 7700 900002', dob: '2010-07-22', memberType: 'youth_player', complianceStatus: 'valid', teamId: '5', teamName: 'Junior U14' },
    { id: '3', firstName: 'Michael', lastName: 'Brown', email: 'michael.brown@email.com', phone: '+44 7700 900003', dob: '1998-11-08', memberType: 'player_member', complianceStatus: 'pending', teamId: '2', teamName: 'Senior B' },
    { id: '4', firstName: 'Sarah', lastName: 'Davis', email: 'sarah.davis@email.com', phone: '+44 7700 900004', dob: '2008-05-30', memberType: 'youth_player', complianceStatus: 'valid', teamId: '4', teamName: 'Midi U16' },
    { id: '5', firstName: 'David', lastName: 'Johnson', email: 'david.johnson@email.com', phone: '+44 7700 900005', dob: '1985-09-12', memberType: 'non_player_member', complianceStatus: 'valid', teamId: '', teamName: '' },
    { id: '6', firstName: 'Lisa', lastName: 'Anderson', email: 'lisa.anderson@email.com', phone: '+44 7700 900006', dob: '1992-01-25', memberType: 'player_member', complianceStatus: 'invalid', teamId: '1', teamName: 'Senior A' },
    { id: '7', firstName: 'James', lastName: 'Taylor', email: 'james.taylor@email.com', phone: '+44 7700 900007', dob: '2009-04-18', memberType: 'youth_player', complianceStatus: 'pending', teamId: '5', teamName: 'Junior U14' },
    { id: '8', firstName: 'Karen', lastName: 'White', email: 'karen.white@email.com', phone: '+44 7700 900008', dob: '1990-12-03', memberType: 'non_player_member', complianceStatus: 'valid', teamId: '', teamName: '' }
];

var currentPage = 1;
var pageSize = 10;
var filteredMembers = [];

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!requireAuth()) {
        return;
    }
    
    // Check permission
    var user = getCurrentUser();
    if (user.role !== 'membership_assistant' && user.role !== 'chairperson') {
        showAlert('You do not have permission to access this page', 'error');
        setTimeout(function() {
            window.location.href = 'dashboard.html';
        }, 2000);
        return;
    }
    
    // Update user name
    var userNameEl = document.getElementById('userName');
    if (userNameEl) {
        userNameEl.textContent = user.name || user.username;
    }
    
    // Load members
    filteredMembers = mockMembers.slice();
    renderMembers();
    
    // Form submit handler
    var memberForm = document.getElementById('memberForm');
    memberForm.addEventListener('submit', function(e) {
        e.preventDefault();
        saveMember();
    });
});

function searchMembers() {
    var nameSearch = document.getElementById('searchName').value.toLowerCase();
    var typeSearch = document.getElementById('searchType').value;
    var statusSearch = document.getElementById('searchStatus').value;
    
    filteredMembers = mockMembers.filter(function(member) {
        var fullName = (member.firstName + ' ' + member.lastName).toLowerCase();
        var nameMatch = !nameSearch || fullName.indexOf(nameSearch) !== -1;
        var typeMatch = !typeSearch || member.memberType === typeSearch;
        var statusMatch = !statusSearch || member.complianceStatus === statusSearch;
        
        return nameMatch && typeMatch && statusMatch;
    });
    
    currentPage = 1;
    renderMembers();
}

function resetSearch() {
    document.getElementById('searchName').value = '';
    document.getElementById('searchType').value = '';
    document.getElementById('searchStatus').value = '';
    
    filteredMembers = mockMembers.slice();
    currentPage = 1;
    renderMembers();
}

function renderMembers() {
    var tbody = document.getElementById('memberTableBody');
    tbody.innerHTML = '';
    
    var start = (currentPage - 1) * pageSize;
    var end = start + pageSize;
    var pageMembers = filteredMembers.slice(start, end);
    
    for (var i = 0; i < pageMembers.length; i++) {
        var member = pageMembers[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + member.id + '</td>' +
            '<td>' + member.firstName + ' ' + member.lastName + '</td>' +
            '<td>' + member.email + '</td>' +
            '<td>' + (member.phone || '-') + '</td>' +
            '<td><span class="badge ' + getMemberTypeBadge(member.memberType) + '">' + getMemberTypeLabel(member.memberType) + '</span></td>' +
            '<td><span class="badge ' + getComplianceBadgeClass(member.complianceStatus) + '">' + getComplianceLabel(member.complianceStatus) + '</span></td>' +
            '<td>' + (member.teamName || '-') + '</td>' +
            '<td>' +
                '<button class="action-btn view" onclick="viewMember(\'' + member.id + '\')">View</button>' +
                '<button class="action-btn edit" onclick="editMember(\'' + member.id + '\')">Edit</button>' +
                '<button class="action-btn delete" onclick="deleteMember(\'' + member.id + '\')">Delete</button>' +
            '</td>';
        
        tbody.appendChild(row);
    }
    
    renderPagination();
}

function getMemberTypeBadge(type) {
    var badges = {
        'player_member': 'badge-primary',
        'youth_player': 'badge-success',
        'non_player_member': 'badge-info'
    };
    return badges[type] || 'badge-info';
}

function renderPagination() {
    var pagination = document.getElementById('pagination');
    pagination.innerHTML = '';
    
    var totalPages = Math.ceil(filteredMembers.length / pageSize);
    
    if (totalPages <= 1) {
        return;
    }
    
    // Previous button
    var prevBtn = document.createElement('button');
    prevBtn.textContent = 'Previous';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = function() {
        if (currentPage > 1) {
            currentPage--;
            renderMembers();
        }
    };
    pagination.appendChild(prevBtn);
    
    // Page numbers
    for (var i = 1; i <= totalPages; i++) {
        var pageBtn = document.createElement('button');
        pageBtn.textContent = i;
        pageBtn.className = i === currentPage ? 'active' : '';
        pageBtn.onclick = (function(page) {
            return function() {
                currentPage = page;
                renderMembers();
            };
        })(i);
        pagination.appendChild(pageBtn);
    }
    
    // Next button
    var nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = function() {
        if (currentPage < totalPages) {
            currentPage++;
            renderMembers();
        }
    };
    pagination.appendChild(nextBtn);
}

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Add Member';
    document.getElementById('memberForm').reset();
    document.getElementById('memberId').value = '';
    showModal('memberModal');
}

function viewMember(id) {
    // In a real app, this would open a detail view
    showAlert('View member details - ID: ' + id, 'info');
}

function editMember(id) {
    var member = null;
    for (var i = 0; i < mockMembers.length; i++) {
        if (mockMembers[i].id === id) {
            member = mockMembers[i];
            break;
        }
    }
    
    if (!member) {
        showAlert('Member not found', 'error');
        return;
    }
    
    document.getElementById('modalTitle').textContent = 'Edit Member';
    document.getElementById('memberId').value = member.id;
    document.getElementById('firstName').value = member.firstName;
    document.getElementById('lastName').value = member.lastName;
    document.getElementById('email').value = member.email;
    document.getElementById('phone').value = member.phone || '';
    document.getElementById('dob').value = member.dob || '';
    document.getElementById('memberType').value = member.memberType;
    document.getElementById('teamId').value = member.teamId || '';
    
    showModal('memberModal');
}

function deleteMember(id) {
    if (!confirm('Are you sure you want to delete this member?')) {
        return;
    }
    
    // Remove from mock data
    for (var i = 0; i < mockMembers.length; i++) {
        if (mockMembers[i].id === id) {
            mockMembers.splice(i, 1);
            break;
        }
    }
    
    // Refresh list
    filteredMembers = mockMembers.slice();
    renderMembers();
    showAlert('Member deleted successfully', 'success');
}

function saveMember() {
    var memberId = document.getElementById('memberId').value;
    var firstName = document.getElementById('firstName').value.trim();
    var lastName = document.getElementById('lastName').value.trim();
    var email = document.getElementById('email').value.trim();
    var phone = document.getElementById('phone').value.trim();
    var dob = document.getElementById('dob').value;
    var memberType = document.getElementById('memberType').value;
    var teamId = document.getElementById('teamId').value;
    
    // Validation
    if (!firstName || !lastName) {
        showAlert('Please enter first and last name', 'error');
        return;
    }
    
    if (!email) {
        showAlert('Please enter email', 'error');
        return;
    }
    
    if (!memberType) {
        showAlert('Please select member type', 'error');
        return;
    }
    
    // Get team name
    var teamName = '';
    if (teamId) {
        var teams = {
            '1': 'Senior A',
            '2': 'Senior B',
            '3': 'Midi U18',
            '4': 'Midi U16',
            '5': 'Junior U14',
            '6': 'Junior U12'
        };
        teamName = teams[teamId] || '';
    }
    
    if (memberId) {
        // Update existing member
        for (var i = 0; i < mockMembers.length; i++) {
            if (mockMembers[i].id === memberId) {
                mockMembers[i].firstName = firstName;
                mockMembers[i].lastName = lastName;
                mockMembers[i].email = email;
                mockMembers[i].phone = phone;
                mockMembers[i].dob = dob;
                mockMembers[i].memberType = memberType;
                mockMembers[i].teamId = teamId;
                mockMembers[i].teamName = teamName;
                break;
            }
        }
        showAlert('Member updated successfully', 'success');
    } else {
        // Add new member
        var newMember = {
            id: generateId(),
            firstName: firstName,
            lastName: lastName,
            email: email,
            phone: phone,
            dob: dob,
            memberType: memberType,
            complianceStatus: 'pending',
            teamId: teamId,
            teamName: teamName
        };
        mockMembers.push(newMember);
        showAlert('Member added successfully', 'success');
    }
    
    closeModal();
    filteredMembers = mockMembers.slice();
    renderMembers();
}

function closeModal() {
    hideModal('memberModal');
}
