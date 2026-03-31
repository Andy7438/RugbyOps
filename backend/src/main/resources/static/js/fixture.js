// Fixture Page JavaScript

// Mock fixture data for demo
var mockFixtures = [
    { id: '1', teamId: '1', teamName: 'Senior A', opponent: 'Edinburgh RFC', matchDate: '2026-03-20', matchTime: '15:00', venue: 'Murrayfield Stadium', matchType: 'league', homeAway: 'home', status: 'upcoming', homeScore: null, awayScore: null, notes: 'Important league match' },
    { id: '2', teamId: '3', teamName: 'Midi U18', opponent: 'Glasgow Hawks', matchDate: '2026-03-22', matchTime: '14:00', venue: 'Scotstoun Stadium', matchType: 'league', homeAway: 'away', status: 'upcoming', homeScore: null, awayScore: null, notes: '' },
    { id: '3', teamId: '5', teamName: 'Junior U14', opponent: 'Stirling County', matchDate: '2026-03-25', matchTime: '11:00', venue: 'Home Ground', matchType: 'friendly', homeAway: 'home', status: 'upcoming', homeScore: null, awayScore: null, notes: 'Development match' },
    { id: '4', teamId: '1', teamName: 'Senior A', opponent: 'Watsonians', matchDate: '2026-03-13', matchTime: '15:00', venue: 'Myreside', matchType: 'league', homeAway: 'away', status: 'completed', homeScore: 24, awayScore: 18, notes: '' },
    { id: '5', teamId: '2', teamName: 'Senior B', opponent: 'Currie RFC', matchDate: '2026-03-10', matchTime: '15:00', venue: 'Home Ground', matchType: 'friendly', homeAway: 'home', status: 'completed', homeScore: 31, awayScore: 31, notes: 'Draw match' },
    { id: '6', teamId: '4', teamName: 'Midi U16', opponent: 'Boroughmuir', matchDate: '2026-03-08', matchTime: '12:00', venue: 'Meggetland', matchType: 'league', homeAway: 'away', status: 'completed', homeScore: 15, awayScore: 22, notes: '' },
    { id: '7', teamId: '1', teamName: 'Senior A', opponent: 'Heriots', matchDate: '2026-03-27', matchTime: '15:00', venue: 'Goldenacre', matchType: 'league', homeAway: 'away', status: 'upcoming', homeScore: null, awayScore: null, notes: '' },
    { id: '8', teamId: '3', teamName: 'Midi U18', opponent: 'Dundee HSFP', matchDate: '2026-03-29', matchTime: '14:00', venue: 'Home Ground', matchType: 'tournament', homeAway: 'home', status: 'upcoming', homeScore: null, awayScore: null, notes: 'Cup match' }
];

var filteredFixtures = [];
var currentPage = 1;
var pageSize = 10;

document.addEventListener('DOMContentLoaded', function() {
    // Check authentication
    if (!requireAuth()) {
        return;
    }
    
    // Get current user
    var user = getCurrentUser();
    
    // Update user name
    var userNameEl = document.getElementById('userName');
    if (userNameEl) {
        userNameEl.textContent = user.name || user.username;
    }
    
    // Load fixtures
    filteredFixtures = mockFixtures.slice();
    renderFixtures();
    
    // Form submit handler
    var fixtureForm = document.getElementById('fixtureForm');
    fixtureForm.addEventListener('submit', function(e) {
        e.preventDefault();
        saveFixture();
    });
});

function searchFixtures() {
    var teamSearch = document.getElementById('searchTeam').value;
    var statusSearch = document.getElementById('searchStatus').value;
    var typeSearch = document.getElementById('searchType').value;
    
    filteredFixtures = mockFixtures.filter(function(fixture) {
        var teamMatch = !teamSearch || fixture.teamId === teamSearch;
        var statusMatch = !statusSearch || fixture.status === statusSearch;
        var typeMatch = !typeSearch || fixture.matchType === typeSearch;
        
        return teamMatch && statusMatch && typeMatch;
    });
    
    currentPage = 1;
    renderFixtures();
}

