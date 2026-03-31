// Skill Assessment Page JavaScript

var mockPlayers = [
    { id: '1', name: 'John Smith', position: 'Forward', skills: { passing: 4, tackling: 3, kicking: 4, ballControl: 5, teamwork: 4 }, comment: 'Great improvement', modified: false },
    { id: '6', name: 'Lisa Anderson', position: 'Back', skills: { passing: 5, tackling: 4, kicking: 4, ballControl: 4, teamwork: 5 }, comment: 'Excellent team player', modified: false },
    { id: '3', name: 'Michael Brown', position: 'Forward', skills: { passing: 3, tackling: 4, kicking: 3, ballControl: 3, teamwork: 4 }, comment: 'Work on ball handling', modified: false }
];

var skillCategories = ['passing', 'tackling', 'kicking', 'ballControl', 'teamwork'];

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'coach') {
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
    
    renderAssessmentTable();
});

function loadTeamPlayers() {
    var teamId = document.getElementById('teamSelect').value;
    if (!teamId) {
        document.getElementById('assessmentTableBody').innerHTML = '<tr><td colspan="8" style="text-align: center;">Please select a team</td></tr>';
        return;
    }
    renderAssessmentTable();
}

function renderAssessmentTable() {
    var tbody = document.getElementById('assessmentTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < mockPlayers.length; i++) {
        var player = mockPlayers[i];
        var row = document.createElement('tr');
        row.id = 'player-' + player.id;
        
        var html = '<td>' + player.name + ' <small>(' + player.position + ')</small></td>';
        
        for (var j = 0; j < skillCategories.length; j++) {
            var skill = skillCategories[j];
            var rating = player.skills[skill] || 0;
            html += '<td>' +
                '<select class="skill-select" data-player="' + player.id + '" data-skill="' + skill + '" onchange="updateSkill(\'' + player.id + '\', \'' + skill + '\', this.value)">' +
                '<option value="0"' + (rating === 0 ? ' selected' : '') + '>-</option>' +
                '<option value="1"' + (rating === 1 ? ' selected' : '') + '>1</option>' +
                '<option value="2"' + (rating === 2 ? ' selected' : '') + '>2</option>' +
                '<option value="3"' + (rating === 3 ? ' selected' : '') + '>3</option>' +
                '<option value="4"' + (rating === 4 ? ' selected' : '') + '>4</option>' +
                '<option value="5"' + (rating === 5 ? ' selected' : '') + '>5</option>' +
                '</select></td>';
        }
        
        html += '<td>' +
            '<textarea class="comment-input" data-player="' + player.id + '" onchange="updateComment(\'' + player.id + '\', this.value)">' + (player.comment || '') + '</textarea>' +
            '</td>';
        
        html += '<td>' +
            '<button class="action-btn edit" onclick="savePlayerAssessment(\'' + player.id + '\')">Save</button>' +
            '</td>';
        
        row.innerHTML = html;
        tbody.appendChild(row);
    }
}

function updateSkill(playerId, skill, value) {
    for (var i = 0; i < mockPlayers.length; i++) {
        if (mockPlayers[i].id === playerId) {
            mockPlayers[i].skills[skill] = parseInt(value);
            mockPlayers[i].modified = true;
            break;
        }
    }
}

function updateComment(playerId, value) {
    for (var i = 0; i < mockPlayers.length; i++) {
        if (mockPlayers[i].id === playerId) {
            mockPlayers[i].comment = value;
            mockPlayers[i].modified = true;
            break;
        }
    }
}

function savePlayerAssessment(playerId) {
    for (var i = 0; i < mockPlayers.length; i++) {
        if (mockPlayers[i].id === playerId) {
            mockPlayers[i].modified = false;
            break;
        }
    }
    showAlert('Assessment saved for player', 'success');
}

function saveAllAssessments() {
    var hasChanges = false;
    for (var i = 0; i < mockPlayers.length; i++) {
        if (mockPlayers[i].modified) {
            hasChanges = true;
            mockPlayers[i].modified = false;
        }
    }
    
    if (hasChanges) {
        showAlert('All assessments saved successfully', 'success');
    } else {
        showAlert('No changes to save', 'info');
    }
}

function exportAssessments() {
    showAlert('Export feature coming soon', 'info');
}
