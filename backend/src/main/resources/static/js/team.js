// Team Page JavaScript

// Mock team data for demo
var mockTeams = [
    { id: '1', name: 'Senior A', ageLevel: 'senior', coachId: '1', coachName: 'John Coach', playerCount: 22, status: 'active', description: 'First XV senior team' },
    { id: '2', name: 'Senior B', ageLevel: 'senior', coachId: '2', coachName: 'Mike Trainer', playerCount: 18, status: 'active', description: 'Second XV senior team' },
    { id: '3', name: 'Midi U18', ageLevel: 'midi', coachId: '3', coachName: 'Sarah Coach', playerCount: 25, status: 'active', description: 'Under 18 youth team' },
    { id: '4', name: 'Midi U16', ageLevel: 'midi', coachId: '1', coachName: 'John Coach', playerCount: 20, status: 'active', description: 'Under 16 youth team' },
    { id: '5', name: 'Junior U14', ageLevel: 'junior', coachId: '2', coachName: 'Mike Trainer', playerCount: 28, status: 'active', description: 'Under 14 junior team' },
    { id: '6', name: 'Junior U12', ageLevel: 'junior', coachId: '3', coachName: 'Sarah Coach', playerCount: 30, status: 'active', description: 'Under 12 junior team' }
];

var filteredTeams = [];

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
    
    // Load teams
    filteredTeams = mockTeams.slice();
    renderTeams();
    
    // Form submit handler
    var teamForm = document.getElementById('teamForm');
    teamForm.addEventListener('submit', function(e) {
        e.preventDefault();
        saveTeam();
    });
});

function searchTeams() {
    var nameSearch = document.getElementById('searchName').value.toLowerCase();
    var levelSearch = document.getElementById('searchLevel').value;
    
    filteredTeams = mockTeams.filter(function(team) {
        var nameMatch = !nameSearch || team.name.toLowerCase().indexOf(nameSearch) !== -1;
        var levelMatch = !levelSearch || team.ageLevel === levelSearch;
        
        return nameMatch && levelMatch;
    });
    
    renderTeams();
}

function resetSearch() {
    document.getElementById('searchName').value = '';
    document.getElementById('searchLevel').value = '';
    
    filteredTeams = mockTeams.slice();
    renderTeams();
}

function renderTeams() {
    var grid = document.getElementById('teamGrid');
    grid.innerHTML = '';
    
    for (var i = 0; i < filteredTeams.length; i++) {
        var team = filteredTeams[i];
        var card = document.createElement('div');
        card.className = 'team-card';
        
        card.innerHTML = 
            '<div class="team-card-header">' +
                '<h3>' + team.name + '</h3>' +
                '<span class="level-badge">' + getTeamLevelLabel(team.ageLevel) + '</span>' +
            '</div>' +
            '<div class="team-card-body">' +
                '<div class="team-info">' +
                    '<div class="team-info-item">' +
                        '<span class="team-info-label">Coach</span>' +
                        '<span class="team-info-value">' + (team.coachName || 'Not Assigned') + '</span>' +
                    '</div>' +
                    '<div class="team-info-item">' +
                        '<span class="team-info-label">Players</span>' +
                        '<span class="team-info-value">' + team.playerCount + '</span>' +
                    '</div>' +
                    '<div class="team-info-item">' +
                        '<span class="team-info-label">Status</span>' +
                        '<span class="team-info-value"><span class="badge badge-success">' + team.status + '</span></span>' +
                    '</div>' +
                '</div>' +
                '<div class="team-card-actions">' +
                    '<button class="btn btn-primary" onclick="viewTeam(\'' + team.id + '\')">View</button>' +
                    '<button class="btn btn-secondary" onclick="editTeam(\'' + team.id + '\')">Edit</button>' +
                '</div>' +
            '</div>';
        
        grid.appendChild(card);
    }
}

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Create Team';
    document.getElementById('teamForm').reset();
    document.getElementById('teamId').value = '';
    showModal('teamModal');
}

function viewTeam(id) {
    // In a real app, this would navigate to team detail page
    showAlert('View team details - ID: ' + id, 'info');
}

function editTeam(id) {
    var team = null;
    for (var i = 0; i < mockTeams.length; i++) {
        if (mockTeams[i].id === id) {
            team = mockTeams[i];
            break;
        }
    }
    
    if (!team) {
        showAlert('Team not found', 'error');
        return;
    }
    
    document.getElementById('modalTitle').textContent = 'Edit Team';
    document.getElementById('teamId').value = team.id;
    document.getElementById('teamName').value = team.name;
    document.getElementById('ageLevel').value = team.ageLevel;
    document.getElementById('coachId').value = team.coachId || '';
    document.getElementById('description').value = team.description || '';
    
    showModal('teamModal');
}

function saveTeam() {
    var teamId = document.getElementById('teamId').value;
    var name = document.getElementById('teamName').value.trim();
    var ageLevel = document.getElementById('ageLevel').value;
    var coachId = document.getElementById('coachId').value;
    var description = document.getElementById('description').value.trim();
    
    // Validation
    if (!name) {
        showAlert('Please enter team name', 'error');
        return;
    }
    
    if (!ageLevel) {
        showAlert('Please select age level', 'error');
        return;
    }
    
    // Get coach name
    var coachName = '';
    if (coachId) {
        var coaches = {
            '1': 'John Coach',
            '2': 'Mike Trainer',
            '3': 'Sarah Coach'
        };
        coachName = coaches[coachId] || '';
    }
    
    if (teamId) {
        // Update existing team
        for (var i = 0; i < mockTeams.length; i++) {
            if (mockTeams[i].id === teamId) {
                mockTeams[i].name = name;
                mockTeams[i].ageLevel = ageLevel;
                mockTeams[i].coachId = coachId;
                mockTeams[i].coachName = coachName;
                mockTeams[i].description = description;
                break;
            }
        }
        showAlert('Team updated successfully', 'success');
    } else {
        // Add new team
        var newTeam = {
            id: generateId(),
            name: name,
            ageLevel: ageLevel,
            coachId: coachId,
            coachName: coachName,
            playerCount: 0,
            status: 'active',
            description: description
        };
        mockTeams.push(newTeam);
        showAlert('Team created successfully', 'success');
    }
    
    closeModal();
    filteredTeams = mockTeams.slice();
    renderTeams();
}

function closeModal() {
    hideModal('teamModal');
}
