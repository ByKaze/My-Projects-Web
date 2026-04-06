// Add interaction to the dynamic elements
document.addEventListener('DOMContentLoaded', () => {
    const orb = document.querySelector('.glass-orb');
    const heroVisual = document.querySelector('.hero-visual');
    
    // Slight parallax effect on the orb based on mouse movement
    if (heroVisual && orb) {
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = heroVisual.getBoundingClientRect();
            const mouseX = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
            const mouseY = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
            
            // Limit movement to avoid looking disconnected
            const moveX = Math.max(-20, Math.min(20, mouseX * 20));
            const moveY = Math.max(-20, Math.min(20, mouseY * 20));
            
            orb.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(1.05)`;
        });

        // Reset orb on mouse leave
        heroVisual.addEventListener('mouseleave', () => {
            orb.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
        });
    }

    // Intersection Observer for fade-in animations on cards
    const cards = document.querySelectorAll('.glass-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Optional: Unobserve after animation triggering
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.15}s`;
        observer.observe(card);
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Adjust for navbar
                    behavior: 'smooth'
                });
            }
        });
    });
});
