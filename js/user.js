// Sidebar toggle functionality
const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebar = document.querySelector('.sidebar');

sidebarToggle.addEventListener('change', () => {
    if (sidebarToggle.checked) {
        sidebar.style.left = '0';
    } else {
        sidebar.style.left = '-250px';
    }
});

// Search functionality
const searchButton = document.querySelector('.search-button');
const searchInput = document.querySelector('.search-bar input');

searchButton.addEventListener('click', () => {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) {
        alert(`Searching for: ${searchTerm}`);
        // Add your search functionality here
    }
});

// User profile button functionality
const profileButton = document.querySelector('.user-section button');
profileButton.addEventListener('click', () => {
    // Add profile menu toggle functionality here
    alert('Profile menu clicked');
});

// Logout functionality
const logoutLink = document.querySelector('.logout');
logoutLink.addEventListener('click', (e) => {
    const confirmLogout = confirm('Are you sure you want to logout?');
    if (!confirmLogout) {
        e.preventDefault();
    }
});