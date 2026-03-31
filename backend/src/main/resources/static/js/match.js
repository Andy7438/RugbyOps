// Match Page JavaScript

var mockMatches = [
    { id: '1', date: '2026-03-10', homeTeam: 'Senior A', awayTeam: 'Edinburgh RFC', homeScore: 28, awayScore: 15, competition: 'Scottish League', result: 'win' },
    { id: '2', date: '2026-03-08', homeTeam: 'Glasgow Hawks', awayTeam: 'Midi U16', homeScore: 12, awayScore: 24, competition: 'Friendly', result: 'win' },
    { id: '3', date: '2026-03-05', homeTeam: 'Junior U14', awayTeam: 'Stirling County', homeScore: 35, awayScore: 10, competition: 'Scottish League', result: 'win' },
    { id: '4', date: '2026-03-03', homeTeam: 'Senior B', awayTeam: 'Dundee RFC', homeScore: 21, awayScore: 21, competition: 'Scottish League', result: 'draw' },
    { id: '5', date: '2026-03-01', homeTeam: 'Midi U18', awayTeam: 'Perthshire RFC', homeScore: 42, awayScore: 7, competition: 'Tournament', result: 'win' },
    { id: '6', date: '2026-02-25', homeTeam: 'Edinburgh Academicals', awayTeam: 'Senior A', homeScore: 18, awayScore: 31, competition: 'Scottish League', result: 'win' }
];

var filteredMatches = [];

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
    
    filteredMatches = mockMatches.slice();
    renderMatches();
    
    document.getElementById('matchForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveMatch();
    });
});

function searchMatches() {
    var teamSearch = document.getElementById('searchTeam').value;
    var resultSearch = document.getElementById('searchResult').value;
    
    filteredMatches = mockMatches.filter(function(match) {
        var teamMatch = !teamSearch || match.homeTeam === teamSearch || match.awayTeam === teamSearch;
        var resultMatch = !resultSearch || match.result === resultSearch;
        return teamMatch && resultMatch;
    });
    
    renderMatches();
}

function resetSearch() {
    document.getElementById('searchTeam').value = '';
    document.getElementById('searchResult').value = '';
    filteredMatches = mockMatches.slice();
    renderMatches();
}

function renderMatches() {
    var tbody = document.getElementById('matchTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < filteredMatches.length; i++) {
        var match = filteredMatches[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + formatDate(match.date) + '</td>' +
            '<td>' + match.homeTeam + '</td>' +
            '<td class="score-cell"><strong>' + match.homeScore + ' - ' + match.awayScore + '</strong></td>' +
            '<td>' + match.awayTeam + '</td>' +
            '<td>' + match.competition + '</td>' +
            '<td><span class="badge ' + getResultBadge(match.result) + '">' + capitalizeFirst(match.result) + '</span></td>' +
            '<td>' +
                '<button class="action-btn view" onclick="viewMatch(\'' + match.id + '\')">View</button>' +
                '<button class="action-btn edit" onclick="editMatch(\'' + match.id + '\')">Edit</button>' +
            '</td>';
        
        tbody.appendChild(row);
    }
}

function getResultBadge(result) {
    var badges = {
        'win': 'badge-success',
        'loss': 'badge-danger',
        'draw': 'badge-warning'
    };
    return badges[result] || 'badge-info';
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Add Match Record';
    document.getElementById('matchForm').reset();
    document.getElementById('matchId').value = '';
    showModal('matchModal');
}

function viewMatch(id) {
    window.location.href = 'match-detail.html?id=' + id;
}

function editMatch(id) {
    var match = null;
    for (var i = 0; i < mockMatches.length; i++) {
        if (mockMatches[i].id === id) {
            match = mockMatches[i];
            break;
        }
    }
    
    if (!match) {
        showAlert('Match not found', 'error');
        return;
    }
    
    document.getElementById('modalTitle').textContent = 'Edit Match Record';
    document.getElementById('matchId').value = match.id;
    document.getElementById('homeScore').value = match.homeScore;
    document.getElementById('awayScore').value = match.awayScore;
    
    showModal('matchModal');
}

function saveMatch() {
    var matchId = document.getElementById('matchId').value;
    var homeScore = document.getElementById('homeScore').value;
    var awayScore = document.getElementById('awayScore').value;
    
    if (homeScore === '' || awayScore === '') {
        showAlert('Please enter scores', 'error');
        return;
    }
    
    if (matchId) {
        showAlert('Match record updated', 'success');
    } else {
        showAlert('Match record added', 'success');
    }
    
    closeModal();
    renderMatches();
}

function closeModal() {
    hideModal('matchModal');
}
