// Edit Profile Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    if (!requireAuth()) {
        return;
    }
    
    var user = getCurrentUser();
    var userNameEl = document.getElementById('userName');
    if (userNameEl) {
        userNameEl.textContent = user.name || user.username;
    }
    
    loadProfileData();
    
    document.getElementById('profileForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveProfile();
    });
});

function loadProfileData() {
    var user = getCurrentUser();
    
    var names = (user.name || 'John Smith').split(' ');
    var firstName = names[0] || 'John';
    var lastName = names.slice(1).join(' ') || 'Smith';
    
    document.getElementById('firstName').value = firstName;
    document.getElementById('lastName').value = lastName;
    document.getElementById('email').value = user.email || 'john.smith@email.com';
    document.getElementById('phone').value = '+44 7700 900001';
    document.getElementById('dob').value = '1995-03-15';
    document.getElementById('address').value = '123 Rugby Lane';
    document.getElementById('city').value = 'Edinburgh';
    document.getElementById('postcode').value = 'EH1 1AA';
    
    document.getElementById('avatarInitials').textContent = firstName.charAt(0) + lastName.charAt(0);
}

function saveProfile() {
    var firstName = document.getElementById('firstName').value.trim();
    var lastName = document.getElementById('lastName').value.trim();
    var email = document.getElementById('email').value.trim();
    
    if (!firstName || !lastName || !email) {
        showAlert('Please fill in all required fields', 'error');
        return;
    }
    
    var user = getCurrentUser();
    user.name = firstName + ' ' + lastName;
    user.email = email;
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    document.getElementById('avatarInitials').textContent = firstName.charAt(0) + lastName.charAt(0);
    
    showAlert('Profile updated successfully', 'success');
}