function resetSearch() {
    document.getElementById('searchTeam').value = '';
    document.getElementById('searchStatus').value = '';
    document.getElementById('searchType').value = '';
    
    filteredFixtures = mockFixtures.slice();
    currentPage = 1;
    renderFixtures();
}

function renderFixtures() {
    var tbody = document.getElementById('fixtureTableBody');
    tbody.innerHTML = '';
    
    var start = (currentPage - 1) * pageSize;
    var end = start + pageSize;
    var pageFixtures = filteredFixtures.slice(start, end);
    
    for (var i = 0; i < pageFixtures.length; i++) {
        var fixture = pageFixtures[i];
        var row = document.createElement('tr');
        
        // Format date
        var dateStr = formatDate(fixture.matchDate);
        
        // Format score
        var scoreHtml = '-';
        if (fixture.status === 'completed' && fixture.homeScore !== null) {
            var scoreClass = 'draw';
            if (fixture.homeAway === 'home') {
                if (fixture.homeScore > fixture.awayScore) {
                    scoreClass = 'win';
                } else if (fixture.homeScore < fixture.awayScore) {
                    scoreClass = 'loss';
                }
            } else {
                if (fixture.awayScore > fixture.homeScore) {
                    scoreClass = 'win';
                } else if (fixture.awayScore < fixture.homeScore) {
                    scoreClass = 'loss';
                }
            }
            scoreHtml = '<span class="score-display ' + scoreClass + '">' + fixture.homeScore + ' - ' + fixture.awayScore + '</span>';
        }
        
        row.innerHTML = 
            '<td>' + dateStr + '</td>' +
            '<td>' + fixture.teamName + '</td>' +
            '<td>' + fixture.opponent + '</td>' +
            '<td>' + fixture.venue + '</td>' +
            '<td><span class="badge badge-info">' + getMatchTypeLabel(fixture.matchType) + '</span></td>' +
            '<td><span class="badge ' + getFixtureBadgeClass(fixture.status) + '">' + getFixtureStatusLabel(fixture.status) + '</span></td>' +
            '<td>' + scoreHtml + '</td>' +
            '<td>' +
                '<button class="action-btn view" onclick="viewFixture(\'' + fixture.id + '\')">View</button>' +
                '<button class="action-btn edit" onclick="editFixture(\'' + fixture.id + '\')">Edit</button>' +
                '<button class="action-btn delete" onclick="deleteFixture(\'' + fixture.id + '\')">Delete</button>' +
            '</td>';
        
        tbody.appendChild(row);
    }
    
    renderPagination();
}

function renderPagination() {
    var pagination = document.getElementById('pagination');
    pagination.innerHTML = '';
    
    var totalPages = Math.ceil(filteredFixtures.length / pageSize);
    
    if (totalPages <= 1) {
        return;
    }
    
    // Previous button
    var prevBtn = document.createElement('button');
    prevBtn.textContent = 'Previous';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = function() {
        if (currentPage > 1) {
            currentPage--;
            renderFixtures();
        }
    };
    pagination.appendChild(prevBtn);
    
    // Page numbers
    for (var i = 1; i <= totalPages; i++) {
        var pageBtn = document.createElement('button');
        pageBtn.textContent = i;
        pageBtn.className = i === currentPage ? 'active' : '';
        pageBtn.onclick = (function(page) {
            return function() {
                currentPage = page;
                renderFixtures();
            };
        })(i);
        pagination.appendChild(pageBtn);
    }
    
    // Next button
    var nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = function() {
        if (currentPage < totalPages) {
            currentPage++;
            renderFixtures();
        }
    };
    pagination.appendChild(nextBtn);
}

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Create Fixture';
    document.getElementById('fixtureForm').reset();
    document.getElementById('fixtureId').value = '';
    showModal('fixtureModal');
}

function viewFixture(id) {
    showAlert('View fixture details - ID: ' + id, 'info');
}

