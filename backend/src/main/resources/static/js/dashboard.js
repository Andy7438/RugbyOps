// Dashboard Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (!requireAuth()) {
        return;
    }
    
    // Get current user
    var user = getCurrentUser();
    
    // Update user name in header
    var userNameEl = document.getElementById('userName');
    var welcomeNameEl = document.getElementById('welcomeName');
    
    if (userNameEl) {
        userNameEl.textContent = user.name || user.username;
    }
    if (welcomeNameEl) {
        welcomeNameEl.textContent = user.name || user.username;
    }
    
    // Update navigation based on role
    updateNavigation(user.role);
    
    // Load dashboard data
    loadDashboardData(user.role);
});

// Update navigation based on user role
function updateNavigation(role) {
    var nav = document.querySelector('.nav');
    if (!nav) return;
    
    // Clear existing nav items
    nav.innerHTML = '';
    
    // Add common links
    var homeLink = document.createElement('a');
    homeLink.href = '../../index.html';
    homeLink.className = 'nav-link';
    homeLink.textContent = 'Home';
    nav.appendChild(homeLink);
    
    var dashboardLink = document.createElement('a');
    dashboardLink.href = 'dashboard.html';
    dashboardLink.className = 'nav-link active';
    dashboardLink.textContent = 'Dashboard';
    nav.appendChild(dashboardLink);
    
    // Add role-specific links
    if (role === 'membership_assistant' || role === 'chairperson') {
        var membersLink = document.createElement('a');
        membersLink.href = 'member-list.html';
        membersLink.className = 'nav-link';
        membersLink.textContent = 'Members';
        nav.appendChild(membersLink);
    }
    
    if (role === 'chairperson' || role === 'coach' || role === 'membership_assistant') {
        var teamsLink = document.createElement('a');
        teamsLink.href = 'team-list.html';
        teamsLink.className = 'nav-link';
        teamsLink.textContent = 'Teams';
        nav.appendChild(teamsLink);
    }
    
    if (role === 'event_assistant' || role === 'chairperson' || role === 'coach') {
        var fixturesLink = document.createElement('a');
        fixturesLink.href = 'fixture-list.html';
        fixturesLink.className = 'nav-link';
        fixturesLink.textContent = 'Fixtures';
        nav.appendChild(fixturesLink);
    }
    
    if (role === 'coach' || role === 'event_assistant') {
        var trainingLink = document.createElement('a');
        trainingLink.href = '../training/training-list.html';
        trainingLink.className = 'nav-link';
        trainingLink.textContent = 'Training';
        nav.appendChild(trainingLink);
    }
    
    // Add profile link
    var profileLink = document.createElement('a');
    profileLink.href = 'my-profile.html';
    profileLink.className = 'nav-link';
    profileLink.textContent = 'Profile';
    nav.appendChild(profileLink);
    
    // Add user info
    var user = getCurrentUser();
    var userSpan = document.createElement('span');
    userSpan.className = 'nav-link user-info';
    userSpan.textContent = 'Hello, ' + (user.name || user.username);
    nav.appendChild(userSpan);
    
    // Add logout button
    var logoutLink = document.createElement('a');
    logoutLink.href = '#';
    logoutLink.className = 'nav-link btn-register logout-btn';
    logoutLink.textContent = 'Logout';
    nav.appendChild(logoutLink);
    
    // Re-attach logout event
    logoutLink.addEventListener('click', function(e) {
        e.preventDefault();
        logout();
    });
}

// Load dashboard data based on role
function loadDashboardData(role) {
    // In a real application, this would fetch data from the server
    // For demo, we use mock data
    
    var stats = {
        'membership_assistant': {
            totalMembers: 156,
            totalTeams: 8,
            upcomingFixtures: 12,
            complianceRate: '94%'
        },
        'coach': {
            totalMembers: 24,
            totalTeams: 2,
            upcomingFixtures: 5,
            complianceRate: '100%'
        },
        'event_assistant': {
            totalMembers: '-',
            totalTeams: 8,
            upcomingFixtures: 12,
            complianceRate: '-'
        },
        'chairperson': {
            totalMembers: 156,
            totalTeams: 8,
            upcomingFixtures: 12,
            complianceRate: '94%'
        },
        'player_member': {
            totalMembers: '-',
            totalTeams: 1,
            upcomingFixtures: 3,
            complianceRate: 'Valid'
        },
        'youth_player': {
            totalMembers: '-',
            totalTeams: 1,
            upcomingFixtures: 2,
            complianceRate: 'Valid'
        }
    };
    
    var roleStats = stats[role] || stats['player_member'];
    
    // Update stats
    var totalMembersEl = document.getElementById('totalMembers');
    var totalTeamsEl = document.getElementById('totalTeams');
    var upcomingFixturesEl = document.getElementById('upcomingFixtures');
    var complianceRateEl = document.getElementById('complianceRate');
    
    if (totalMembersEl) totalMembersEl.textContent = roleStats.totalMembers;
    if (totalTeamsEl) totalTeamsEl.textContent = roleStats.totalTeams;
    if (upcomingFixturesEl) upcomingFixturesEl.textContent = roleStats.upcomingFixtures;
    if (complianceRateEl) complianceRateEl.textContent = roleStats.complianceRate;
}
