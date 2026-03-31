// Member Form Page JavaScript

var isEditMode = false;

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'membership_assistant') {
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
    
    var memberId = getQueryParam('id');
    if (memberId) {
        isEditMode = true;
        document.getElementById('pageTitle').textContent = 'Edit Member';
        loadMemberData(memberId);
    }
    
    document.getElementById('memberType').addEventListener('change', function() {
        var guardianSection = document.getElementById('guardianSection');
        if (this.value === 'youth_player') {
            guardianSection.style.display = 'block';
        } else {
            guardianSection.style.display = 'none';
        }
    });
    
    document.getElementById('memberForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveMember();
    });
});

function loadMemberData(id) {
    document.getElementById('memberId').value = id;
    document.getElementById('firstName').value = 'John';
    document.getElementById('lastName').value = 'Smith';
    document.getElementById('email').value = 'john.smith@email.com';
    document.getElementById('phone').value = '+44 7700 900001';
    document.getElementById('dob').value = '1995-03-15';
    document.getElementById('memberType').value = 'player_member';
    document.getElementById('teamId').value = '1';
    document.getElementById('position').value = 'forward';
}

function saveMember() {
    var firstName = document.getElementById('firstName').value.trim();
    var lastName = document.getElementById('lastName').value.trim();
    var email = document.getElementById('email').value.trim();
    var memberType = document.getElementById('memberType').value;
    
    if (!firstName || !lastName) {
        showAlert('Please enter first and last name', 'error');
        return;
    }
    
    if (!email) {
        showAlert('Please enter email address', 'error');
        return;
    }
    
    if (!memberType) {
        showAlert('Please select member type', 'error');
        return;
    }
    
    if (isEditMode) {
        showAlert('Member updated successfully', 'success');
    } else {
        showAlert('Member added successfully', 'success');
    }
    
    setTimeout(function() {
        window.location.href = '../dashboard/member-list.html';
    }, 1500);
}

function goBack() {
    window.location.href = '../dashboard/member-list.html';
}
