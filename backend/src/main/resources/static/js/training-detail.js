// Training Detail Page JavaScript

var mockTraining = {
    id: '1',
    teamId: '1',
    teamName: 'Senior A',
    date: '2026-03-20',
    time: '19:00 - 21:00',
    location: 'Main Pitch',
    type: 'skills',
    status: 'scheduled',
    coachName: 'Coach Thompson',
    notes: 'Focus on passing drills and defensive positioning.',
    attendance: [
        { playerId: '1', playerName: 'John Smith', status: 'present', checkInTime: '18:55', notes: '' },
        { playerId: '6', playerName: 'Lisa Anderson', status: 'present', checkInTime: '18:50', notes: '' },
        { playerId: '10', playerName: 'Tom Wilson', status: 'absent', checkInTime: '-', notes: 'Injured' },
        { playerId: '11', playerName: 'Harry Brown', status: 'present', checkInTime: '18:58', notes: '' },
        { playerId: '12', playerName: 'Ben Davis', status: 'late', checkInTime: '19:15', notes: 'Traffic delay' },
        { playerId: '13', playerName: 'Chris Evans', status: 'present', checkInTime: '18:45', notes: '' },
        { playerId: '14', playerName: 'Peter Clark', status: 'present', checkInTime: '18:52', notes: '' },
        { playerId: '15', playerName: 'Ryan Moore', status: 'absent', checkInTime: '-', notes: 'Sick' }
    ]
};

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
    
    loadTrainingDetails();
});

function loadTrainingDetails() {
    var trainingId = getQueryParam('id');
    
    document.getElementById('teamName').textContent = mockTraining.teamName;
    document.getElementById('trainingDate').textContent = formatDate(mockTraining.date);
    document.getElementById('trainingStatus').textContent = capitalizeFirst(mockTraining.status);
    document.getElementById('trainingStatus').className = 'badge ' + getStatusBadge(mockTraining.status);
    document.getElementById('trainingTime').textContent = mockTraining.time;
    document.getElementById('location').textContent = mockTraining.location;
    document.getElementById('trainingType').textContent = getTypeLabel(mockTraining.type);
    document.getElementById('coachName').textContent = mockTraining.coachName;
    document.getElementById('notes').textContent = mockTraining.notes || 'No notes';
    
    renderAttendance();
    calculateStats();
}

function renderAttendance() {
    var tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < mockTraining.attendance.length; i++) {
        var record = mockTraining.attendance[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + record.playerName + '</td>' +
            '<td><span class="badge ' + getAttendanceBadge(record.status) + '">' + capitalizeFirst(record.status) + '</span></td>' +
            '<td>' + record.checkInTime + '</td>' +
            '<td>' + (record.notes || '-') + '</td>';
        
        tbody.appendChild(row);
    }
}

function calculateStats() {
    var present = 0;
    var absent = 0;
    var late = 0;
    
    for (var i = 0; i < mockTraining.attendance.length; i++) {
        if (mockTraining.attendance[i].status === 'present') present++;
        if (mockTraining.attendance[i].status === 'absent') absent++;
        if (mockTraining.attendance[i].status === 'late') late++;
    }
    
    var total = mockTraining.attendance.length;
    var rate = Math.round((present + late) / total * 100);
    
    document.getElementById('presentCount').textContent = present;
    document.getElementById('absentCount').textContent = absent;
    document.getElementById('lateCount').textContent = late;
    document.getElementById('attendanceRate').textContent = rate + '%';
}

function getAttendanceBadge(status) {
    var badges = {
        'present': 'badge-success',
        'absent': 'badge-danger',
        'late': 'badge-warning'
    };
    return badges[status] || 'badge-info';
}

function getTypeLabel(type) {
    var labels = {
        'fitness': 'Fitness Training',
        'skills': 'Skills Training',
        'tactics': 'Tactics Training',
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

function goBack() {
    window.location.href = 'training-list.html';
}

function recordAttendance() {
    var trainingId = getQueryParam('id') || mockTraining.id;
    window.location.href = 'attendance.html?id=' + trainingId;
}
