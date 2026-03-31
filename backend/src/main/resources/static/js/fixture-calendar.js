// Fixture Calendar Page JavaScript

var currentYear = 2026;
var currentMonth = 2; // March (0-indexed)

var mockFixtures = [
    { id: '1', homeTeam: 'Senior A', awayTeam: 'Edinburgh RFC', date: '2026-03-07', time: '15:00', type: 'league' },
    { id: '2', homeTeam: 'Glasgow Hawks', awayTeam: 'Senior B', date: '2026-03-14', time: '14:00', type: 'friendly' },
    { id: '3', homeTeam: 'Senior A', awayTeam: 'Dundee RFC', date: '2026-03-20', time: '15:00', type: 'league' },
    { id: '4', homeTeam: 'Midi U16', awayTeam: 'Stirling County', date: '2026-03-21', time: '11:00', type: 'league' },
    { id: '5', homeTeam: 'Aberdeen RFC', awayTeam: 'Senior B', date: '2026-03-28', time: '15:00', type: 'league' }
];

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
    
    renderCalendar();
});

function previousMonth() {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    renderCalendar();
}

function nextMonth() {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
}

function renderCalendar() {
    var monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('currentMonth').textContent = monthNames[currentMonth] + ' ' + currentYear;
    
    var calendarBody = document.getElementById('calendarBody');
    calendarBody.innerHTML = '';
    
    var firstDay = new Date(currentYear, currentMonth, 1).getDay();
    var daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    var teamFilter = document.getElementById('teamFilter').value;
    
    var date = 1;
    for (var row = 0; row < 6; row++) {
        var calendarRow = document.createElement('div');
        calendarRow.className = 'calendar-row';
        
        for (var col = 0; col < 7; col++) {
            var cell = document.createElement('div');
            cell.className = 'calendar-cell';
            
            if (row === 0 && col < firstDay) {
                cell.classList.add('empty');
            } else if (date > daysInMonth) {
                cell.classList.add('empty');
            } else {
                var dateStr = currentYear + '-' + String(currentMonth + 1).padStart(2, '0') + '-' + String(date).padStart(2, '0');
                var dayFixtures = getFixturesForDate(dateStr, teamFilter);
                
                var dayNumber = document.createElement('div');
                dayNumber.className = 'day-number';
                dayNumber.textContent = date;
                cell.appendChild(dayNumber);
                
                if (dayFixtures.length > 0) {
                    cell.classList.add('has-fixture');
                    for (var i = 0; i < dayFixtures.length; i++) {
                        var fixture = dayFixtures[i];
                        var fixtureItem = document.createElement('div');
                        fixtureItem.className = 'fixture-item';
                        fixtureItem.textContent = fixture.homeTeam + ' vs ' + fixture.awayTeam;
                        fixtureItem.onclick = (function(id) {
                            return function() {
                                window.location.href = 'fixture-detail.html?id=' + id;
                            };
                        })(fixture.id);
                        cell.appendChild(fixtureItem);
                    }
                }
                
                date++;
            }
            
            calendarRow.appendChild(cell);
        }
        
        calendarBody.appendChild(calendarRow);
        
        if (date > daysInMonth) {
            break;
        }
    }
}

function getFixturesForDate(dateStr, teamFilter) {
    return mockFixtures.filter(function(fixture) {
        var dateMatch = fixture.date === dateStr;
        var teamMatch = !teamFilter || fixture.homeTeam === teamFilter || fixture.awayTeam === teamFilter;
        return dateMatch && teamMatch;
    });
}
