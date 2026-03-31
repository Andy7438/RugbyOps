// Standings Page JavaScript

var mockStandings = [
    { position: 1, team: 'Senior A', played: 12, won: 9, drawn: 1, lost: 2, pointsFor: 285, pointsAgainst: 145, pointsDiff: 140, points: 47 },
    { position: 2, team: 'Edinburgh RFC', played: 12, won: 8, drawn: 2, lost: 2, pointsFor: 260, pointsAgainst: 160, pointsDiff: 100, points: 44 },
    { position: 3, team: 'Glasgow Hawks', played: 12, won: 7, drawn: 2, lost: 3, pointsFor: 240, pointsAgainst: 180, pointsDiff: 60, points: 40 },
    { position: 4, team: 'Aberdeen RFC', played: 12, won: 6, drawn: 1, lost: 5, pointsFor: 210, pointsAgainst: 200, pointsDiff: 10, points: 33 },
    { position: 5, team: 'Dundee RFC', played: 12, won: 5, drawn: 1, lost: 6, pointsFor: 190, pointsAgainst: 220, pointsDiff: -30, points: 29 },
    { position: 6, team: 'Stirling County', played: 12, won: 4, drawn: 2, lost: 6, pointsFor: 175, pointsAgainst: 230, pointsDiff: -55, points: 26 },
    { position: 7, team: 'Perthshire RFC', played: 12, won: 3, drawn: 1, lost: 8, pointsFor: 150, pointsAgainst: 260, pointsDiff: -110, points: 19 },
    { position: 8, team: 'Watsonians', played: 12, won: 2, drawn: 1, lost: 9, pointsFor: 130, pointsAgainst: 280, pointsDiff: -150, points: 15 }
];

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'event_assistant' && user.role !== 'chairperson' && user.role !== 'coach') {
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
    
    document.getElementById('standingsTitle').textContent = 'Scottish League Division 1 - Standings';
    
    renderStandings();
});

function renderStandings() {
    var tbody = document.getElementById('standingsTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < mockStandings.length; i++) {
        var team = mockStandings[i];
        var row = document.createElement('tr');
        
        if (team.position <= 2) {
            row.classList.add('promotion-zone');
        } else if (team.position >= 7) {
            row.classList.add('relegation-zone');
        }
        
        row.innerHTML = 
            '<td class="position">' + team.position + '</td>' +
            '<td class="team-name">' + team.team + '</td>' +
            '<td>' + team.played + '</td>' +
            '<td>' + team.won + '</td>' +
            '<td>' + team.drawn + '</td>' +
            '<td>' + team.lost + '</td>' +
            '<td>' + team.pointsFor + '</td>' +
            '<td>' + team.pointsAgainst + '</td>' +
            '<td>' + (team.pointsDiff > 0 ? '+' : '') + team.pointsDiff + '</td>' +
            '<td class="points"><strong>' + team.points + '</strong></td>';
        
        tbody.appendChild(row);
    }
}

function goBack() {
    window.location.href = 'competition-list.html';
}
