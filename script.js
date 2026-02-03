document.addEventListener('DOMContentLoaded', () => {
    console.log('Promethean Guide Site Loaded');

    // Mobile Menu Toggle (Simplified placeholder for now)
    // const navbar = document.querySelector('.navbar');
    // ...
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
