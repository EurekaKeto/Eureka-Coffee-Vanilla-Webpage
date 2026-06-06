
document.addEventListener('DOMContentLoaded', () => {
    
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links');

    // Toggle the 'active' class on the navigation links when the button is clicked
    hamburgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

});