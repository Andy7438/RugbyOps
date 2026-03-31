// Training Page JavaScript

var mockTrainings = [
    { id: '1', teamId: '1', teamName: 'Senior A', date: '2026-03-20', time: '19:00 - 21:00', location: 'Main Pitch', type: 'skills', status: 'scheduled', attendance: 18, totalPlayers: 22 },
    { id: '2', teamId: '2', teamName: 'Senior B', date: '2026-03-19', time: '18:30 - 20:30', location: 'Training Ground', type: 'fitness', status: 'completed', attendance: 15, totalPlayers: 18 },
    { id: '3', teamId: '3', teamName: 'Midi U18', date: '2026-03-18', time: '17:00 - 18:30', location: 'Main Pitch', type: 'tactics', status: 'completed', attendance: 20, totalPlayers: 22 },
    { id: '4', teamId: '1', teamName: 'Senior A', date: '2026-03-17', time: '19:00 - 21:00', location: 'Main Pitch', type: 'match', status: 'completed', attendance: 20, totalPlayers: 22 },
    { id: '5', teamId: '4', teamName: 'Midi U16', date: '2026-03-16', time: '16:00 - 17:30', location: 'Training Ground', type: 'skills', status: 'cancelled', attendance: 0, totalPlayers: 20 }
];

var filteredTrainings = [];
var currentPage = 1;
var pageSize = 10;

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'coach' && user.role !== 'event_assistant' && user.role !== 'player_member' && user.role !== 'youth_player') {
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
    
    // Initialize flatpickr for date inputs
    if (typeof flatpickr !== 'undefined') {
        flatpickr('#searchFromDate', {
            dateFormat: 'Y-m-d',
            locale: 'en'
        });
        flatpickr('#trainingDate', {
            dateFormat: 'Y-m-d',
            locale: 'en'
        });
    }
    
    filteredTrainings = mockTrainings.slice();
    renderTrainings();
    
    document.getElementById('trainingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveTraining();
    });
});

function searchTrainings() {
    var teamSearch = document.getElementById('searchTeam').value;
    var statusSearch = document.getElementById('searchStatus').value;
    var fromDate = document.getElementById('searchFromDate').value;
    
    filteredTrainings = mockTrainings.filter(function(training) {
        var teamMatch = !teamSearch || training.teamId === teamSearch;
        var statusMatch = !statusSearch || training.status === statusSearch;
        var dateMatch = !fromDate || training.date >= fromDate;
        return teamMatch && statusMatch && dateMatch;
    });
    
    currentPage = 1;
    renderTrainings();
}

function resetSearch() {
    document.getElementById('searchTeam').value = '';
    document.getElementById('searchStatus').value = '';
    document.getElementById('searchFromDate').value = '';
    filteredTrainings = mockTrainings.slice();
    currentPage = 1;
    renderTrainings();
}

