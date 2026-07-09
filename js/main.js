/**
 * Destiny Medical Center - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileNav();
    initScrollToTop();
    initActiveNav();
    initSmoothScroll();
    initFormValidation();
    initAnimations();
});

/**
 * Mobile Navigation Toggle
 */
function initMobileNav() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
        
        // Close menu when clicking a link
        navMenu.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }
}

/**
 * Scroll to Top Button
 */
function initScrollToTop() {
    const scrollTopBtn = document.querySelector('.scroll-top');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('active');
            } else {
                scrollTopBtn.classList.remove('active');
            }
        });
        
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Set Active Navigation Link
 */
function initActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(function(link) {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

/**
 * Smooth Scroll for Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

/**
 * Form Validation
 */
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Check if this is a form with email
                const formEmail = this.getAttribute('data-form-email');
                if (formEmail) {
                    // Check if this is the contact form or appointment form
                    const isContactForm = this.id === 'contactForm';
                    
                    if (isContactForm) {
                        // Contact form fields
                        const name = this.querySelector('[name="name"]').value;
                        const email = this.querySelector('[name="email"]').value;
                        const phone = this.querySelector('[name="phone"]')?.value || '';
                        const subject = this.querySelector('[name="subject"]').value;
                        const message = this.querySelector('[name="message"]').value;
                        
                        const mailSubject = encodeURIComponent('Contact Form: ' + subject);
                        const mailBody = encodeURIComponent(
                            'Name: ' + name + '\n' +
                            'Email: ' + email + '\n' +
                            'Phone: ' + phone + '\n' +
                            'Subject: ' + subject + '\n\n' +
                            'Message:\n' + message
                        );
                        
                        window.location.href = 'mailto:' + formEmail + '?subject=' + mailSubject + '&body=' + mailBody;
                        showNotification('Your email client will open to send the message.', 'success');
                    } else {
                        // Appointment form fields
                        const firstName = this.querySelector('[name="firstName"]').value;
                        const lastName = this.querySelector('[name="lastName"]').value;
                        const email = this.querySelector('[name="email"]').value;
                        const phone = this.querySelector('[name="phone"]').value;
                        const dateOfBirth = this.querySelector('[name="dateOfBirth"]').value;
                        const appointmentDate = this.querySelector('[name="appointmentDate"]').value;
                        const preferredTime = this.querySelector('[name="preferredTime"]').value;
                        const department = this.querySelector('[name="department"]').value;
                        const doctor = this.querySelector('[name="doctor"]')?.value || 'Any Available Staff';
                        const reason = this.querySelector('[name="reason"]').value;
                        const additionalNotes = this.querySelector('[name="additionalNotes"]')?.value || '';
                        
                        const mailSubject = encodeURIComponent('Appointment Request: ' + firstName + ' ' + lastName);
                        const mailBody = encodeURIComponent(
                            'Appointment Request\n\n' +
                            'Name: ' + firstName + ' ' + lastName + '\n' +
                            'Email: ' + email + '\n' +
                            'Phone: ' + phone + '\n' +
                            'Date of Birth: ' + dateOfBirth + '\n' +
                            'Preferred Date: ' + appointmentDate + '\n' +
                            'Preferred Time: ' + preferredTime + '\n' +
                            'Department: ' + department + '\n' +
                            'Preferred Doctor: ' + doctor + '\n\n' +
                            'Reason for Visit:\n' + reason + '\n\n' +
                            'Additional Notes:\n' + additionalNotes
                        );
                        
                        window.location.href = 'mailto:' + formEmail + '?subject=' + mailSubject + '&body=' + mailBody;
                        showNotification('Your email client will open to send the appointment request.', 'success');
                    }
                } else {
                    showNotification('Thank you! Your message has been sent successfully.', 'success');
                }
                this.reset();
            }
        });
        
        // Real-time validation
        form.querySelectorAll('input, textarea, select').forEach(function(field) {
            field.addEventListener('blur', function() {
                validateField(this);
            });
        });
    });
}

/**
 * Validate individual form field
 */
function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Remove previous error
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    field.classList.remove('error');
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\d\s\-+()]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number';
        }
    }
    
    // Show error if invalid
    if (!isValid) {
        field.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#dc3545';
        errorDiv.style.fontSize = '0.85rem';
        errorDiv.style.marginTop = '5px';
        errorDiv.textContent = errorMessage;
        field.parentNode.appendChild(errorDiv);
    }
    
    return isValid;
}

/**
 * Validate entire form
 */
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(function(field) {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

/**
 * Show Notification
 */
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification ' + type;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background-color: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(function() {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(function() {
            notification.remove();
        }, 300);
    }, 5000);
}

/**
 * Initialize Scroll Animations
 */
function initAnimations() {
    const animatedElements = document.querySelectorAll('.card, .service-item, .doctor-card, .department-card');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        
        animatedElements.forEach(function(element) {
            element.style.opacity = '0';
            observer.observe(element);
        });
    } else {
        // Fallback for browsers without IntersectionObserver
        animatedElements.forEach(function(element) {
            element.classList.add('fade-in');
        });
    }
}

/**
 * Header Scroll Effect
 */
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (header) {
        if (window.pageYOffset > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

/**
 * Phone Number Click Handler
 */
document.querySelectorAll('a[href^="tel:"]').forEach(function(link) {
    link.addEventListener('click', function() {
        // Track phone clicks if needed
        console.log('Phone number clicked:', this.getAttribute('href'));
    });
});

/**
 * WhatsApp Button Handler
 */
document.querySelectorAll('.whatsapp-btn').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const phoneNumber = this.getAttribute('data-phone');
        const message = this.getAttribute('data-message') || 'Hello, I would like to inquire about your services.';
        const whatsappUrl = 'https://wa.me/' + phoneNumber + '?text=' + encodeURIComponent(message);
        window.open(whatsappUrl, '_blank');
    });
});

/**
 * Lazy Load Images
 */
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(function(img) {
            imageObserver.observe(img);
        });
    } else {
        // Fallback
        images.forEach(function(img) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
}

/**
 * Counter Animation for Statistics
 */
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    if ('IntersectionObserver' in window) {
        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000;
                    const increment = target / (duration / 16);
                    let current = 0;
                    
                    const updateCounter = function() {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.floor(current);
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target;
                        }
                    };
                    
                    updateCounter();
                    counterObserver.unobserve(counter);
                }
            });
        });
        
        counters.forEach(function(counter) {
            counterObserver.observe(counter);
        });
    }
}

/**
 * Sticky Header Enhancement
 */
const header = document.querySelector('.header');
if (header) {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 150) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

/**
 * Initialize all modules
 */
document.addEventListener('DOMContentLoaded', function() {
    lazyLoadImages();
    animateCounters();
});
