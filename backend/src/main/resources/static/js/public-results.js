// Public Results Page JavaScript

var mockResults = [
    { id: '1', homeTeam: 'Senior A', awayTeam: 'Edinburgh RFC', homeScore: 28, awayScore: 15, date: '2026-03-10', competition: 'league', venue: 'Home' },
    { id: '2', homeTeam: 'Glasgow Hawks', awayTeam: 'Midi U16', homeScore: 12, awayScore: 24, date: '2026-03-08', competition: 'friendly', venue: 'Away' },
    { id: '3', homeTeam: 'Junior U14', awayTeam: 'Stirling County', homeScore: 35, awayScore: 10, date: '2026-03-05', competition: 'league', venue: 'Home' },
    { id: '4', homeTeam: 'Senior B', awayTeam: 'Dundee RFC', homeScore: 21, awayScore: 21, date: '2026-03-03', competition: 'league', venue: 'Away' },
    { id: '5', homeTeam: 'Midi U18', awayTeam: 'Perthshire RFC', homeScore: 42, awayScore: 7, date: '2026-03-01', competition: 'tournament', venue: 'Home' },
    { id: '6', homeTeam: 'Edinburgh Academicals', awayTeam: 'Senior A', homeScore: 18, awayTeam: 31, date: '2026-02-25', competition: 'league', venue: 'Away' }
];

var filteredResults = [];

document.addEventListener('DOMContentLoaded', function() {
    filteredResults = mockResults.slice();
    renderResults();
});

function searchResults() {
    var teamSearch = document.getElementById('searchTeam').value;
    var competitionSearch = document.getElementById('searchCompetition').value;
    
    filteredResults = mockResults.filter(function(result) {
        var teamMatch = !teamSearch || 
            result.homeTeam === getTeamName(teamSearch) || 
            result.awayTeam === getTeamName(teamSearch);
        var competitionMatch = !competitionSearch || result.competition === competitionSearch;
        
        return teamMatch && competitionMatch;
    });
    
    renderResults();
}

function getTeamName(id) {
    var teams = {
        '1': 'Senior A',
        '2': 'Senior B',
        '3': 'Midi U18',
        '4': 'Midi U16',
        '5': 'Junior U14'
    };
    return teams[id] || '';
}

function resetSearch() {
    document.getElementById('searchTeam').value = '';
    document.getElementById('searchCompetition').value = '';
    filteredResults = mockResults.slice();
    renderResults();
}

function renderResults() {
    var container = document.getElementById('resultsList');
    container.innerHTML = '';
    
    if (filteredResults.length === 0) {
        container.innerHTML = '<div class="no-data">No results found</div>';
        return;
    }
    
    for (var i = 0; i < filteredResults.length; i++) {
        var result = filteredResults[i];
        var resultCard = document.createElement('div');
        resultCard.className = 'result-card';
        
        var homeWin = result.homeScore > result.awayScore;
        var awayWin = result.awayScore > result.homeScore;
        var isDraw = result.homeScore === result.awayScore;
        
        resultCard.innerHTML = 
            '<div class="result-header">' +
                '<span class="result-date">' + formatDate(result.date) + '</span>' +
                '<span class="result-competition badge ' + getCompetitionBadge(result.competition) + '">' + getMatchTypeLabel(result.competition) + '</span>' +
            '</div>' +
            '<div class="result-body">' +
                '<div class="team-score ' + (homeWin ? 'winner' : '') + '">' +
                    '<span class="team-name">' + result.homeTeam + '</span>' +
                    '<span class="score">' + result.homeScore + '</span>' +
                '</div>' +
                '<div class="vs">VS</div>' +
                '<div class="team-score ' + (awayWin ? 'winner' : '') + '">' +
                    '<span class="score">' + result.awayScore + '</span>' +
                    '<span class="team-name">' + result.awayTeam + '</span>' +
                '</div>' +
            '</div>' +
            '<div class="result-footer">' +
                '<span class="venue">' + result.venue + '</span>' +
            '</div>';
        
        container.appendChild(resultCard);
    }
}

function getCompetitionBadge(type) {
    var badges = {
        'league': 'badge-primary',
        'friendly': 'badge-success',
        'tournament': 'badge-warning'
    };
    return badges[type] || 'badge-info';
}
