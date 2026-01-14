/*=============== PORTFOLIO WEBSITE - MAIN JAVASCRIPT ===============*/

// =============== PRELOADER ===============
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    
    // Hide preloader after page loads
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 1000);
});

// =============== NAVIGATION MENU (MOBILE) ===============
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');

// Show menu when toggle button is clicked
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Hide menu when close button is clicked
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Hide menu when a nav link is clicked (mobile)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// =============== SCROLL HEADER ===============
function scrollHeader() {
    const header = document.getElementById('header');
    
    // When scroll is greater than 50 viewport height, add scroll-header class
    if (window.scrollY >= 50) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
}

window.addEventListener('scroll', scrollHeader);

// =============== ACTIVE SECTION NAVIGATION LINK ===============
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector('.nav__link[href*=' + sectionId + ']');
        
        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        }
    });
}

window.addEventListener('scroll', scrollActive);

// =============== DARK/LIGHT THEME TOGGLE ===============
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

// Get theme from localStorage or default to light
const getCurrentTheme = () => document.body.classList.contains('dark-theme') ? 'dark' : 'light';
const getCurrentIcon = () => themeIcon.classList.contains('fa-moon') ? 'fa-moon' : 'fa-sun';

// Load saved theme from localStorage
const savedTheme = localStorage.getItem('portfolio-theme');
const savedIcon = localStorage.getItem('portfolio-icon');

if (savedTheme) {
    document.body.classList[savedTheme === 'dark' ? 'add' : 'remove']('dark-theme');
    themeIcon.classList.remove('fa-moon', 'fa-sun');
    themeIcon.classList.add(savedIcon);
}

// Toggle theme when button is clicked
themeToggle.addEventListener('click', () => {
    // Toggle dark theme
    document.body.classList.toggle('dark-theme');
    
    // Toggle icon
    if (themeIcon.classList.contains('fa-moon')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
    
    // Save theme and icon to localStorage
    localStorage.setItem('portfolio-theme', getCurrentTheme());
    localStorage.setItem('portfolio-icon', getCurrentIcon());
});

// =============== SCROLL TO TOP BUTTON ===============
const scrollTopBtn = document.getElementById('scroll-top');

function scrollTop() {
    // Show button when scroll is greater than 200px
    if (window.scrollY >= 200) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
}

window.addEventListener('scroll', scrollTop);

// Scroll to top when button is clicked
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =============== SMOOTH SCROLL FOR ALL ANCHOR LINKS ===============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// =============== INITIALIZE AOS (ANIMATE ON SCROLL) ===============
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 1000,      // Animation duration in milliseconds
        easing: 'ease-in-out', // Easing function
        once: true,          // Animation happens only once
        offset: 100,         // Offset from the original trigger point
        delay: 0,            // Delay in milliseconds
    });
}

// =============== SKILL PROGRESS BAR ANIMATION ===============
const skillsSection = document.querySelector('.skills');
let skillsAnimated = false;

function animateSkillBars() {
    if (!skillsAnimated) {
        const skillProgress = document.querySelectorAll('.skill__progress');
        
        skillProgress.forEach(skill => {
            const progressWidth = skill.style.width;
            skill.style.width = '0%';
            
            setTimeout(() => {
                skill.style.width = progressWidth;
            }, 200);
        });
        
        skillsAnimated = true;
    }
}

// Create an Intersection Observer for the skills section
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkillBars();
        }
    });
}, {
    threshold: 0.3
});

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// =============== CONTACT FORM HANDLING ===============
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

// Initialize EmailJS (Replace with your actual EmailJS credentials)
// Get your credentials from: https://www.emailjs.com/
(function() {
    // Initialize EmailJS with your Public Key
    // emailjs.init("YOUR_PUBLIC_KEY"); // Uncomment and replace with your key
})();

