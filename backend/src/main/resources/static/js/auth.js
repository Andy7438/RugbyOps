// Auth JavaScript Functions

// Login function
function login(username, password, callback) {
    apiLogin(username, password, function(error, data) {
        if (error) {
            callback({ success: false, message: error.message || 'Invalid username or password' });
        } else {
            callback({ success: true, user: data.user });
        }
    });
}

// Register function
function register(userData, callback) {
    apiRegister(userData, function(error, response) {
        if (error) {
            callback({ success: false, message: error.message || 'Registration failed' });
        } else {
            callback({ success: true, message: response.message || 'Registration successful' });
        }
    });
}

// Change password function
function changePassword(oldPassword, newPassword, callback) {
    apiChangePassword(oldPassword, newPassword, function(error, response) {
        if (error) {
            callback({ success: false, message: error.message || 'Failed to change password' });
        } else {
            callback({ success: true, message: response.message || 'Password changed successfully' });
        }
    });
}

// Update profile function
function updateProfile(userData, callback) {
    apiUpdateProfile(userData, function(error, response) {
        if (error) {
            callback({ success: false, message: error.message || 'Failed to update profile' });
        } else if (response && response.success) {
            if (response.data) {
                saveUser(response.data);
            }
            callback({ success: true, message: response.message || 'Profile updated successfully', user: response.data });
        } else {
            callback({ success: false, message: 'Failed to update profile' });
        }
    });
}

// Get current profile from server
function getProfile(callback) {
    apiGetProfile(function(error, data) {
        if (error) {
            callback({ success: false, message: error.message });
        } else {
            saveUser(data);
            callback({ success: true, user: data });
        }
    });
}
