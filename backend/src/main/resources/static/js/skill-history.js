// Skill History Page JavaScript

var mockHistory = [
    { 
        date: '2026-03-10', 
        coach: 'Coach Thompson',
        skills: { passing: 4, tackling: 3, kicking: 4, ballControl: 5, teamwork: 4 },
        comment: 'Great improvement in ball control. Keep working on tackling technique.'
    },
    { 
        date: '2026-02-15', 
        coach: 'Coach Thompson',
        skills: { passing: 3, tackling: 3, kicking: 3, ballControl: 4, teamwork: 4 },
        comment: 'Good passing skills. Need to improve defensive positioning.'
    },
    { 
        date: '2026-01-20', 
        coach: 'Coach Williams',
        skills: { passing: 3, tackling: 2, kicking: 3, ballControl: 3, teamwork: 3 },
        comment: 'Starting to show improvement. Keep practicing.'
    },
    { 
        date: '2025-12-10', 
        coach: 'Coach Williams',
        skills: { passing: 2, tackling: 2, kicking: 2, ballControl: 3, teamwork: 3 },
        comment: 'Initial assessment. Good potential to develop.'
    }
];

var filteredHistory = [];

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'player_member' && user.role !== 'youth_player' && user.role !== 'coach') {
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
    
    filteredHistory = mockHistory.slice();
    renderHistory();
});

function searchHistory() {
    var fromDate = document.getElementById('fromDate').value;
    var toDate = document.getElementById('toDate').value;
    
    filteredHistory = mockHistory.filter(function(item) {
        var itemDate = new Date(item.date);
        var from = fromDate ? new Date(fromDate) : null;
        var to = toDate ? new Date(toDate) : null;
        
        if (from && itemDate < from) return false;
        if (to && itemDate > to) return false;
        return true;
    });
    
    renderHistory();
}

function resetSearch() {
    document.getElementById('fromDate').value = '';
    document.getElementById('toDate').value = '';
    filteredHistory = mockHistory.slice();
    renderHistory();
}

function renderHistory() {
    var container = document.getElementById('historyTimeline');
    container.innerHTML = '';
    
    if (filteredHistory.length === 0) {
        container.innerHTML = '<div class="no-data">No history found</div>';
        return;
    }
    
    for (var i = 0; i < filteredHistory.length; i++) {
        var record = filteredHistory[i];
        var timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        
        var skillsHtml = '';
        var skillKeys = Object.keys(record.skills);
        for (var j = 0; j < skillKeys.length; j++) {
            var skill = skillKeys[j];
            var rating = record.skills[skill];
            skillsHtml += '<div class="skill-bar">' +
                '<span class="skill-name">' + capitalizeFirst(skill) + '</span>' +
                '<div class="bar-container">' +
                '<div class="bar-fill" style="width: ' + (rating * 20) + '%"></div>' +
                '</div>' +
                '<span class="skill-value">' + rating + '/5</span>' +
                '</div>';
        }
        
        timelineItem.innerHTML = 
            '<div class="timeline-marker"></div>' +
            '<div class="timeline-content">' +
                '<div class="timeline-header">' +
                    '<span class="timeline-date">' + formatDate(record.date) + '</span>' +
                    '<span class="timeline-coach">by ' + record.coach + '</span>' +
                '</div>' +
                '<div class="timeline-skills">' + skillsHtml + '</div>' +
                '<div class="timeline-comment">' + record.comment + '</div>' +
            '</div>';
        
        container.appendChild(timelineItem);
    }
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
