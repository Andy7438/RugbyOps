// Attendance Page JavaScript

var mockPlayers = [
    { playerId: '1', playerName: 'John Smith', status: 'present', checkInTime: '', notes: '' },
    { playerId: '6', playerName: 'Lisa Anderson', status: 'present', checkInTime: '', notes: '' },
    { playerId: '10', playerName: 'Tom Wilson', status: 'absent', checkInTime: '', notes: 'Injured' },
    { playerId: '11', playerName: 'Harry Brown', status: 'present', checkInTime: '', notes: '' },
    { playerId: '12', playerName: 'Ben Davis', status: 'present', checkInTime: '', notes: '' },
    { playerId: '13', playerName: 'Chris Evans', status: 'present', checkInTime: '', notes: '' },
    { playerId: '14', playerName: 'Peter Clark', status: 'present', checkInTime: '', notes: '' },
    { playerId: '15', playerName: 'Ryan Moore', status: 'absent', checkInTime: '', notes: '' }
];

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'event_assistant' && user.role !== 'coach') {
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
    
    document.getElementById('teamName').textContent = 'Senior A';
    document.getElementById('trainingDate').textContent = '2026-03-20';
    document.getElementById('trainingTime').textContent = '19:00 - 21:00';
    
    renderAttendance();
});

function renderAttendance() {
    var tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < mockPlayers.length; i++) {
        var player = mockPlayers[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + player.playerName + '</td>' +
            '<td>' +
                '<select class="status-select" data-player="' + player.playerId + '" onchange="updateStatus(\'' + player.playerId + '\', this.value)">' +
                    '<option value="present"' + (player.status === 'present' ? ' selected' : '') + '>Present</option>' +
                    '<option value="absent"' + (player.status === 'absent' ? ' selected' : '') + '>Absent</option>' +
                    '<option value="late"' + (player.status === 'late' ? ' selected' : '') + '>Late</option>' +
                '</select>' +
            '</td>' +
            '<td>' +
                '<input type="time" class="time-input" data-player="' + player.playerId + '" value="' + player.checkInTime + '" onchange="updateTime(\'' + player.playerId + '\', this.value)">' +
            '</td>' +
            '<td>' +
                '<input type="text" class="notes-input" data-player="' + player.playerId + '" value="' + player.notes + '" placeholder="Add notes..." onchange="updateNotes(\'' + player.playerId + '\', this.value)">' +
            '</td>';
        
        tbody.appendChild(row);
    }
}

function updateStatus(playerId, status) {
    for (var i = 0; i < mockPlayers.length; i++) {
        if (mockPlayers[i].playerId === playerId) {
            mockPlayers[i].status = status;
            break;
        }
    }
}

function updateTime(playerId, time) {
    for (var i = 0; i < mockPlayers.length; i++) {
        if (mockPlayers[i].playerId === playerId) {
            mockPlayers[i].checkInTime = time;
            break;
        }
    }
}

function updateNotes(playerId, notes) {
    for (var i = 0; i < mockPlayers.length; i++) {
        if (mockPlayers[i].playerId === playerId) {
            mockPlayers[i].notes = notes;
            break;
        }
    }
}

function markAllPresent() {
    for (var i = 0; i < mockPlayers.length; i++) {
        mockPlayers[i].status = 'present';
        mockPlayers[i].checkInTime = '19:00';
    }
    renderAttendance();
    showAlert('All players marked as present', 'success');
}

function markAllAbsent() {
    for (var i = 0; i < mockPlayers.length; i++) {
        mockPlayers[i].status = 'absent';
        mockPlayers[i].checkInTime = '';
    }
    renderAttendance();
    showAlert('All players marked as absent', 'warning');
}

function saveAttendance() {
    showAlert('Attendance saved successfully', 'success');
    setTimeout(function() {
        window.location.href = 'training-detail.html?id=1';
    }, 1500);
}

function goBack() {
    window.location.href = 'training-detail.html?id=1';
}
