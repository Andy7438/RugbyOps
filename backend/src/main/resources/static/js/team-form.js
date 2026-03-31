// Team Form Page JavaScript

var isEditMode = false;

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'chairperson') {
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
    
    var teamId = getQueryParam('id');
    if (teamId) {
        isEditMode = true;
        document.getElementById('pageTitle').textContent = 'Edit Team';
        loadTeamData(teamId);
    }
    
    document.getElementById('teamForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveTeam();
    });
});

function loadTeamData(id) {
    document.getElementById('teamId').value = id;
    document.getElementById('teamName').value = 'Senior A';
    document.getElementById('level').value = 'senior';
    document.getElementById('ageGroup').value = '18+';
    document.getElementById('coachId').value = '1';
    document.getElementById('trainingDay').value = 'Tuesday, Thursday';
    document.getElementById('trainingTime').value = '19:00 - 21:00';
    document.getElementById('venue').value = 'Simply Rugby Ground';
}

function saveTeam() {
    var teamName = document.getElementById('teamName').value.trim();
    var level = document.getElementById('level').value;
    
    if (!teamName) {
        showAlert('Please enter team name', 'error');
        return;
    }
    
    if (!level) {
        showAlert('Please select team level', 'error');
        return;
    }
    
    if (isEditMode) {
        showAlert('Team updated successfully', 'success');
    } else {
        showAlert('Team created successfully', 'success');
    }
    
    setTimeout(function() {
        window.location.href = '../dashboard/team-list.html';
    }, 1500);
}

function goBack() {
    window.location.href = '../dashboard/team-list.html';
}
