// Skill Profile Page JavaScript

var mockSkills = {
    passing: { rating: 4, label: 'Passing', description: 'Ability to pass the ball accurately' },
    tackling: { rating: 3, label: 'Tackling', description: 'Defensive tackling technique' },
    kicking: { rating: 4, label: 'Kicking', description: 'Kicking accuracy and distance' },
    ballControl: { rating: 5, label: 'Ball Control', description: 'Ball handling and control' },
    teamwork: { rating: 4, label: 'Teamwork', description: 'Communication and team play' }
};

var mockComments = [
    { date: '2026-03-10', coach: 'Coach Thompson', comment: 'Great improvement in ball control. Keep working on tackling technique.' },
    { date: '2026-02-15', coach: 'Coach Thompson', comment: 'Good passing skills. Need to improve defensive positioning.' },
    { date: '2026-01-20', coach: 'Coach Williams', comment: 'Excellent teamwork and communication on the field.' }
];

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
    
    renderSkills();
    renderComments();
});

function renderSkills() {
    var container = document.getElementById('skillList');
    container.innerHTML = '';
    
    var skillKeys = Object.keys(mockSkills);
    for (var i = 0; i < skillKeys.length; i++) {
        var skill = mockSkills[skillKeys[i]];
        var skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        
        var starsHtml = '';
        for (var j = 1; j <= 5; j++) {
            if (j <= skill.rating) {
                starsHtml += '<span class="star filled">★</span>';
            } else {
                starsHtml += '<span class="star">☆</span>';
            }
        }
        
        skillItem.innerHTML = 
            '<div class="skill-info">' +
                '<span class="skill-name">' + skill.label + '</span>' +
                '<span class="skill-desc">' + skill.description + '</span>' +
            '</div>' +
            '<div class="skill-rating">' +
                '<div class="stars">' + starsHtml + '</div>' +
                '<span class="rating-label">' + getSkillLabel(skill.rating) + '</span>' +
            '</div>';
        
        container.appendChild(skillItem);
    }
}

function renderComments() {
    var container = document.getElementById('commentsList');
    container.innerHTML = '';
    
    for (var i = 0; i < mockComments.length; i++) {
        var comment = mockComments[i];
        var commentItem = document.createElement('div');
        commentItem.className = 'comment-item';
        commentItem.innerHTML = 
            '<div class="comment-header">' +
                '<span class="comment-coach">' + comment.coach + '</span>' +
                '<span class="comment-date">' + formatDate(comment.date) + '</span>' +
            '</div>' +
            '<div class="comment-text">' + comment.comment + '</div>';
        
        container.appendChild(commentItem);
    }
}
