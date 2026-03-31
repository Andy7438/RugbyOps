// Team Roster Page JavaScript

var mockRoster = [
    { id: '1', name: 'John Smith', position: 'Prop', age: 31, status: 'active', joined: '2023-09-01', jersey: 1 },
    { id: '6', name: 'Lisa Anderson', position: 'Centre', age: 34, status: 'active', joined: '2022-08-15', jersey: 13 },
    { id: '10', name: 'Tom Wilson', position: 'Fly Half', age: 26, status: 'injured', joined: '2024-01-10', jersey: 10 },
    { id: '11', name: 'Harry Brown', position: 'Wing', age: 24, status: 'active', joined: '2023-07-20', jersey: 11 },
    { id: '12', name: 'Ben Davis', position: 'Lock', age: 28, status: 'active', joined: '2022-09-01', jersey: 4 },
    { id: '13', name: 'Chris Evans', position: 'Flanker', age: 25, status: 'active', joined: '2023-03-15', jersey: 6 },
    { id: '14', name: 'Peter Clark', position: 'Scrum Half', age: 29, status: 'active', joined: '2021-08-01', jersey: 9 },
    { id: '15', name: 'Ryan Moore', position: 'Fullback', age: 27, status: 'injured', joined: '2022-11-01', jersey: 15 }
];

var filteredRoster = [];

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
    
    filteredRoster = mockRoster.slice();
    renderRoster();
    updateStats();
    
    document.getElementById('addPlayerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addPlayer();
    });
});

function searchPlayers() {
    var nameSearch = document.getElementById('searchName').value.toLowerCase();
    var positionSearch = document.getElementById('searchPosition').value;
    var statusSearch = document.getElementById('searchStatus').value;
    
    filteredRoster = mockRoster.filter(function(player) {
        var nameMatch = !nameSearch || player.name.toLowerCase().indexOf(nameSearch) !== -1;
        var positionMatch = !positionSearch || player.position.toLowerCase().indexOf(positionSearch) !== -1;
        var statusMatch = !statusSearch || player.status === statusSearch;
        return nameMatch && positionMatch && statusMatch;
    });
    
    renderRoster();
}

function resetSearch() {
    document.getElementById('searchName').value = '';
    document.getElementById('searchPosition').value = '';
    document.getElementById('searchStatus').value = '';
    filteredRoster = mockRoster.slice();
    renderRoster();
}

function renderRoster() {
    var tbody = document.getElementById('rosterTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < filteredRoster.length; i++) {
        var player = filteredRoster[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + player.jersey + '</td>' +
            '<td>' + player.name + '</td>' +
            '<td>' + player.position + '</td>' +
            '<td>' + player.age + '</td>' +
            '<td><span class="badge ' + getStatusBadge(player.status) + '">' + capitalizeFirst(player.status) + '</span></td>' +
            '<td>' + formatDate(player.joined) + '</td>' +
            '<td>' +
                '<button class="action-btn edit" onclick="editPlayer(\'' + player.id + '\')">Edit</button>' +
                '<button class="action-btn delete" onclick="removePlayer(\'' + player.id + '\')">Remove</button>' +
            '</td>';
        
        tbody.appendChild(row);
    }
}

function getStatusBadge(status) {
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

function updateStats() {
    var total = mockRoster.length;
    var active = 0;
    var injured = 0;
    
    for (var i = 0; i < mockRoster.length; i++) {
        if (mockRoster[i].status === 'active') active++;
        if (mockRoster[i].status === 'injured') injured++;
    }
    
    document.getElementById('totalPlayers').textContent = total;
    document.getElementById('activePlayers').textContent = active;
    document.getElementById('injuredPlayers').textContent = injured;
}

function openAddPlayerModal() {
    document.getElementById('addPlayerForm').reset();
    showModal('addPlayerModal');
}

function addPlayer() {
    var playerId = document.getElementById('playerSelect').value;
    var position = document.getElementById('positionSelect').value;
    var jersey = document.getElementById('jerseyNumber').value;
    
    if (!playerId || !position) {
        showAlert('Please select player and position', 'error');
        return;
    }
    
    var newPlayer = {
        id: playerId,
        name: 'New Player',
        position: position,
        age: 25,
        status: 'active',
        joined: new Date().toISOString().split('T')[0],
        jersey: jersey || mockRoster.length + 1
    };
    
    mockRoster.push(newPlayer);
    filteredRoster = mockRoster.slice();
    renderRoster();
    updateStats();
    closeModal();
    showAlert('Player added to team', 'success');
}

function editPlayer(id) {
    showAlert('Edit player feature - ID: ' + id, 'info');
}

function removePlayer(id) {
    if (!confirm('Are you sure you want to remove this player from the team?')) {
        return;
    }
    
    for (var i = 0; i < mockRoster.length; i++) {
        if (mockRoster[i].id === id) {
            mockRoster.splice(i, 1);
            break;
        }
    }
    
    filteredRoster = mockRoster.slice();
    renderRoster();
    updateStats();
    showAlert('Player removed from team', 'success');
}

function closeModal() {
    hideModal('addPlayerModal');
}

function goBack() {
    window.location.href = '../dashboard/team-list.html';
}
