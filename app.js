document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Menu Toggle
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileNavToggle && navLinksContainer) {
        mobileNavToggle.addEventListener('click', () => {
            mobileNavToggle.classList.toggle('open');
            navLinksContainer.classList.toggle('open');
        });

        // Close mobile nav when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNavToggle.classList.remove('open');
                navLinksContainer.classList.remove('open');
            });
        });
    }

    // 2. Active Section Spy on Scroll
    const sections = document.querySelectorAll('section');
    
    function scrollSpy() {
        const scrollPosition = window.scrollY + 150; // offset for nav header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', scrollSpy);
    scrollSpy(); // run once on load

    // 3. Skills Bar Animation on Intersection
    const skillBars = document.querySelectorAll('.skill-bar');
    
    // Store original widths from inline styles and reset them to 0% for animation
    const originalWidths = [];
    skillBars.forEach((bar, idx) => {
        originalWidths[idx] = bar.style.width;
        bar.style.width = '0%';
    });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    skillBars.forEach((bar, idx) => {
                        bar.style.width = originalWidths[idx];
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        observer.observe(skillsSection);
    }

    // 4. Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = 'Sending Message...';
            submitBtn.disabled = true;

            // Save to local storage to demonstrate functioning messaging capability
            const msgObj = {
                name,
                email,
                subject,
                message,
                timestamp: new Date().toISOString()
            };

            const existingMessages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
            existingMessages.push(msgObj);
            localStorage.setItem('portfolio_messages', JSON.stringify(existingMessages));

            // Simulate server network latency
            setTimeout(() => {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;

                formFeedback.classList.remove('hidden', 'error');
                formFeedback.classList.add('success');
                formFeedback.textContent = `Thank you, ${name}! Your message has been saved and simulated successfully.`;

                contactForm.reset();

                // Fade out feedback message after 5 seconds
                setTimeout(() => {
                    formFeedback.classList.add('hidden');
                }, 5000);
            }, 1200);
        });
    }
});
