/* ==========================================================================
   Aarti Suryavanshi - Portfolio Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initializeNavbar();
    initializeScrollAnimations();
    initializeContactForm();
});

/**
 * Mobile navigation and sticky header functionality
 */
function initializeNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when links are clicked (for mobile navigation)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

/**
 * Scroll reveal animations using Intersection Observer
 */
function initializeScrollAnimations() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            root: null, // viewport
            rootMargin: '0px',
            threshold: 0.15 // trigger when 15% of the element is visible
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Once animation has triggered, stop observing
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for older browsers
        revealElements.forEach(element => {
            element.classList.add('active');
        });
    }
}

/**
 * Contact form handling and simulated submission feedback
 */
function initializeContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    const submitBtn = document.getElementById('form-submit');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic client-side checks
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
            showFeedback('Please fill out all the fields.', 'error');
            return;
        }

        // Change button state to loading
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            Sending...
            <svg class="btn-icon spinning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path></svg>
        `;

        // Simulate API network request (1.5 seconds)
        setTimeout(() => {
            // Restore button state
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;

            // Show success feedback
            showFeedback(`Thank you, ${name}! Your message has been sent successfully. Aarti will get back to you soon.`, 'success');
            
            // Reset the form
            form.reset();
        }, 1500);
    });

    function showFeedback(text, type) {
        feedback.textContent = text;
        feedback.className = `form-feedback ${type}`;
        
        // Auto-scroll feedback into view if not visible
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Success messages will fade out after 6 seconds, errors stay until submission attempt
        if (type === 'success') {
            setTimeout(() => {
                feedback.style.opacity = '0';
                setTimeout(() => {
                    feedback.textContent = '';
                    feedback.className = 'form-feedback';
                    feedback.style.opacity = '1';
                }, 400);
            }, 6000);
        }
    }
}

// Add spinning animation style dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
