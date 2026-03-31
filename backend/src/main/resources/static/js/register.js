// Register Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // If already logged in, redirect to dashboard
    if (isLoggedIn()) {
        redirectByRole();
        return;
    }
    
    var registerForm = document.getElementById('registerForm');
    
    // Create error message element if not exists
    var errorMessage = document.getElementById('errorMessage');
    if (!errorMessage) {
        errorMessage = document.createElement('div');
        errorMessage.id = 'errorMessage';
        errorMessage.className = 'alert';
        errorMessage.style.display = 'none';
        registerForm.insertBefore(errorMessage, registerForm.firstChild);
    }
    
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        var firstName = document.getElementById('firstName');
        var lastName = document.getElementById('lastName');
        var email = document.getElementById('email');
        var phone = document.getElementById('phone');
        var username = document.getElementById('username');
        var password = document.getElementById('password');
        var confirmPassword = document.getElementById('confirmPassword');
        var memberType = document.getElementById('memberType');
        var agreeTerms = document.getElementById('agreeTerms');
        
        // Get values
        var firstNameVal = firstName ? firstName.value.trim() : '';
        var lastNameVal = lastName ? lastName.value.trim() : '';
        var emailVal = email ? email.value.trim() : '';
        var phoneVal = phone ? phone.value.trim() : '';
        var usernameVal = username ? username.value.trim() : '';
        var passwordVal = password ? password.value : '';
        var confirmPasswordVal = confirmPassword ? confirmPassword.value : '';
        var memberTypeVal = memberType ? memberType.value : '';
        var termsChecked = agreeTerms ? agreeTerms.checked : false;
        
        // Validation
        if (!emailVal) {
            showError('Please enter your email');
            return;
        }
        
        if (!isValidEmail(emailVal)) {
            showError('Please enter a valid email address');
            return;
        }
        
        if (!usernameVal) {
            showError('Please enter a username');
            return;
        }
        
        if (usernameVal.length < 4) {
            showError('Username must be at least 4 characters');
            return;
        }
        
        if (!passwordVal) {
            showError('Please enter a password');
            return;
        }
        
        if (passwordVal.length < 6) {
            showError('Password must be at least 6 characters');
            return;
        }
        
        if (passwordVal !== confirmPasswordVal) {
            showError('Passwords do not match');
            return;
        }
        
        if (!memberTypeVal) {
            showError('Please select a member type');
            return;
        }
        
        if (!termsChecked) {
            showError('You must agree to the terms and conditions');
            return;
        }
        
        // Attempt registration
        var userData = {
            firstName: firstNameVal,
            lastName: lastNameVal,
            email: emailVal,
            phone: phoneVal,
            username: usernameVal,
            password: passwordVal,
            memberType: memberTypeVal
        };
        
        showLoading();
        
        register(userData, function(result) {
            hideLoading();
            
            if (result.success) {
                showSuccess('Registration successful! Redirecting to login...');
                
                setTimeout(function() {
                    window.location.href = 'login.html';
                }, 2000);
            } else {
                showError(result.message);
            }
        });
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
    
    function showLoading() {
        var submitBtn = registerForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Registering...';
        }
    }
    
    function hideLoading() {
        var submitBtn = registerForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Register';
        }
    }
});
