document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // Preloader
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', function() {
        preloader.classList.add('hide');
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.nav');
    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            nav.classList.remove('active');
        });
    });

    // Active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const scrollPosition = window.scrollY + 100;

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
    });

    // Menu tabs
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuGroups = document.querySelectorAll('.menu-group');
    const menuCategories = document.querySelectorAll('.menu-category');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs, groups and categories
            menuTabs.forEach(tab => tab.classList.remove('active'));
            menuGroups.forEach(group => group.classList.remove('active'));
            menuCategories.forEach(category => category.style.display = 'none');
            
            // Add active class to current tab
            this.classList.add('active');
            
            // Show corresponding menu content
            const target = this.getAttribute('data-target');
            const targetElement = document.getElementById(target);
            
            // Check if it's a menu-group or menu-category
            if (targetElement.classList.contains('menu-group')) {
                targetElement.classList.add('active');
            } else if (targetElement.classList.contains('menu-category')) {
                targetElement.style.display = 'block';
            }
        });
    });
    
    // Initialize menu - hide all menu categories except the first active one
    menuCategories.forEach((category, index) => {
        if (index > 0) {
            category.style.display = 'none';
        }
    });

    // Gallery modal
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryModal = document.querySelector('.gallery-modal');
    const modalImg = document.getElementById('gallery-modal-img');
    const modalCaption = document.querySelector('.modal-caption');
    const closeModal = document.querySelector('.close-modal');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    let currentIndex = 0;

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            currentIndex = index;
            const imgSrc = this.querySelector('img').getAttribute('src');
            const imgAlt = this.querySelector('img').getAttribute('alt');
            
            modalImg.setAttribute('src', imgSrc);
            modalCaption.textContent = imgAlt;
            galleryModal.style.display = 'block';
            
            // Disable scroll on body
            document.body.style.overflow = 'hidden';
        });
    });

    closeModal.addEventListener('click', function() {
        galleryModal.style.display = 'none';
        // Enable scroll on body
        document.body.style.overflow = 'auto';
    });

    prevBtn.addEventListener('click', function() {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        const imgSrc = galleryItems[currentIndex].querySelector('img').getAttribute('src');
        const imgAlt = galleryItems[currentIndex].querySelector('img').getAttribute('alt');
        
        modalImg.setAttribute('src', imgSrc);
        modalCaption.textContent = imgAlt;
    });

    nextBtn.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        const imgSrc = galleryItems[currentIndex].querySelector('img').getAttribute('src');
        const imgAlt = galleryItems[currentIndex].querySelector('img').getAttribute('alt');
        
        modalImg.setAttribute('src', imgSrc);
        modalCaption.textContent = imgAlt;
    });

    // Close modal when clicking outside the image
    galleryModal.addEventListener('click', function(e) {
        if (e.target === galleryModal) {
            galleryModal.style.display = 'none';
            // Enable scroll on body
            document.body.style.overflow = 'auto';
        }
    });

    // Testimonial slider
    const testimonialItems = document.querySelectorAll('.testimonial-item');
    const testimonialDots = document.querySelectorAll('.dot');
    const prevTestimonial = document.querySelector('.testimonial-prev');
    const nextTestimonial = document.querySelector('.testimonial-next');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        testimonialItems.forEach(item => item.classList.remove('active'));
        testimonialDots.forEach(dot => dot.classList.remove('active'));
        
        testimonialItems[index].classList.add('active');
        testimonialDots[index].classList.add('active');
        currentTestimonial = index;
    }

    testimonialDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            showTestimonial(index);
        });
    });

    prevTestimonial.addEventListener('click', function() {
        currentTestimonial = (currentTestimonial - 1 + testimonialItems.length) % testimonialItems.length;
        showTestimonial(currentTestimonial);
    });

    nextTestimonial.addEventListener('click', function() {
        currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
        showTestimonial(currentTestimonial);
    });

    // Auto slide testimonials
    let testimonialInterval = setInterval(function() {
        currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
        showTestimonial(currentTestimonial);
    }, 5000);

    // Pause auto slide on hover
    const testimonialSlider = document.querySelector('.testimonials-slider');
    testimonialSlider.addEventListener('mouseenter', function() {
        clearInterval(testimonialInterval);
    });

    testimonialSlider.addEventListener('mouseleave', function() {
        testimonialInterval = setInterval(function() {
            currentTestimonial = (currentTestimonial + 1) % testimonialItems.length;
            showTestimonial(currentTestimonial);
        }, 5000);
    });

    // Back to top button
    const backToTopBtn = document.querySelector('.back-to-top');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Form submissions
    const bookingForm = document.getElementById('booking-form');
    const newsletterForm = document.getElementById('newsletter-form');
    const successMessage = document.querySelector('.success-message');
    const errorMessage = document.querySelector('.error-message');
    const closeMessages = document.querySelectorAll('.close-message');

    // Close message modals
    closeMessages.forEach(button => {
        button.addEventListener('click', function() {
            successMessage.classList.remove('show');
            errorMessage.classList.remove('show');
        });
    });

    // Booking form submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            setTimeout(function() {
                // Show success message
                successMessage.classList.add('show');
                bookingForm.reset();
            }, 1000);
        });
    }

    // Newsletter form submission
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulate form submission
            setTimeout(function() {
                // Show success message
                successMessage.classList.add('show');
                newsletterForm.reset();
            }, 1000);
        });
    }

    // Date input - set min date to today
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});