// Copy to Clipboard Button
document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
        const textToCopy = button.getAttribute('data-copy');

        try {
            await navigator.clipboard.writeText(textToCopy);

            // Visual feedback
            const originalText = button.querySelector('.btn-text').textContent;
            const originalIcon = button.querySelector('.btn-icon').textContent;

            button.classList.add('copied');
            button.querySelector('.btn-text').textContent = 'Copied!';
            button.querySelector('.btn-icon').textContent = '✓';

            // Reset after 2 seconds
            setTimeout(() => {
                button.classList.remove('copied');
                button.querySelector('.btn-text').textContent = originalText;
                button.querySelector('.btn-icon').textContent = originalIcon;
            }, 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    });
});

// Tab Switching
document.querySelectorAll('.tab-btn').forEach(button => {
    button.addEventListener('click', () => {
        const tabName = button.getAttribute('data-tab');

        // Remove active class from all buttons and contents
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        const tabContent = document.querySelector(`#${tabName}`);
        if (tabContent) {
            tabContent.classList.add('active');
        }
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        // Only prevent default for same-page anchors
        if (href.length > 1 && href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 60; // Account for sticky navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Highlight active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add subtle entrance animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply to cards and elements
document.querySelectorAll('.problem-card, .arch-detail, .workflow-step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Initialize first tab as active
const firstTabBtn = document.querySelector('.tab-btn');
if (firstTabBtn) {
    firstTabBtn.classList.add('active');
    const firstTabId = firstTabBtn.getAttribute('data-tab');
    const firstTabContent = document.getElementById(firstTabId);
    if (firstTabContent) {
        firstTabContent.classList.add('active');
    }
}
