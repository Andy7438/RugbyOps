// Forgot Password Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('forgotPasswordForm').addEventListener('submit', function(e) {
        e.preventDefault();
        submitForgotPassword();
    });
});

function submitForgotPassword() {
    var email = document.getElementById('email').value.trim();
    
    if (!email) {
        showAlert('Please enter your email address', 'error');
        return;
    }
    
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showAlert('Please enter a valid email address', 'error');
        return;
    }
    
    showAlert('Password reset link has been sent to your email address', 'success');
    
    setTimeout(function() {
        window.location.href = 'login.html';
    }, 2000);
}
