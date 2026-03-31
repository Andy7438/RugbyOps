// Competition Page JavaScript

var mockCompetitions = [
    { id: '1', name: 'Scottish League Division 1', type: 'league', startDate: '2025-09-01', endDate: '2026-04-30', status: 'active', teams: 10, matches: 45 },
    { id: '2', name: 'Scottish Cup', type: 'cup', startDate: '2025-10-15', endDate: '2026-05-01', status: 'active', teams: 16, matches: 15 },
    { id: '3', name: 'Regional Tournament', type: 'tournament', startDate: '2026-03-15', endDate: '2026-03-20', status: 'upcoming', teams: 8, matches: 12 },
    { id: '4', name: 'Youth League U16', type: 'league', startDate: '2025-09-01', endDate: '2026-04-30', status: 'active', teams: 6, matches: 30 }
];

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
    
    renderCompetitions();
    
    document.getElementById('competitionForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveCompetition();
    });
});

function renderCompetitions() {
    var grid = document.getElementById('competitionGrid');
    grid.innerHTML = '';
    
    for (var i = 0; i < mockCompetitions.length; i++) {
        var comp = mockCompetitions[i];
        var card = document.createElement('div');
        card.className = 'competition-card';
        
        card.innerHTML = 
            '<div class="competition-header">' +
                '<h3>' + comp.name + '</h3>' +
                '<span class="badge ' + getStatusBadge(comp.status) + '">' + capitalizeFirst(comp.status) + '</span>' +
            '</div>' +
            '<div class="competition-body">' +
                '<div class="competition-info">' +
                    '<div class="info-item">' +
                        '<span class="label">Type</span>' +
                        '<span class="value">' + capitalizeFirst(comp.type) + '</span>' +
                    '</div>' +
                    '<div class="info-item">' +
                        '<span class="label">Teams</span>' +
                        '<span class="value">' + comp.teams + '</span>' +
                    '</div>' +
                    '<div class="info-item">' +
                        '<span class="label">Matches</span>' +
                        '<span class="value">' + comp.matches + '</span>' +
                    '</div>' +
                '</div>' +
                '<div class="competition-dates">' +
                    '<span>' + formatDate(comp.startDate) + ' - ' + formatDate(comp.endDate) + '</span>' +
                '</div>' +
            '</div>' +
            '<div class="competition-footer">' +
                '<button class="btn btn-secondary btn-sm" onclick="viewCompetition(\'' + comp.id + '\')">View</button>' +
                '<button class="btn btn-primary btn-sm" onclick="viewStandings(\'' + comp.id + '\')">Standings</button>' +
            '</div>';
        
        grid.appendChild(card);
    }
}

function getStatusBadge(status) {
    var badges = {
        'active': 'badge-success',
        'upcoming': 'badge-primary',
        'completed': 'badge-info'
    };
    return badges[status] || 'badge-info';
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Add Competition';
    document.getElementById('competitionForm').reset();
    document.getElementById('competitionId').value = '';
    showModal('competitionModal');
}

function viewCompetition(id) {
    window.location.href = 'competition-detail.html?id=' + id;
}

function viewStandings(id) {
    window.location.href = 'standings.html?id=' + id;
}

function saveCompetition() {
    var name = document.getElementById('competitionName').value.trim();
    var startDate = document.getElementById('startDate').value;
    var endDate = document.getElementById('endDate').value;
    
    if (!name || !startDate || !endDate) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    var newComp = {
        id: generateId(),
        name: name,
        type: document.getElementById('competitionType').value,
        startDate: startDate,
        endDate: endDate,
        status: 'upcoming',
        teams: 0,
        matches: 0
    };
    
    mockCompetitions.push(newComp);
    closeModal();
    renderCompetitions();
    showAlert('Competition added successfully', 'success');
}

function closeModal() {
    hideModal('competitionModal');
}
