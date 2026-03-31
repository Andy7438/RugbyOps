// Auth JavaScript Functions

// Mock user database for demo
var mockUsers = [
    {
        id: '1',
        username: 'admin',
        password: 'admin123',
        name: 'Admin User',
        email: 'admin@rugby.com',
        role: 'chairperson',
        phone: '+44 7700 900001'
    },
    {
        id: '2',
        username: 'coach',
        password: 'coach123',
        name: 'John Coach',
        email: 'coach@rugby.com',
        role: 'coach',
        phone: '+44 7700 900002'
    },
    {
        id: '3',
        username: 'assistant',
        password: 'assistant123',
        name: 'Mary Assistant',
        email: 'assistant@rugby.com',
        role: 'membership_assistant',
        phone: '+44 7700 900003'
    },
    {
        id: '4',
        username: 'event',
        password: 'event123',
        name: 'Tom Event',
        email: 'event@rugby.com',
        role: 'event_assistant',
        phone: '+44 7700 900004'
    },
    {
        id: '5',
        username: 'player',
        password: 'player123',
        name: 'James Player',
        email: 'player@rugby.com',
        role: 'player_member',
        phone: '+44 7700 900005'
    },
    {
        id: '6',
        username: 'youth',
        password: 'youth123',
        name: 'Young Player',
        email: 'youth@rugby.com',
        role: 'youth_player',
        phone: '+44 7700 900006'
    }
];

// Login function
function login(username, password) {
    // Find user in mock database
    for (var i = 0; i < mockUsers.length; i++) {
        var user = mockUsers[i];
        if (user.username === username && user.password === password) {
            // Create session
            var sessionUser = {
                id: user.id,
                username: user.username,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone
            };
            saveUser(sessionUser);
            return { success: true, user: sessionUser };
        }
    }
    return { success: false, message: 'Invalid username or password' };
}

// Register function
function register(userData) {
    // Check if username already exists
    for (var i = 0; i < mockUsers.length; i++) {
        if (mockUsers[i].username === userData.username) {
            return { success: false, message: 'Username already exists' };
        }
    }
    
    // Check if email already exists
    for (var i = 0; i < mockUsers.length; i++) {
        if (mockUsers[i].email === userData.email) {
            return { success: false, message: 'Email already exists' };
        }
    }
    
    // Create new user
    var newUser = {
        id: generateId(),
        username: userData.username,
        password: userData.password,
        name: userData.firstName + ' ' + userData.lastName,
        email: userData.email,
        role: userData.memberType || 'player_member',
        phone: userData.phone || ''
    };
    
    // Add to mock database
    mockUsers.push(newUser);
    
    return { success: true, message: 'Registration successful' };
}

// Change password function
function changePassword(oldPassword, newPassword) {
    var user = getCurrentUser();
    if (!user) {
        return { success: false, message: 'User not logged in' };
    }
    
    // Find user in mock database
    for (var i = 0; i < mockUsers.length; i++) {
        if (mockUsers[i].id === user.id) {
            if (mockUsers[i].password !== oldPassword) {
                return { success: false, message: 'Current password is incorrect' };
            }
            mockUsers[i].password = newPassword;
            return { success: true, message: 'Password changed successfully' };
        }
    }
    
    return { success: false, message: 'User not found' };
}

// Update profile function
function updateProfile(userData) {
    var user = getCurrentUser();
    if (!user) {
        return { success: false, message: 'User not logged in' };
    }
    
    // Find user in mock database
    for (var i = 0; i < mockUsers.length; i++) {
        if (mockUsers[i].id === user.id) {
            mockUsers[i].name = userData.name || mockUsers[i].name;
            mockUsers[i].email = userData.email || mockUsers[i].email;
            mockUsers[i].phone = userData.phone || mockUsers[i].phone;
            
            // Update session
            var sessionUser = {
                id: mockUsers[i].id,
                username: mockUsers[i].username,
                name: mockUsers[i].name,
                email: mockUsers[i].email,
                role: mockUsers[i].role,
                phone: mockUsers[i].phone
            };
            saveUser(sessionUser);
            
            return { success: true, message: 'Profile updated successfully', user: sessionUser };
        }
    }
    
    return { success: false, message: 'User not found' };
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
