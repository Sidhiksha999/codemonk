document.addEventListener('DOMContentLoaded', () => {
    // Reveal-on-scroll functionality
    const revealables = document.querySelectorAll('.revealable');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.15 // Element is 15% visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, observerOptions);

    revealables.forEach(el => {
        observer.observe(el);
    });

    // Optionally, add more dynamic animations or interactions here
    // Example: A simple hover effect for social icons could be done purely in CSS,
    // but JS could add more complex sequences if needed.
});