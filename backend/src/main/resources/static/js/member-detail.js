// Member Detail Page JavaScript

var mockMember = {
    id: '1',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@email.com',
    phone: '+44 7700 900001',
    dob: '1995-03-15',
    memberType: 'player_member',
    complianceStatus: 'valid',
    teamId: '1',
    teamName: 'Senior A',
    position: 'Forward',
    joinedDate: '2023-09-01',
    compliance: [
        { name: 'Membership Fee', status: 'valid', expiryDate: '2026-08-31' },
        { name: 'Medical Certificate', status: 'valid', expiryDate: '2026-06-30' },
        { name: 'Insurance', status: 'valid', expiryDate: '2026-12-31' },
        { name: 'Safeguarding Training', status: 'pending', expiryDate: '2026-04-15' }
    ]
};

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'membership_assistant' && user.role !== 'chairperson') {
        showAlert('You do not have permission to access this page', 'error');
        setTimeout(function() {
            window.location.href = '../dashboard/dashboard.html';
        }, 2000);
        return;
    }
    
    var userNameEl = document.getElementById('userName');
    if (userNameEl) {
        userNameEl.textContent = user.name || user.username;
    }
    
    loadMemberDetails();
});

function loadMemberDetails() {
    var memberId = getQueryParam('id');
    
    document.getElementById('memberInitials').textContent = 
        mockMember.firstName.charAt(0) + mockMember.lastName.charAt(0);
    document.getElementById('memberName').textContent = 
        mockMember.firstName + ' ' + mockMember.lastName;
    document.getElementById('memberType').textContent = getMemberTypeLabel(mockMember.memberType);
    document.getElementById('memberType').className = 'badge ' + getMemberTypeBadge(mockMember.memberType);
    document.getElementById('memberStatus').textContent = getComplianceLabel(mockMember.complianceStatus);
    document.getElementById('memberStatus').className = 'badge ' + getComplianceBadgeClass(mockMember.complianceStatus);
    
    document.getElementById('memberEmail').textContent = mockMember.email;
    document.getElementById('memberPhone').textContent = mockMember.phone || '-';
    document.getElementById('memberDob').textContent = formatDate(mockMember.dob);
    document.getElementById('memberAge').textContent = calculateAge(mockMember.dob);
    
    document.getElementById('memberTeam').textContent = mockMember.teamName || '-';
    document.getElementById('memberPosition').textContent = mockMember.position || '-';
    document.getElementById('memberJoined').textContent = formatDate(mockMember.joinedDate);
    
    renderCompliance();
}

function getMemberTypeBadge(type) {
    var badges = {
        'player_member': 'badge-primary',
        'youth_player': 'badge-success',
        'non_player_member': 'badge-info'
    };
    return badges[type] || 'badge-info';
}

function calculateAge(dob) {
    if (!dob) return '-';
    var birthDate = new Date(dob);
    var today = new Date();
    var age = today.getFullYear() - birthDate.getFullYear();
    var monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

function renderCompliance() {
    var container = document.getElementById('complianceList');
    container.innerHTML = '';
    
    for (var i = 0; i < mockMember.compliance.length; i++) {
        var item = mockMember.compliance[i];
        var div = document.createElement('div');
        div.className = 'compliance-item';
        div.innerHTML = 
            '<span class="compliance-name">' + item.name + '</span>' +
            '<span class="badge ' + getComplianceBadgeClass(item.status) + '">' + getComplianceLabel(item.status) + '</span>' +
            '<span class="compliance-expiry">Expires: ' + formatDate(item.expiryDate) + '</span>';
        container.appendChild(div);
    }
}

function goBack() {
    window.location.href = '../dashboard/member-list.html';
}

function editMember() {
    var memberId = getQueryParam('id') || mockMember.id;
    window.location.href = 'member-form.html?id=' + memberId;
}
