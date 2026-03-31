// Notification Detail Page JavaScript

var mockNotification = {
    id: '1',
    title: 'Upcoming Match',
    message: 'Senior A vs Edinburgh RFC on March 20, 2026 at 15:00. Please arrive at the venue 1 hour before kick-off. Bring your full kit and water bottle.',
    type: 'match',
    date: '2026-03-18 10:30',
    actionUrl: '../fixture/fixture-detail.html?id=1'
};

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    var userNameEl = document.getElementById('userName');
    if (userNameEl) {
        userNameEl.textContent = user.name || user.username;
    }
    
    loadNotificationDetails();
});

function loadNotificationDetails() {
    var notificationId = getQueryParam('id');
    
    document.getElementById('notificationType').textContent = capitalizeFirst(mockNotification.type);
    document.getElementById('notificationType').className = 'notification-type-badge ' + mockNotification.type;
    document.getElementById('notificationDate').textContent = formatDateTime(mockNotification.date);
    document.getElementById('notificationTitle').textContent = mockNotification.title;
    document.getElementById('notificationMessage').textContent = mockNotification.message;
    
    var actionButton = document.getElementById('actionButton');
    if (mockNotification.type === 'match') {
        actionButton.textContent = 'View Fixture';
    } else if (mockNotification.type === 'training') {
        actionButton.textContent = 'View Training';
    } else {
        actionButton.textContent = 'Go to Dashboard';
    }
    
    actionButton.onclick = function() {
        window.location.href = mockNotification.actionUrl || '../dashboard/dashboard.html';
    };
}

function formatDateTime(dateStr) {
    var date = new Date(dateStr);
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return months[date.getMonth()] + ' ' + date.getDate() + ', ' + date.getFullYear() + ' ' + 
           String(date.getHours()).padStart(2, '0') + ':' + String(date.getMinutes()).padStart(2, '0');
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function goBack() {
    window.location.href = 'notification-list.html';
}
