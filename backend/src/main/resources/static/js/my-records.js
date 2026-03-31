// My Records Page JavaScript

var mockAttendance = [
    { date: '2026-03-17', type: 'Skills Training', status: 'present' },
    { date: '2026-03-14', type: 'Fitness', status: 'present' },
    { date: '2026-03-10', type: 'Tactics', status: 'present' },
    { date: '2026-03-07', type: 'Match Practice', status: 'absent' },
    { date: '2026-03-03', type: 'Skills Training', status: 'late' },
    { date: '2026-02-28', type: 'Fitness', status: 'present' }
];

var mockMatches = [
    { date: '2026-03-10', opponent: 'Edinburgh RFC', result: 'Win 28-15', tries: 2 },
    { date: '2026-03-03', opponent: 'Glasgow Hawks', result: 'Win 24-21', tries: 0 },
    { date: '2026-02-24', opponent: 'Dundee RFC', result: 'Win 35-12', tries: 1 },
    { date: '2026-02-17', opponent: 'Aberdeen RFC', result: 'Win 31-18', tries: 0 }
];

var mockSkills = [
    { name: 'Passing', current: 4, previous: 3 },
    { name: 'Tackling', current: 3, previous: 3 },
    { name: 'Kicking', current: 4, previous: 3 },
    { name: 'Ball Control', current: 5, previous: 4 },
    { name: 'Teamwork', current: 4, previous: 4 }
];

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    var userNameEl = document.getElementById('userName');
    if (userNameEl) {
        userNameEl.textContent = user.name || user.username;
    }
    
    var names = (user.name || 'John Smith').split(' ');
    document.getElementById('avatarInitials').textContent = (names[0] || 'J').charAt(0) + (names[1] || 'S').charAt(0);
    
    renderAttendance();
    renderMatches();
    renderSkills();
});

function showTab(tabName) {
    var tabs = document.querySelectorAll('.tab-content');
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].style.display = 'none';
    }
    
    var buttons = document.querySelectorAll('.tab-btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    
    document.getElementById(tabName + 'Tab').style.display = 'block';
    event.target.classList.add('active');
}

function renderAttendance() {
    var tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < mockAttendance.length; i++) {
        var record = mockAttendance[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + formatDate(record.date) + '</td>' +
            '<td>' + record.type + '</td>' +
            '<td><span class="badge ' + getAttendanceBadge(record.status) + '">' + capitalizeFirst(record.status) + '</span></td>';
        
        tbody.appendChild(row);
    }
}

function renderMatches() {
    var tbody = document.getElementById('matchesTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < mockMatches.length; i++) {
        var match = mockMatches[i];
        var row = document.createElement('tr');
        
        row.innerHTML = 
            '<td>' + formatDate(match.date) + '</td>' +
            '<td>vs ' + match.opponent + '</td>' +
            '<td>' + match.result + '</td>' +
            '<td>' + match.tries + '</td>';
        
        tbody.appendChild(row);
    }
}

function renderSkills() {
    var container = document.getElementById('skillList');
    container.innerHTML = '';
    
    for (var i = 0; i < mockSkills.length; i++) {
        var skill = mockSkills[i];
        var item = document.createElement('div');
        item.className = 'skill-record-item';
        
        var starsHtml = '';
        for (var j = 1; j <= 5; j++) {
            if (j <= skill.current) {
                starsHtml += '<span class="star filled">★</span>';
            } else {
                starsHtml += '<span class="star">☆</span>';
            }
        }
        
        var change = skill.current - skill.previous;
        var changeText = change > 0 ? '+' + change : (change < 0 ? change : '0');
        var changeClass = change > 0 ? 'improved' : (change < 0 ? 'declined' : 'same');
        
        item.innerHTML = 
            '<div class="skill-name">' + skill.name + '</div>' +
            '<div class="skill-stars">' + starsHtml + '</div>' +
            '<div class="skill-change ' + changeClass + '">' + changeText + '</div>';
        
        container.appendChild(item);
    }
}

function getAttendanceBadge(status) {
    var badges = {
        'present': 'badge-success',
        'absent': 'badge-danger',
        'late': 'badge-warning'
    };
    return badges[status] || 'badge-info';
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
