// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollEffects();
    initAnimations();
    initFormHandling();
    initMobileMenu();
    initSmoothScrolling();
    initLoadingAnimations();
    
    // Initialize new interactive features
    loadWeather();
    initClassFilters();
    initInstructorPopups();
    initStudentStories();
    initPolicyPopups();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Active link highlighting
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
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
}

// Mobile menu functionality
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    // Close menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
}

// Smooth scrolling functionality
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll to section function (for buttons)
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 70;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Scroll effects and animations
function initScrollEffects() {
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.about-card, .feature-item, .pricing-card, .contact-item');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Animation initialization
function initAnimations() {
    // Floating cards animation
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.5}s`;
    });
    
    // Counter animation for stats
    const stats = document.querySelectorAll('.stat h3');
    const animateCounters = () => {
        stats.forEach(stat => {
            const target = parseInt(stat.textContent.replace(/\D/g, ''));
            const suffix = stat.textContent.replace(/\d/g, '');
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = target + suffix;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current) + suffix;
                }
            }, 30);
        });
    };
    
    // Trigger counter animation when stats section is visible
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }
}

// Form handling
function initFormHandling() {
    const trialForm = document.getElementById('trialForm');
    
    if (trialForm) {
        trialForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(trialForm);
            const data = Object.fromEntries(formData);
            
            // Validate form
            if (validateForm(data)) {
                // Show loading state
                const submitBtn = trialForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    showSuccessMessage();
                    trialForm.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            }
        });
    }
}

// Form validation
function validateForm(data) {
    const errors = [];
    
    if (!data.firstName.trim()) {
        errors.push('First name is required');
    }
    
    if (!data.lastName.trim()) {
        errors.push('Last name is required');
    }
    
    if (!data.email.trim()) {
        errors.push('Email is required');
    } else if (!isValidEmail(data.email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!data.phone.trim()) {
        errors.push('Phone number is required');
    } else if (!isValidPhone(data.phone)) {
        errors.push('Please enter a valid phone number');
    }
    
    if (!data.membership) {
        errors.push('Please select a membership interest');
    }
    
    if (errors.length > 0) {
        showErrorMessage(errors.join('<br>'));
        return false;
    }
    
    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Phone validation
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Success message
function showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'success-message';
    message.innerHTML = `
        <div class="message-content">
            <i class="fas fa-check-circle"></i>
            <h3>Thank You!</h3>
            <p>Your free trial request has been submitted successfully. We'll contact you within 24 hours to schedule your visit.</p>
            <button onclick="closeMessage()" class="btn-primary">Close</button>
        </div>
    `;
    
    document.body.appendChild(message);
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .success-message {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        
        .message-content {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            text-align: center;
            max-width: 400px;
            margin: 1rem;
            animation: slideUp 0.3s ease;
        }
        
        .message-content i {
            font-size: 3rem;
            color: #28a745;
            margin-bottom: 1rem;
        }
        
        .message-content h3 {
            color: #1a1a1a;
            margin-bottom: 1rem;
        }
        
        .message-content p {
            color: #6c757d;
            margin-bottom: 1.5rem;
            line-height: 1.5;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

// Error message
function showErrorMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'error-message';
    messageDiv.innerHTML = `
        <div class="message-content">
            <i class="fas fa-exclamation-circle"></i>
            <h3>Please Fix the Following:</h3>
            <p>${message}</p>
            <button onclick="closeMessage()" class="btn-primary">Close</button>
        </div>
    `;
    
    document.body.appendChild(messageDiv);
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .error-message {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        }
        
        .message-content {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            text-align: center;
            max-width: 400px;
            margin: 1rem;
            animation: slideUp 0.3s ease;
        }
        
        .message-content i {
            font-size: 3rem;
            color: #dc3545;
            margin-bottom: 1rem;
        }
        
        .message-content h3 {
            color: #1a1a1a;
            margin-bottom: 1rem;
        }
        
        .message-content p {
            color: #6c757d;
            margin-bottom: 1.5rem;
            line-height: 1.5;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from { transform: translateY(30px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
}

// Close message function
function closeMessage() {
    const messages = document.querySelectorAll('.success-message, .error-message');
    messages.forEach(message => message.remove());
}

// Loading animations
function initLoadingAnimations() {
    // Add loading class to elements
    const loadingElements = document.querySelectorAll('.about-card, .feature-item, .pricing-card, .contact-item');
    loadingElements.forEach(el => {
        el.classList.add('loading');
    });
    
    // Trigger loading animation
    setTimeout(() => {
        loadingElements.forEach(el => {
            el.classList.add('loaded');
        });
    }, 100);
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization
const debouncedScroll = debounce(function() {
    // Scroll-based animations and effects
}, 10);

window.addEventListener('scroll', debouncedScroll);

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeMessage();
        
        // Close mobile menu
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    }
});

// Lazy loading for images (if any are added later)
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initLazyLoading();

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Analytics tracking (placeholder for Google Analytics or other tracking)
function trackEvent(category, action, label) {
    // Placeholder for analytics tracking
    console.log(`Analytics: ${category} - ${action} - ${label}`);
}

// Track form submissions
document.addEventListener('submit', function(e) {
    if (e.target.id === 'trialForm') {
        trackEvent('Form', 'Submit', 'Trial Signup');
    }
});

// Track button clicks
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-primary') && e.target.textContent.includes('Start Free Trial')) {
        trackEvent('Button', 'Click', 'Start Free Trial');
    }
});

// Weather Integration
async function loadWeather() {
    try {
        // Simulate weather API call (replace with actual API)
        const weatherData = {
            temp: Math.floor(Math.random() * 30) + 10, // Random temp between 10-40°F
            condition: 'cold'
        };
        
        const tempElement = document.getElementById('weather-temp');
        const motivationElement = document.getElementById('weather-motivation');
        
        if (tempElement && motivationElement) {
            tempElement.textContent = `${weatherData.temp}°F`;
            
            if (weatherData.temp < 32) {
                motivationElement.textContent = `It's ${weatherData.temp}°F on campus. Time for an indoor workout!`;
            } else if (weatherData.temp < 50) {
                motivationElement.textContent = `It's ${weatherData.temp}°F on campus. Perfect for indoor classes!`;
            } else {
                motivationElement.textContent = `It's ${weatherData.temp}°F on campus. Great weather for any activity!`;
            }
        }
    } catch (error) {
        console.log('Weather data unavailable');
    }
}

