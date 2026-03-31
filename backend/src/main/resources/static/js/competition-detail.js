// Competition Detail Page JavaScript

var mockCompetition = {
    id: '1',
    name: 'Scottish League Division 1',
    type: 'league',
    status: 'active',
    teams: 10,
    startDate: '2025-09-01',
    endDate: '2026-04-30',
    description: 'The premier rugby league in Scotland featuring the top 10 clubs.',
    matches: [
        { date: '2026-03-10', homeTeam: 'Senior A', homeScore: 28, awayTeam: 'Edinburgh RFC', awayScore: 15 },
        { date: '2026-03-03', homeTeam: 'Glasgow Hawks', homeScore: 21, awayTeam: 'Senior A', awayScore: 24 },
        { date: '2026-02-24', homeTeam: 'Senior A', homeScore: 35, awayTeam: 'Dundee RFC', awayScore: 12 },
        { date: '2026-02-17', homeTeam: 'Aberdeen RFC', homeScore: 18, awayTeam: 'Senior A', awayScore: 31 }
    ]
};

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'event_assistant' && user.role !== 'chairperson') {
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
    
    loadCompetitionDetails();
});

function loadCompetitionDetails() {
    document.getElementById('competitionTitle').textContent = mockCompetition.name;
    document.getElementById('competitionName').textContent = mockCompetition.name;
    document.getElementById('competitionStatus').textContent = capitalizeFirst(mockCompetition.status);
    document.getElementById('competitionType').textContent = capitalizeFirst(mockCompetition.type);
    document.getElementById('teamCount').textContent = mockCompetition.teams;
    document.getElementById('startDate').textContent = formatDisplayDate(mockCompetition.startDate);
    document.getElementById('endDate').textContent = formatDisplayDate(mockCompetition.endDate);
    document.getElementById('description').textContent = mockCompetition.description;
    
    renderMatches();
}

function formatDisplayDate(dateStr) {
    var date = new Date(dateStr);
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear();
}

function renderMatches() {
    var tbody = document.getElementById('matchesTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < mockCompetition.matches.length; i++) {
        var match = mockCompetition.matches[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + formatDate(match.date) + '</td>' +
            '<td>' + match.homeTeam + '</td>' +
            '<td><strong>' + match.homeScore + ' - ' + match.awayScore + '</strong></td>' +
            '<td>' + match.awayTeam + '</td>';
        
        tbody.appendChild(row);
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function goBack() {
    window.location.href = 'competition-list.html';
}

function viewStandings() {
    window.location.href = 'standings.html?id=' + mockCompetition.id;
}
