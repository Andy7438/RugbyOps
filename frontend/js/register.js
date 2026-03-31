// Register Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // If already logged in, redirect to dashboard
    if (isLoggedIn()) {
        redirectByRole();
        return;
    }
    
    var registerForm = document.getElementById('registerForm');
    var errorMessage = document.getElementById('errorMessage');
    
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        var firstName = document.getElementById('firstName').value.trim();
        var lastName = document.getElementById('lastName').value.trim();
        var email = document.getElementById('email').value.trim();
        var phone = document.getElementById('phone').value.trim();
        var username = document.getElementById('username').value.trim();
        var password = document.getElementById('password').value;
        var confirmPassword = document.getElementById('confirmPassword').value;
        var memberType = document.getElementById('memberType').value;
        var terms = document.getElementById('terms').checked;
        
        // Validation
        if (!firstName || !lastName) {
            showError('Please enter your full name');
            return;
        }
        
        if (!email) {
            showError('Please enter your email');
            return;
        }
        
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address');
            return;
        }
        
        if (!username) {
            showError('Please enter a username');
            return;
        }
        
        if (username.length < 4) {
            showError('Username must be at least 4 characters');
            return;
        }
        
        if (!password) {
            showError('Please enter a password');
            return;
        }
        
        if (password.length < 6) {
            showError('Password must be at least 6 characters');
            return;
        }
        
        if (password !== confirmPassword) {
            showError('Passwords do not match');
            return;
        }
        
        if (!memberType) {
            showError('Please select a member type');
            return;
        }
        
        if (!terms) {
            showError('You must agree to the terms and conditions');
            return;
        }
        
        // Attempt registration
        var userData = {
            firstName: firstName,
            lastName: lastName,
            email: email,
            phone: phone,
            username: username,
            password: password,
            memberType: memberType
        };
        
        var result = register(userData);
        
        if (result.success) {
            showSuccess('Registration successful! Redirecting to login...');
            
            // Redirect to login after short delay
            setTimeout(function() {
                window.location.href = 'login.html';
            }, 2000);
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
