document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const siteHeader = document.querySelector('.site-header');

    if (navToggle && siteHeader) {
        
        navToggle.addEventListener('click', () => {
            siteHeader.classList.toggle('active');
        });

        
        const navLinks = document.querySelectorAll('.main-nav a, .header-actions a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                siteHeader.classList.remove('active');
            });
        });
    }
});