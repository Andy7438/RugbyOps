// Index Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    var user = getCurrentUser();
    if (user) {
        // Update navigation to show logged in state
        updateNavForLoggedInUser(user);
    }
    
    // Add smooth scroll for anchor links
    var links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            var targetId = this.getAttribute('href').substring(1);
            var targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add animation to cards on scroll
    var cards = document.querySelectorAll('.card');
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    cards.forEach(function(card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(card);
    });
});

// Update navigation for logged in user
function updateNavForLoggedInUser(user) {
    var nav = document.querySelector('.nav');
    if (nav) {
        nav.innerHTML = '';
        
        // Add home link
        var homeLink = document.createElement('a');
        homeLink.href = 'index.html';
        homeLink.className = 'nav-link active';
        homeLink.textContent = 'Home';
        nav.appendChild(homeLink);
        
        // Add fixtures link
        var fixturesLink = document.createElement('a');
        fixturesLink.href = 'pages/public/fixtures.html';
        fixturesLink.className = 'nav-link';
        fixturesLink.textContent = 'Fixtures';
        nav.appendChild(fixturesLink);
        
        // Add results link
        var resultsLink = document.createElement('a');
        resultsLink.href = 'pages/public/results.html';
        resultsLink.className = 'nav-link';
        resultsLink.textContent = 'Results';
        nav.appendChild(resultsLink);
        
        // Add dashboard link
        var dashboardLink = document.createElement('a');
        dashboardLink.href = 'pages/dashboard/dashboard.html';
        dashboardLink.className = 'nav-link';
        dashboardLink.textContent = 'Dashboard';
        nav.appendChild(dashboardLink);
        
        // Add user info
        var userSpan = document.createElement('span');
        userSpan.className = 'nav-link';
        userSpan.style.color = '#fff';
        userSpan.textContent = 'Hello, ' + (user.name || user.username);
        nav.appendChild(userSpan);
        
        // Add logout button
        var logoutLink = document.createElement('a');
        logoutLink.href = '#';
        logoutLink.className = 'nav-link btn-register logout-btn';
        logoutLink.textContent = 'Logout';
        nav.appendChild(logoutLink);
    }
}
