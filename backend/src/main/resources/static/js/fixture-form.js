// Fixture Form Page JavaScript

var isEditMode = false;

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    if (user.role !== 'event_assistant' && user.role !== 'chairperson') {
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
    
    var fixtureId = getQueryParam('id');
    if (fixtureId) {
        isEditMode = true;
        document.getElementById('pageTitle').textContent = 'Edit Fixture';
        loadFixtureData(fixtureId);
    }
    
    document.getElementById('fixtureForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveFixture();
    });
});

function loadFixtureData(id) {
    document.getElementById('fixtureId').value = id;
    document.getElementById('homeTeam').value = 'Senior A';
    document.getElementById('awayTeam').value = 'Edinburgh RFC';
    document.getElementById('fixtureDate').value = '2026-03-20';
    document.getElementById('fixtureTime').value = '15:00';
    document.getElementById('venue').value = 'Simply Rugby Ground';
    document.getElementById('matchType').value = 'league';
    document.getElementById('competition').value = 'Scottish League';
    document.getElementById('referee').value = 'TBC';
    document.getElementById('notes').value = 'Important league match.';
}

function saveFixture() {
    var homeTeam = document.getElementById('homeTeam').value;
    var awayTeam = document.getElementById('awayTeam').value.trim();
    var fixtureDate = document.getElementById('fixtureDate').value;
    var fixtureTime = document.getElementById('fixtureTime').value;
    var matchType = document.getElementById('matchType').value;
    
    if (!homeTeam || !awayTeam || !fixtureDate || !fixtureTime || !matchType) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    if (isEditMode) {
        showAlert('Fixture updated successfully', 'success');
    } else {
        showAlert('Fixture created successfully', 'success');
    }
    
    setTimeout(function() {
        window.location.href = '../dashboard/fixture-list.html';
    }, 1500);
}

function goBack() {
    window.location.href = '../dashboard/fixture-list.html';
}
