// Login Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('Login page loaded');
    
    // If already logged in, redirect to dashboard
    if (isLoggedIn()) {
        console.log('User already logged in, redirecting...');
        window.location.href = '/pages/dashboard/dashboard.html';
        return;
    }
    
    var loginForm = document.getElementById('loginForm');
    
    // Create error message element if not exists
    var errorMessage = document.getElementById('errorMessage');
    if (!errorMessage) {
        errorMessage = document.createElement('div');
        errorMessage.id = 'errorMessage';
        errorMessage.className = 'alert';
        errorMessage.style.display = 'none';
        loginForm.insertBefore(errorMessage, loginForm.firstChild);
    }
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Login form submitted');
        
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
        
        // Show loading
        showLoading();
        
        // Attempt login - using direct XMLHttpRequest
        var xhr = new XMLHttpRequest();
        xhr.open('POST', '/api/auth/login', true);
        xhr.setRequestHeader('Content-Type', 'application/json');
        
        xhr.onreadystatechange = function() {
            if (xhr.readyState === 4) {
                hideLoading();
                console.log('Login response status:', xhr.status);
                
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        var response = JSON.parse(xhr.responseText);
                        console.log('Login response:', response);
                        
                        if (response.success && response.data) {
                            // Save user and token
                            var userData = {
                                username: response.data.username,
                                name: response.data.name,
                                email: response.data.email,
                                role: response.data.role
                            };
                            localStorage.setItem('user', JSON.stringify(userData));
                            localStorage.setItem('token', response.data.token);
                            
                            console.log('Login successful, redirecting...');
                            // Direct redirect
                            window.location.href = '/pages/dashboard/dashboard.html';
                        } else {
                            showError(response.message || 'Login failed');
                        }
                    } catch (e) {
                        showError('Login failed: ' + e.message);
                    }
                } else {
                    try {
                        var errorResponse = JSON.parse(xhr.responseText);
                        showError(errorResponse.message || 'Invalid username or password');
                    } catch (e) {
                        showError('Invalid username or password');
                    }
                }
            }
        };
        
        xhr.onerror = function() {
            hideLoading();
            showError('Network error. Please try again.');
        };
        
        xhr.send(JSON.stringify({ username: username, password: password }));
    });
    
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.className = 'alert alert-error';
        errorMessage.style.display = 'block';
    }
    
    function showLoading() {
        var submitBtn = loginForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Logging in...';
        }
    }
    
    function hideLoading() {
        var submitBtn = loginForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Login';
        }
    }
});
