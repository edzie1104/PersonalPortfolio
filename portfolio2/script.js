// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);
});

// Theme Toggle Functionality
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme preference or use preferred color scheme
const currentTheme = localStorage.getItem('theme') || 
                    (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

// Apply the current theme
body.setAttribute('data-theme', currentTheme);

// Update the icon based on current theme
if (currentTheme === 'light') {
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
} else {
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
}

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update the icon with animation
    themeIcon.style.transform = 'scale(0)';
    setTimeout(() => {
        if (newTheme === 'light') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
        themeIcon.style.transform = 'scale(1)';
    }, 200);
});

// Menu Toggle Functionality
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
    
    // Add animation to menu items
    const navLinks = document.querySelectorAll('.navbar a');
    navLinks.forEach((link, index) => {
        if (navbar.classList.contains('active')) {
            link.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.1 + 0.3}s`;
        } else {
            link.style.animation = '';
        }
    });
};

// Close menu when clicking on a link or scrolling
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});

// Sticky Header on Scroll
let header = document.querySelector('header');

window.onscroll = () => {
    header.classList.toggle('sticky', window.scrollY > 100);
    
    // Close menu when scrolling
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
    
    // Show/hide back to top button
    const backToTop = document.querySelector('.back-to-top');
    if (window.scrollY > 300) {
        backToTop.classList.add('active');
    } else {
        backToTop.classList.remove('active');
    }
};

// Scroll Reveal Animation
ScrollReveal({ 
    reset: false,
    distance: '80px',
    duration: 1500,
    delay: 200,
    easing: 'cubic-bezier(0.5, 0, 0, 1)'
});

// Apply scroll reveal to elements
ScrollReveal().reveal('.home-content, .heading', { 
    origin: 'top',
    interval: 100
});

ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { 
    origin: 'bottom',
    interval: 100
});

ScrollReveal().reveal('.home-content h1, .about-img', { 
    origin: 'left',
    interval: 100
});

ScrollReveal().reveal('.home-content p, .about-content', { 
    origin: 'right',
    interval: 100
});

// Typed.js Animation
const typed = new Typed('.multiple-text', {
    strings: ['Web Developer', 'Musician', 'Programmer', 'IT Student'],
    typeSpeed: 100,
    backSpeed: 80,
    backDelay: 1000,
    loop: true,
    showCursor: true,
    cursorChar: '|',
    smartBackspace: true
});

// Animate skill bars on scroll
const skillBars = document.querySelectorAll('.skill-progress');

function animateSkillBars() {
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        if (isElementInViewport(bar)) {
            bar.style.width = width;
        }
    });
}

function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// Custom cursor effect
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    cursorOutline.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    
    // Scale up when hovering interactive elements
    const interactiveElements = ['A', 'BUTTON', 'INPUT', 'TEXTAREA'];
    if (interactiveElements.includes(e.target.tagName) || e.target.classList.contains('btn')) {
        cursorOutline.style.width = '60px';
        cursorOutline.style.height = '60px';
        cursorOutline.style.backgroundColor = 'transparent';
        cursorOutline.style.borderColor = 'var(--main-color)';
        cursorOutline.style.opacity = '0.8';
    } else {
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
        cursorOutline.style.backgroundColor = 'transparent';
        cursorOutline.style.borderColor = 'var(--main-color)';
        cursorOutline.style.opacity = '0.5';
    }
});

// Hide cursor on touch devices
function isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints;
}

if (isTouchDevice()) {
    cursorDot.style.display = 'none';
    cursorOutline.style.display = 'none';
}

// Form submission effect
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show confetti effect
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
        
        // Show success message
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="bx bx-check"></i> Message Sent!';
        submitBtn.style.backgroundColor = '#4BB543';
        
        // Reset after 3 seconds
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.backgroundColor = '';
            contactForm.reset();
        }, 3000);
    });
}

// Back to top button functionality
const backToTopBtn = document.querySelector('.back-to-top');
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Smooth scrolling for all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Portfolio item hover effect
const portfolioItems = document.querySelectorAll('.portfolio-box');
portfolioItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.querySelector('img').style.transform = 'scale(1.1)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.querySelector('img').style.transform = 'scale(1)';
    });
});

// Wave animation for service boxes
const serviceBoxes = document.querySelectorAll('.services-box');
serviceBoxes.forEach(box => {
    box.addEventListener('mouseenter', () => {
        box.querySelector('.service-wave').style.transform = 'translateY(0)';
    });
    
    box.addEventListener('mouseleave', () => {
        box.querySelector('.service-wave').style.transform = 'translateY(100%)';
    });
});

// Initialize animations after page load
window.addEventListener('load', () => {
    // Animate the home content
    const homeContent = document.querySelector('.home-content');
    if (homeContent) {
        homeContent.style.opacity = '1';
    }
    
    // Animate the profile image
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.style.animation = 'floatImage 4s ease-in-out infinite';
    }
});

// Highlight active nav link based on scroll position
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 300) {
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