function editFixture(id) {
    var fixture = null;
    for (var i = 0; i < mockFixtures.length; i++) {
        if (mockFixtures[i].id === id) {
            fixture = mockFixtures[i];
            break;
        }
    }
    
    if (!fixture) {
        showAlert('Fixture not found', 'error');
        return;
    }
    
    document.getElementById('modalTitle').textContent = 'Edit Fixture';
    document.getElementById('fixtureId').value = fixture.id;
    document.getElementById('teamId').value = fixture.teamId;
    document.getElementById('opponent').value = fixture.opponent;
    document.getElementById('matchDate').value = fixture.matchDate;
    document.getElementById('matchTime').value = fixture.matchTime;
    document.getElementById('venue').value = fixture.venue;
    document.getElementById('matchType').value = fixture.matchType;
    document.getElementById('homeAway').value = fixture.homeAway;
    document.getElementById('notes').value = fixture.notes || '';
    
    showModal('fixtureModal');
}

function deleteFixture(id) {
    if (!confirm('Are you sure you want to delete this fixture?')) {
        return;
    }
    
    // Remove from mock data
    for (var i = 0; i < mockFixtures.length; i++) {
        if (mockFixtures[i].id === id) {
            mockFixtures.splice(i, 1);
            break;
        }
    }
    
    // Refresh list
    filteredFixtures = mockFixtures.slice();
    renderFixtures();
    showAlert('Fixture deleted successfully', 'success');
}

function saveFixture() {
    var fixtureId = document.getElementById('fixtureId').value;
    var teamId = document.getElementById('teamId').value;
    var opponent = document.getElementById('opponent').value.trim();
    var matchDate = document.getElementById('matchDate').value;
    var matchTime = document.getElementById('matchTime').value;
    var venue = document.getElementById('venue').value.trim();
    var matchType = document.getElementById('matchType').value;
    var homeAway = document.getElementById('homeAway').value;
    var notes = document.getElementById('notes').value.trim();
    
    // Validation
    if (!teamId) {
        showAlert('Please select a team', 'error');
        return;
    }
    
    if (!opponent) {
        showAlert('Please enter opponent name', 'error');
        return;
    }
    
    if (!matchDate) {
        showAlert('Please select match date', 'error');
        return;
    }
    
    if (!matchTime) {
        showAlert('Please select match time', 'error');
        return;
    }
    
    if (!venue) {
        showAlert('Please enter venue', 'error');
        return;
    }
    
    if (!matchType) {
        showAlert('Please select match type', 'error');
        return;
    }
    
    // Get team name
    var teams = {
        '1': 'Senior A',
        '2': 'Senior B',
        '3': 'Midi U18',
        '4': 'Midi U16',
        '5': 'Junior U14'
    };
    var teamName = teams[teamId] || '';
    
    if (fixtureId) {
        // Update existing fixture
        for (var i = 0; i < mockFixtures.length; i++) {
            if (mockFixtures[i].id === fixtureId) {
                mockFixtures[i].teamId = teamId;
                mockFixtures[i].teamName = teamName;
                mockFixtures[i].opponent = opponent;
                mockFixtures[i].matchDate = matchDate;
                mockFixtures[i].matchTime = matchTime;
                mockFixtures[i].venue = venue;
                mockFixtures[i].matchType = matchType;
                mockFixtures[i].homeAway = homeAway;
                mockFixtures[i].notes = notes;
                break;
            }
        }
        showAlert('Fixture updated successfully', 'success');
    } else {
        // Add new fixture
        var newFixture = {
            id: generateId(),
            teamId: teamId,
            teamName: teamName,
            opponent: opponent,
            matchDate: matchDate,
            matchTime: matchTime,
            venue: venue,
            matchType: matchType,
            homeAway: homeAway,
            status: 'upcoming',
            homeScore: null,
            awayScore: null,
            notes: notes
        };
        mockFixtures.push(newFixture);
        showAlert('Fixture created successfully', 'success');
    }
    
    closeModal();
    filteredFixtures = mockFixtures.slice();
    renderFixtures();
}

function closeModal() {
    hideModal('fixtureModal');
}
