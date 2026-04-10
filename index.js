// Select all elements with the 'reveal' class
const reveals = document.querySelectorAll('.reveal');

// Create an intersection observer
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // If the element is visible in the viewport
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: Stop observing once it has revealed
            observer.unobserve(entry.target); 
        }
    });
}, {
    // Trigger when 15% of the element is visible
    threshold: 0.15 
});

// Attach the observer to each reveal element
reveals.forEach(reveal => {
    revealObserver.observe(reveal);
});