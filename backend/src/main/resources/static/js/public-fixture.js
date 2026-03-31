// Public Fixture Page JavaScript

// Mock public fixture data
var mockPublicFixtures = [
    { id: '1', teamName: 'Senior A', opponent: 'Edinburgh RFC', matchDate: '2026-03-20', matchTime: '15:00', venue: 'Murrayfield Stadium', matchType: 'league', ageLevel: 'senior', status: 'upcoming' },
    { id: '2', teamName: 'Midi U18', opponent: 'Glasgow Hawks', matchDate: '2026-03-22', matchTime: '14:00', venue: 'Scotstoun Stadium', matchType: 'league', ageLevel: 'midi', status: 'upcoming' },
    { id: '3', teamName: 'Junior U14', opponent: 'Stirling County', matchDate: '2026-03-25', matchTime: '11:00', venue: 'Home Ground', matchType: 'friendly', ageLevel: 'junior', status: 'upcoming' },
    { id: '4', teamName: 'Senior A', opponent: 'Heriots', matchDate: '2026-03-27', matchTime: '15:00', venue: 'Goldenacre', matchType: 'league', ageLevel: 'senior', status: 'upcoming' },
    { id: '5', teamName: 'Midi U18', opponent: 'Dundee HSFP', matchDate: '2026-03-29', matchTime: '14:00', venue: 'Home Ground', matchType: 'tournament', ageLevel: 'midi', status: 'upcoming' },
    { id: '6', teamName: 'Senior B', opponent: 'Watsonians', matchDate: '2026-04-02', matchTime: '15:00', venue: 'Myreside', matchType: 'league', ageLevel: 'senior', status: 'upcoming' }
];

var filteredFixtures = [];

document.addEventListener('DOMContentLoaded', function() {
    // Load fixtures
    filteredFixtures = mockPublicFixtures.slice();
    renderFixtures();
});

function searchFixtures() {
    var levelSearch = document.getElementById('searchLevel').value;
    var typeSearch = document.getElementById('searchType').value;
    
    filteredFixtures = mockPublicFixtures.filter(function(fixture) {
        var levelMatch = !levelSearch || fixture.ageLevel === levelSearch;
        var typeMatch = !typeSearch || fixture.matchType === typeSearch;
        
        return levelMatch && typeMatch;
    });
    
    renderFixtures();
}

function resetSearch() {
    document.getElementById('searchLevel').value = '';
    document.getElementById('searchType').value = '';
    
    filteredFixtures = mockPublicFixtures.slice();
    renderFixtures();
}

function renderFixtures() {
    var fixtureList = document.getElementById('fixtureList');
    fixtureList.innerHTML = '';
    
    if (filteredFixtures.length === 0) {
        fixtureList.innerHTML = '<div class="no-results"><p>No fixtures found</p></div>';
        return;
    }
    
    // Sort by date
    filteredFixtures.sort(function(a, b) {
        return new Date(a.matchDate) - new Date(b.matchDate);
    });
    
    for (var i = 0; i < filteredFixtures.length; i++) {
        var fixture = filteredFixtures[i];
        var card = document.createElement('div');
        card.className = 'fixture-card';
        
        // Parse date
        var date = new Date(fixture.matchDate);
        var day = date.getDate();
        var monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        var month = monthNames[date.getMonth()];
        
        card.innerHTML = 
            '<div class="fixture-date">' +
                '<div class="day">' + day + '</div>' +
                '<div class="month">' + month + '</div>' +
                '<div class="time">' + fixture.matchTime + '</div>' +
            '</div>' +
            '<div class="fixture-info">' +
                '<div class="teams">' + fixture.teamName + ' vs ' + fixture.opponent + '</div>' +
                '<div class="venue">' + fixture.venue + '</div>' +
            '</div>' +
            '<div class="fixture-meta">' +
                '<div class="type"><span class="badge badge-info">' + getMatchTypeLabel(fixture.matchType) + '</span></div>' +
                '<div class="status">' + getTeamLevelLabel(fixture.ageLevel) + '</div>' +
            '</div>';
        
        fixtureList.appendChild(card);
    }
}
