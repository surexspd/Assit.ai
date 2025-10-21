// Login form handling
const loginForm = document.querySelector('form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent default form submission

    // Basic validation
    if (usernameInput.value.trim() === '' || passwordInput.value.trim() === '') {
        alert('Please fill in all fields');
        return;
    }

    // Here you would typically make an API call to verify credentials
    // For demonstration, we'll just redirect to user.html
    window.location.href = 'user.html';
});