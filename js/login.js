document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = loginForm.username.value;
        const password = loginForm.password.value;

        // Simulate authentication
        if (username === 'dra.keyla' && password === 'baldeon') {
            // Store session information
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('username', 'Dr. Keyla Kely');

            // Redirect to the dashboard
            window.location.href = 'index.html';
        } else {
            // Show an error message (you can replace this with a more elegant notification)
            alert('Usuario o contraseña incorrectos.');
        }
    });
});
