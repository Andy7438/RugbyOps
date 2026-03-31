// Notification Page JavaScript

var mockNotifications = [
    { id: '1', title: 'Upcoming Match', message: 'Senior A vs Edinburgh RFC on March 20, 2026 at 15:00', type: 'match', read: false, date: '2026-03-18 10:30' },
    { id: '2', title: 'Training Reminder', message: 'Training session tomorrow at 19:00 on Main Pitch', type: 'training', read: false, date: '2026-03-17 18:00' },
    { id: '3', title: 'Match Result', message: 'Senior A won 28-15 against Edinburgh RFC', type: 'match', read: true, date: '2026-03-10 20:00' },
    { id: '4', title: 'System Update', message: 'Your profile has been updated successfully', type: 'system', read: true, date: '2026-03-08 14:22' },
    { id: '5', title: 'Fee Payment Reminder', message: 'Your membership fee is due on March 31, 2026', type: 'system', read: false, date: '2026-03-05 09:00' },
    { id: '6', title: 'Training Cancelled', message: 'Training on March 12 has been cancelled due to weather', type: 'training', read: true, date: '2026-03-11 16:45' }
];

var filteredNotifications = [];

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    var userNameEl = document.getElementById('userName');
    if (userNameEl) {
        userNameEl.textContent = user.name || user.username;
    }
    
    filteredNotifications = mockNotifications.slice();
    renderNotifications();
});

function filterNotifications(type) {
    var buttons = document.querySelectorAll('.filter-btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    event.target.classList.add('active');
    
    if (type === 'all') {
        filteredNotifications = mockNotifications.slice();
    } else if (type === 'unread') {
        filteredNotifications = mockNotifications.filter(function(n) {
            return !n.read;
        });
    } else {
        filteredNotifications = mockNotifications.filter(function(n) {
            return n.type === type;
        });
    }
    
    renderNotifications();
}

function renderNotifications() {
    var container = document.getElementById('notificationList');
    container.innerHTML = '';
    
    if (filteredNotifications.length === 0) {
        container.innerHTML = '<div class="no-notifications">No notifications found</div>';
        return;
    }
    
    for (var i = 0; i < filteredNotifications.length; i++) {
        var notification = filteredNotifications[i];
        var item = document.createElement('div');
        item.className = 'notification-item' + (notification.read ? '' : ' unread');
        
        item.innerHTML = 
            '<div class="notification-icon ' + notification.type + '">' +
                '<span>' + getTypeIcon(notification.type) + '</span>' +
            '</div>' +
            '<div class="notification-content">' +
                '<h4>' + notification.title + '</h4>' +
                '<p>' + notification.message + '</p>' +
                '<span class="notification-date">' + formatDateTime(notification.date) + '</span>' +
            '</div>' +
            '<div class="notification-actions">' +
                '<button class="btn btn-sm btn-secondary" onclick="viewNotification(\'' + notification.id + '\')">View</button>' +
            '</div>';
        
        container.appendChild(item);
    }
}

function getTypeIcon(type) {
    var icons = {
        'match': '🏉',
        'training': '🏃',
        'system': '⚙️'
    };
    return icons[type] || '📢';
}

function formatDateTime(dateStr) {
    var date = new Date(dateStr);
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear() + ' ' + 
           String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');
}

function markAllRead() {
    for (var i = 0; i < mockNotifications.length; i++) {
        mockNotifications[i].read = true;
    }
    filteredNotifications = mockNotifications.slice();
    renderNotifications();
    showAlert('All notifications marked as read', 'success');
}

function viewNotification(id) {
    for (var i = 0; i < mockNotifications.length; i++) {
        if (mockNotifications[i].id === id) {
            mockNotifications[i].read = true;
            break;
        }
    }
    window.location.href = 'notification-detail.html?id=' + id;
}