// Class Filter Functionality
function initClassFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const classCards = document.querySelectorAll('.class-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            classCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease-out';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Instructor Popup Functionality
function initInstructorPopups() {
    const classCards = document.querySelectorAll('.class-card');
    const popup = document.getElementById('instructor-popup');
    const closeBtn = document.querySelector('.popup-close');
    
    // Instructor data (simulated)
    const instructors = {
        'sarah-johnson': {
            name: 'Sarah Johnson',
            bio: 'Certified Zumba instructor with 5 years experience helping students stay active.',
            difficulty: '⭐⭐⭐⭐',
            certifications: ['Zumba', 'CPR', 'First Aid']
        },
        'mike-chen': {
            name: 'Mike Chen',
            bio: 'Personal trainer specializing in HIIT and strength training for college students.',
            difficulty: '⭐⭐⭐⭐⭐',
            certifications: ['NASM', 'CPR', 'HIIT']
        },
        'lisa-patel': {
            name: 'Lisa Patel',
            bio: 'Yoga instructor focused on stress relief and flexibility for academic success.',
            difficulty: '⭐⭐⭐',
            certifications: ['Yoga Alliance', 'CPR', 'Meditation']
        },
        'carlos-rodriguez': {
            name: 'Carlos Rodriguez',
            bio: 'Dance instructor bringing Latin rhythms and energy to campus fitness.',
            difficulty: '⭐⭐⭐',
            certifications: ['Dance', 'CPR', 'Choreography']
        },
        'jessica-williams': {
            name: 'Jessica Williams',
            bio: 'CrossFit coach helping students build strength and confidence.',
            difficulty: '⭐⭐⭐⭐⭐',
            certifications: ['CrossFit', 'CPR', 'Olympic Lifting']
        },
        'david-kim': {
            name: 'David Kim',
            bio: 'Spin instructor creating high-energy cycling experiences for all fitness levels.',
            difficulty: '⭐⭐⭐⭐',
            certifications: ['Spinning', 'CPR', 'Cardio']
        }
    };
    
    classCards.forEach(card => {
        const detailsBtn = card.querySelector('.class-details-btn');
        if (detailsBtn) {
            detailsBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const instructorId = card.getAttribute('data-instructor');
                const instructor = instructors[instructorId];
                
                if (instructor && popup) {
                    document.getElementById('popup-instructor-name').textContent = instructor.name;
                    document.getElementById('popup-instructor-bio').textContent = instructor.bio;
                    document.getElementById('popup-difficulty-stars').textContent = instructor.difficulty;
                    
                    // Update certifications
                    const certContainer = document.querySelector('.certifications');
                    if (certContainer) {
                        certContainer.innerHTML = instructor.certifications
                            .map(cert => `<span class="cert-badge">${cert}</span>`)
                            .join('');
                    }
                    
                    popup.style.display = 'flex';
                }
            });
        }
    });
    
    // Close popup functionality
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            popup.style.display = 'none';
        });
    }
    
    // Close popup when clicking outside
    if (popup) {
        popup.addEventListener('click', (e) => {
            if (e.target === popup) {
                popup.style.display = 'none';
            }
        });
    }
}

// Student Stories Carousel
function initStudentStories() {
    const storyCards = document.querySelectorAll('.story-card');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentStory = 0;
    
    function showStory(index) {
        storyCards.forEach((card, i) => {
            card.classList.toggle('active', i === index);
        });
    }
    
    function nextStory() {
        currentStory = (currentStory + 1) % storyCards.length;
        showStory(currentStory);
    }
    
    function prevStory() {
        currentStory = (currentStory - 1 + storyCards.length) % storyCards.length;
        showStory(currentStory);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextStory);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevStory);
    }
    
    // Auto-rotate stories every 5 seconds
    setInterval(nextStory, 5000);
}

// Policy Popup for Membership Hover
function initPolicyPopups() {
    const membershipElements = document.querySelectorAll('[data-policy]');
    const policyPopup = document.getElementById('policy-popup');
    
    membershipElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            if (policyPopup) {
                const rect = element.getBoundingClientRect();
                policyPopup.style.display = 'block';
                policyPopup.style.top = `${rect.bottom + 10}px`;
                policyPopup.style.left = `${rect.left}px`;
            }
        });
        
        element.addEventListener('mouseleave', () => {
            if (policyPopup) {
                policyPopup.style.display = 'none';
            }
        });
    });
}

// Export functions for global access
window.scrollToSection = scrollToSection;
window.closeMessage = closeMessage;
