// Login Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // If already logged in, redirect to dashboard
    if (isLoggedIn()) {
        redirectByRole();
        return;
    }
    
    var loginForm = document.getElementById('loginForm');
    var errorMessage = document.getElementById('errorMessage');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        var username = document.getElementById('username').value.trim();
        var password = document.getElementById('password').value;
        
        // Simple validation
        if (!username) {
            showError('Please enter your username');
            return;
        }
        
        if (!password) {
            showError('Please enter your password');
            return;
        }
        
        // Attempt login
        var result = login(username, password);
        
        if (result.success) {
            // Show success message
            showSuccess('Login successful! Redirecting...');
            
            // Redirect after short delay
            setTimeout(function() {
                redirectByRole();
            }, 1000);
        } else {
            showError(result.message);
        }
    });
    
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.className = 'alert alert-error';
        errorMessage.style.display = 'block';
    }
    
    function showSuccess(message) {
        errorMessage.textContent = message;
        errorMessage.className = 'alert alert-success';
        errorMessage.style.display = 'block';
    }
});
