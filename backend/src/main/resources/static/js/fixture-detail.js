// Fixture Detail Page JavaScript

var mockFixture = {
    id: '1',
    homeTeam: 'Senior A',
    awayTeam: 'Edinburgh RFC',
    date: '2026-03-20',
    time: '15:00',
    venue: 'Simply Rugby Ground',
    competition: 'Scottish League',
    matchType: 'league',
    status: 'upcoming',
    referee: 'TBC',
    notes: 'Important league match. All players must arrive 1 hour before kick-off.',
    squad: {
        confirmed: 18,
        pending: 3,
        injured: 1
    }
};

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
    
    loadFixtureDetails();
});

function loadFixtureDetails() {
    var fixtureId = getQueryParam('id');
    
    document.getElementById('homeTeam').textContent = mockFixture.homeTeam;
    document.getElementById('awayTeam').textContent = mockFixture.awayTeam;
    document.getElementById('fixtureDate').textContent = formatDisplayDate(mockFixture.date);
    document.getElementById('fixtureTime').textContent = mockFixture.time;
    document.getElementById('fixtureStatus').textContent = getFixtureStatusLabel(mockFixture.status);
    document.getElementById('fixtureStatus').className = 'badge ' + getFixtureBadgeClass(mockFixture.status);
    
    document.getElementById('competition').textContent = mockFixture.competition;
    document.getElementById('matchType').textContent = getMatchTypeLabel(mockFixture.matchType);
    document.getElementById('venue').textContent = mockFixture.venue;
    document.getElementById('referee').textContent = mockFixture.referee;
    document.getElementById('notes').textContent = mockFixture.notes || 'No notes';
    
    document.getElementById('confirmedPlayers').textContent = mockFixture.squad.confirmed;
    document.getElementById('pendingPlayers').textContent = mockFixture.squad.pending;
    document.getElementById('injuredPlayers').textContent = mockFixture.squad.injured;
}

function formatDisplayDate(dateStr) {
    var date = new Date(dateStr);
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear();
}

function getFixtureStatusLabel(status) {
    var labels = {
        'upcoming': 'Upcoming',
        'completed': 'Completed',
        'rescheduled': 'Rescheduled',
        'cancelled': 'Cancelled'
    };
    return labels[status] || status;
}

function getFixtureBadgeClass(status) {
    var classes = {
        'upcoming': 'badge-primary',
        'completed': 'badge-success',
        'rescheduled': 'badge-warning',
        'cancelled': 'badge-danger'
    };
    return classes[status] || 'badge-info';
}

function getMatchTypeLabel(type) {
    var labels = {
        'league': 'League',
        'friendly': 'Friendly',
        'tournament': 'Tournament'
    };
    return labels[type] || type;
}

function goBack() {
    window.location.href = '../dashboard/fixture-list.html';
}

function editFixture() {
    var fixtureId = getQueryParam('id') || mockFixture.id;
    window.location.href = 'fixture-form.html?id=' + fixtureId;
}