function renderTrainings() {
    var tbody = document.getElementById('trainingTableBody');
    tbody.innerHTML = '';
    
    var start = (currentPage - 1) * pageSize;
    var end = start + pageSize;
    var pageTrainings = filteredTrainings.slice(start, end);
    
    for (var i = 0; i < pageTrainings.length; i++) {
        var training = pageTrainings[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + training.id + '</td>' +
            '<td>' + training.teamName + '</td>' +
            '<td>' + formatDate(training.date) + '</td>' +
            '<td>' + training.time + '</td>' +
            '<td>' + training.location + '</td>' +
            '<td>' + getTypeLabel(training.type) + '</td>' +
            '<td><span class="badge ' + getStatusBadge(training.status) + '">' + capitalizeFirst(training.status) + '</span></td>' +
            '<td>' + training.attendance + '/' + training.totalPlayers + '</td>' +
            '<td>' +
                '<button class="action-btn view" onclick="viewTraining(\'' + training.id + '\')">View</button>' +
                '<button class="action-btn edit" onclick="editTraining(\'' + training.id + '\')">Edit</button>' +
                '<button class="action-btn delete" onclick="deleteTraining(\'' + training.id + '\')">Delete</button>' +
            '</td>';
        
        tbody.appendChild(row);
    }
    
    renderPagination();
}

function getTypeLabel(type) {
    var labels = {
        'fitness': 'Fitness',
        'skills': 'Skills',
        'tactics': 'Tactics',
        'match': 'Match Practice'
    };
    return labels[type] || type;
}

function getStatusBadge(status) {
    var badges = {
        'scheduled': 'badge-primary',
        'completed': 'badge-success',
        'cancelled': 'badge-danger'
    };
    return badges[status] || 'badge-info';
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function renderPagination() {
    var pagination = document.getElementById('pagination');
    pagination.innerHTML = '';
    
    var totalPages = Math.ceil(filteredTrainings.length / pageSize);
    if (totalPages <= 1) return;
    
    var prevBtn = document.createElement('button');
    prevBtn.textContent = 'Previous';
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = function() { if (currentPage > 1) { currentPage--; renderTrainings(); } };
    pagination.appendChild(prevBtn);
    
    for (var i = 1; i <= totalPages; i++) {
        var pageBtn = document.createElement('button');
        pageBtn.textContent = i;
        pageBtn.className = i === currentPage ? 'active' : '';
        pageBtn.onclick = (function(page) { return function() { currentPage = page; renderTrainings(); }; })(i);
        pagination.appendChild(pageBtn);
    }
    
    var nextBtn = document.createElement('button');
    nextBtn.textContent = 'Next';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = function() { if (currentPage < totalPages) { currentPage++; renderTrainings(); } };
    pagination.appendChild(nextBtn);
}

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'Add Training Session';
    document.getElementById('trainingForm').reset();
    document.getElementById('trainingId').value = '';
    showModal('trainingModal');
}

function viewTraining(id) {
    window.location.href = 'training-detail.html?id=' + id;
}

function editTraining(id) {
    var training = null;
    for (var i = 0; i < mockTrainings.length; i++) {
        if (mockTrainings[i].id === id) {
            training = mockTrainings[i];
            break;
        }
    }
    
    if (!training) {
        showAlert('Training not found', 'error');
        return;
    }
    
    document.getElementById('modalTitle').textContent = 'Edit Training Session';
    document.getElementById('trainingId').value = training.id;
    document.getElementById('teamId').value = training.teamId;
    document.getElementById('trainingDate').value = training.date;
    document.getElementById('trainingTime').value = training.time;
    document.getElementById('location').value = training.location;
    document.getElementById('trainingType').value = training.type;
    
    showModal('trainingModal');
}

function deleteTraining(id) {
    if (!confirm('Are you sure you want to delete this training session?')) {
        return;
    }
    
    for (var i = 0; i < mockTrainings.length; i++) {
        if (mockTrainings[i].id === id) {
            mockTrainings.splice(i, 1);
            break;
        }
    }
    
    filteredTrainings = mockTrainings.slice();
    renderTrainings();
    showAlert('Training session deleted', 'success');
}

function saveTraining() {
    var trainingId = document.getElementById('trainingId').value;
    var teamId = document.getElementById('teamId').value;
    var date = document.getElementById('trainingDate').value;
    var time = document.getElementById('trainingTime').value;
    var location = document.getElementById('location').value;
    var type = document.getElementById('trainingType').value;
    
    if (!teamId || !date || !time) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    var teamName = getTeamName(teamId);
    
    if (trainingId) {
        for (var i = 0; i < mockTrainings.length; i++) {
            if (mockTrainings[i].id === trainingId) {
                mockTrainings[i].teamId = teamId;
                mockTrainings[i].teamName = teamName;
                mockTrainings[i].date = date;
                mockTrainings[i].time = time;
                mockTrainings[i].location = location;
                mockTrainings[i].type = type;
                break;
            }
        }
        showAlert('Training session updated', 'success');
    } else {
        var newTraining = {
            id: generateId(),
            teamId: teamId,
            teamName: teamName,
            date: date,
            time: time,
            location: location,
            type: type,
            status: 'scheduled',
            attendance: 0,
            totalPlayers: 20
        };
        mockTrainings.push(newTraining);
        showAlert('Training session added', 'success');
    }
    
    closeModal();
    filteredTrainings = mockTrainings.slice();
    renderTrainings();
}

function getTeamName(id) {
    var teams = { '1': 'Senior A', '2': 'Senior B', '3': 'Midi U18', '4': 'Midi U16' };
    return teams[id] || '';
}

function closeModal() {
    hideModal('trainingModal');
}
