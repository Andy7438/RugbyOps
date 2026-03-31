// API Configuration
var API_BASE_URL = '/api';

// Get token from localStorage
function getToken() {
    return localStorage.getItem('token');
}

// Get user from localStorage
function getCurrentUser() {
    var userStr = localStorage.getItem('user');
    if (userStr) {
        try {
            return JSON.parse(userStr);
        } catch (e) {
            return null;
        }
    }
    return null;
}

// Save user and token to localStorage
function saveUser(user, token) {
    localStorage.setItem('user', JSON.stringify(user));
    if (token) {
        localStorage.setItem('token', token);
    }
}

// Logout function
function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = '/pages/auth/login.html';
}

// Generate unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Make API request
function apiRequest(endpoint, method, data, callback) {
    var url = API_BASE_URL + endpoint;
    var xhr = new XMLHttpRequest();
    
    xhr.open(method, url, true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    
    var token = getToken();
    if (token) {
        xhr.setRequestHeader('Authorization', 'Bearer ' + token);
    }
    
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            console.log('API Response:', endpoint, xhr.status, xhr.responseText);
            if (xhr.status >= 200 && xhr.status < 300) {
                try {
                    var response = JSON.parse(xhr.responseText);
                    callback(null, response);
                } catch (e) {
                    callback(null, xhr.responseText);
                }
            } else {
                try {
                    var errorResponse = JSON.parse(xhr.responseText);
                    callback(errorResponse, null);
                } catch (e) {
                    callback({ message: 'Request failed with status ' + xhr.status }, null);
                }
            }
        }
    };
    
    xhr.onerror = function() {
        callback({ message: 'Network error. Please check your connection.' }, null);
    };
    
    if (data) {
        xhr.send(JSON.stringify(data));
    } else {
        xhr.send();
    }
}

// Login API call
function apiLogin(username, password, callback) {
    apiRequest('/auth/login', 'POST', { username: username, password: password }, function(error, response) {
        console.log('Login response:', error, response);
        if (error) {
            callback(error, null);
        } else if (response && response.success && response.data) {
            var userData = {
                username: response.data.username,
                name: response.data.name,
                email: response.data.email,
                role: response.data.role
            };
            saveUser(userData, response.data.token);
            callback(null, { user: userData, token: response.data.token });
        } else {
            callback({ message: response ? response.message : 'Login failed' }, null);
        }
    });
}

// Register API call
function apiRegister(userData, callback) {
    apiRequest('/auth/register', 'POST', userData, function(error, response) {
        callback(error, response);
    });
}

// Get profile API call
function apiGetProfile(callback) {
    apiRequest('/auth/me', 'GET', null, function(error, response) {
        if (error) {
            callback(error, null);
        } else if (response && response.success) {
            callback(null, response.data);
        } else {
            callback({ message: response ? response.message : 'Failed to get profile' }, null);
        }
    });
}

// Update profile API call
function apiUpdateProfile(userData, callback) {
    apiRequest('/auth/profile', 'PUT', userData, function(error, response) {
        callback(error, response);
    });
}

// Change password API call
function apiChangePassword(oldPassword, newPassword, callback) {
    apiRequest('/auth/change-password', 'POST', { currentPassword: oldPassword, newPassword: newPassword }, function(error, response) {
        callback(error, response);
    });
}

// Check if user is logged in
function isLoggedIn() {
    return getToken() !== null && getCurrentUser() !== null;
}

// Check user role
function hasRole(role) {
    var user = getCurrentUser();
    return user && user.role === role;
}

// Get role display name
function getRoleDisplayName(role) {
    var roles = {
        'membership_assistant': 'Membership Assistant',
        'coach': 'Coach',
        'event_assistant': 'Event Assistant',
        'chairperson': 'Chairperson',
        'youth_player': 'Youth Player',
        'player_member': 'Player Member',
        'non_player_member': 'Non-Player Member'
    };
    return roles[role] || role;
}
