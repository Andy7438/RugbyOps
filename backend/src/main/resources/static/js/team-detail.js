// Team Detail Page JavaScript

var mockTeam = {
    id: '1',
    name: 'Senior A',
    level: 'senior',
    ageGroup: '18+',
    coachId: '1',
    coachName: 'Coach Thompson',
    trainingDay: 'Tuesday, Thursday',
    trainingTime: '19:00 - 21:00',
    venue: 'Simply Rugby Ground',
    stats: {
        matchesPlayed: 12,
        wins: 9,
        draws: 1,
        losses: 2,
        winRate: '75%'
    },
    players: [
        { id: '1', name: 'John Smith', position: 'Prop', status: 'active' },
        { id: '6', name: 'Lisa Anderson', position: 'Centre', status: 'active' },
        { id: '10', name: 'Tom Wilson', position: 'Fly Half', status: 'injured' },
        { id: '11', name: 'Harry Brown', position: 'Wing', status: 'active' },
        { id: '12', name: 'Ben Davis', position: 'Lock', status: 'active' }
    ]
};

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'chairperson' && user.role !== 'coach' && user.role !== 'membership_assistant') {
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
    
    loadTeamDetails();
});

function loadTeamDetails() {
    var teamId = getQueryParam('id');
    
    document.getElementById('teamName').textContent = mockTeam.name;
    document.getElementById('teamLevel').textContent = getTeamLevelLabel(mockTeam.level);
    document.getElementById('coachName').textContent = mockTeam.coachName;
    document.getElementById('playerCount').textContent = mockTeam.players.length;
    document.getElementById('winRate').textContent = mockTeam.stats.winRate;
    
    document.getElementById('level').textContent = getTeamLevelLabel(mockTeam.level);
    document.getElementById('ageGroup').textContent = mockTeam.ageGroup;
    document.getElementById('trainingDay').textContent = mockTeam.trainingDay;
    document.getElementById('trainingTime').textContent = mockTeam.trainingTime;
    document.getElementById('venue').textContent = mockTeam.venue;
    
    document.getElementById('matchesPlayed').textContent = mockTeam.stats.matchesPlayed;
    document.getElementById('wins').textContent = mockTeam.stats.wins;
    document.getElementById('draws').textContent = mockTeam.stats.draws;
    document.getElementById('losses').textContent = mockTeam.stats.losses;
    
    renderRoster();
}

function renderRoster() {
    var tbody = document.getElementById('rosterTable');
    tbody.innerHTML = '';
    
    for (var i = 0; i < mockTeam.players.length; i++) {
        var player = mockTeam.players[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + player.name + '</td>' +
            '<td>' + player.position + '</td>' +
            '<td><span class="badge ' + getPlayerStatusBadge(player.status) + '">' + capitalizeFirst(player.status) + '</span></td>';
        
        tbody.appendChild(row);
    }
}

function getPlayerStatusBadge(status) {
    var badges = {
        'active': 'badge-success',
        'injured': 'badge-warning',
        'suspended': 'badge-danger'
    };
    return badges[status] || 'badge-info';
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function goBack() {
    window.location.href = '../dashboard/team-list.html';
}

function editTeam() {
    var teamId = getQueryParam('id') || mockTeam.id;
    window.location.href = 'team-form.html?id=' + teamId;
}