// Handle form submission
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Show loading state
        const submitBtn = contactForm.querySelector('.form__submit');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Option 1: Using EmailJS (Uncomment to use)
        /*
        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", formData)
            .then(function(response) {
                showMessage('Message sent successfully! I will get back to you soon.', 'success');
                contactForm.reset();
            }, function(error) {
                showMessage('Failed to send message. Please try again.', 'error');
            })
            .finally(function() {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            });
        */
        
        // Option 2: Using FormSubmit.co (Free service, no setup required)
        // Just replace "your-email@example.com" in the action attribute
        // Or use the simulation below for testing
        
        // Simulated form submission for demo purposes
        setTimeout(() => {
            showMessage('Message sent successfully! I will get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Show form response message
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form__message ${type}`;
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.className = 'form__message';
    }, 5000);
}

// =============== TYPING EFFECT FOR HERO SUBTITLE (OPTIONAL) ===============
const heroSubtitle = document.querySelector('.hero__subtitle');

if (heroSubtitle) {
    const text = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            heroSubtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typing effect after page loads
    setTimeout(typeWriter, 1500);
}

// =============== PROJECTS FILTER (OPTIONAL - For future enhancement) ===============
// You can add project filtering functionality here if needed

// =============== SCROLL REVEAL ANIMATIONS FOR ELEMENTS ===============
function revealElements() {
    const reveals = document.querySelectorAll('[data-reveal]');
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('revealed');
        }
    });
}

window.addEventListener('scroll', revealElements);

// =============== CURSOR CUSTOM EFFECT (OPTIONAL) ===============
// Uncomment if you want a custom cursor effect
/*
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});
*/

// =============== LAZY LOADING FOR IMAGES ===============
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
});

// =============== PROJECT CARD TILT EFFECT (OPTIONAL) ===============
const projectCards = document.querySelectorAll('.project__card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'transform 0.1s';
    });
    
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transition = 'transform 0.3s';
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// =============== PARALLAX EFFECT FOR HERO SECTION ===============
const heroSection = document.querySelector('.hero');

if (heroSection) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroContent = heroSection.querySelector('.hero__content');
        const heroImage = heroSection.querySelector('.hero__image');
        
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / 500);
        }
        
        if (heroImage && scrolled < window.innerHeight) {
            heroImage.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });
}

// =============== CONSOLE MESSAGE ===============
console.log('%c👋 Welcome to My Portfolio!', 'color: #3b82f6; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, and JavaScript', 'color: #6b7280; font-size: 14px;');
console.log('%cFeel free to explore the code!', 'color: #10b981; font-size: 14px;');

// =============== PERFORMANCE OPTIMIZATION ===============
// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll events for better performance
const efficientScroll = debounce(() => {
    scrollHeader();
    scrollActive();
    scrollTop();
});

window.addEventListener('scroll', efficientScroll);

// =============== PREVENT FLASH OF UNSTYLED CONTENT (FOUC) ===============
document.documentElement.classList.add('js-enabled');

// =============== SERVICE WORKER REGISTRATION (FOR PWA - OPTIONAL) ===============
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered:', registration))
            .catch(error => console.log('SW registration failed:', error));
    });
}
*/

// =============== COPY EMAIL TO CLIPBOARD ===============
const emailLinks = document.querySelectorAll('a[href^="mailto:"]');

emailLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const email = link.getAttribute('href').replace('mailto:', '');
        
        // Copy to clipboard
        if (navigator.clipboard) {
            navigator.clipboard.writeText(email).then(() => {
                // Show a temporary tooltip or notification
                showTemporaryMessage(link, 'Email copied!');
            });
        }
    });
});

function showTemporaryMessage(element, message) {
    const tooltip = document.createElement('span');
    tooltip.textContent = message;
    tooltip.style.position = 'absolute';
    tooltip.style.background = 'var(--primary-color)';
    tooltip.style.color = '#ffffff';
    tooltip.style.padding = '0.5rem 1rem';
    tooltip.style.borderRadius = '0.5rem';
    tooltip.style.fontSize = '0.875rem';
    tooltip.style.zIndex = '1000';
    tooltip.style.whiteSpace = 'nowrap';
    tooltip.style.opacity = '0';
    tooltip.style.transition = 'opacity 0.3s';
    
    const rect = element.getBoundingClientRect();
    tooltip.style.top = (rect.top - 40) + 'px';
    tooltip.style.left = rect.left + 'px';
    
    document.body.appendChild(tooltip);
    
    setTimeout(() => {
        tooltip.style.opacity = '1';
    }, 10);
    
    setTimeout(() => {
        tooltip.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(tooltip);
        }, 300);
    }, 2000);
}

// =============== KEYBOARD NAVIGATION ACCESSIBILITY ===============
document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
        navMenu.classList.remove('show-menu');
    }
});

// =============== PRINT STYLES DETECTION ===============
window.addEventListener('beforeprint', () => {
    console.log('Preparing to print...');
    // You can hide/show specific elements before printing
});

window.addEventListener('afterprint', () => {
    console.log('Print completed or cancelled');
});

// =============== DETECT ONLINE/OFFLINE STATUS ===============
window.addEventListener('online', () => {
    console.log('You are back online!');
    showMessage('You are back online!', 'success');
});

window.addEventListener('offline', () => {
    console.log('You are offline');
    showMessage('You are offline. Some features may not work.', 'error');
});

// =============== INITIALIZE ALL FUNCTIONS ON PAGE LOAD ===============
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio website loaded successfully! ✨');
    
    // Initialize scroll-based effects
    scrollHeader();
    scrollActive();
    scrollTop();
    
    // Check if elements are already in view on load
    revealElements();
});
