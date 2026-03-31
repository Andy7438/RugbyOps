// Match Detail Page JavaScript

var mockMatch = {
    id: '1',
    date: '2026-03-10',
    homeTeam: 'Senior A',
    awayTeam: 'Edinburgh RFC',
    homeScore: 28,
    awayScore: 15,
    competition: 'Scottish League',
    result: 'win',
    report: 'A dominant performance from Senior A, with strong forward play and excellent finishing from the backs. Tries from John Smith (2), Lisa Anderson, and Harry Brown secured the bonus point victory.',
    performances: [
        { player: 'John Smith', position: 'Prop', tries: 2, assists: 0, tackles: 12 },
        { player: 'Lisa Anderson', position: 'Centre', tries: 1, assists: 2, tackles: 8 },
        { player: 'Harry Brown', position: 'Wing', tries: 1, assists: 0, tackles: 3 },
        { player: 'Ben Davis', position: 'Lock', tries: 0, assists: 1, tackles: 15 },
        { player: 'Peter Clark', position: 'Scrum Half', tries: 0, assists: 3, tackles: 5 }
    ]
};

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
    
    loadMatchDetails();
});

function loadMatchDetails() {
    document.getElementById('homeTeam').textContent = mockMatch.homeTeam;
    document.getElementById('awayTeam').textContent = mockMatch.awayTeam;
    document.getElementById('homeScore').textContent = mockMatch.homeScore;
    document.getElementById('awayScore').textContent = mockMatch.awayScore;
    document.getElementById('matchDate').textContent = formatDisplayDate(mockMatch.date);
    document.getElementById('competition').textContent = mockMatch.competition;
    document.getElementById('matchReport').textContent = mockMatch.report;
    
    renderPerformances();
}

function formatDisplayDate(dateStr) {
    var date = new Date(dateStr);
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 
                  'July', 'August', 'September', 'October', 'November', 'December'];
    return months[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear();
}

function renderPerformances() {
    var tbody = document.getElementById('performanceTable');
    tbody.innerHTML = '';
    
    for (var i = 0; i < mockMatch.performances.length; i++) {
        var perf = mockMatch.performances[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + perf.player + '</td>' +
            '<td>' + perf.position + '</td>' +
            '<td>' + perf.tries + '</td>' +
            '<td>' + perf.assists + '</td>' +
            '<td>' + perf.tackles + '</td>';
        
        tbody.appendChild(row);
    }
}

function goBack() {
    window.location.href = 'match-list.html';
}
