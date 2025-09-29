// Main JavaScript file for VP Residency website

// DOM Elements
const header = document.getElementById('header');
const mobileToggle = document.getElementById('mobile-toggle');
const mobileNav = document.getElementById('mobile-nav');
const mobileNavClose = document.getElementById('mobile-nav-close');
const bookNowBtn = document.getElementById('book-now-btn');
const heroBookBtn = document.getElementById('hero-book-btn');
const mobileBookBtn = document.getElementById('mobile-book-btn');
const bookingModal = document.getElementById('booking-modal');
const bookingClose = document.getElementById('booking-close');
const bookingForm = document.getElementById('booking-form');
const backToTop = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const newsletterForm = document.querySelector('.newsletter-form');
const heroPrev = document.getElementById('hero-prev');
const heroNext = document.getElementById('hero-next');

// Room data
const roomsData = [
    {
        id: 1,
        name: "Deluxe Room",
        price: 2500,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        features: ["AC", "Wi-Fi", "TV", "Attached Bathroom"],
        description: "Comfortable and spacious room with modern amenities"
    },
    {
        id: 2,
        name: "Super Deluxe",
        price: 3500,
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        features: ["AC", "Wi-Fi", "TV", "Mini Fridge", "Attached Bathroom"],
        description: "Luxurious room with additional amenities for enhanced comfort"
    },
    {
        id: 3,
        name: "Executive Suite",
        price: 5000,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        features: ["AC", "Wi-Fi", "TV", "Mini Fridge", "Sofa", "Attached Bathroom"],
        description: "Premium suite with separate living area and luxury amenities"
    },
    {
        id: 4,
        name: "Family Room",
        price: 4500,
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        features: ["AC", "Wi-Fi", "TV", "Mini Fridge", "Extra Bed", "Attached Bathroom"],
        description: "Spacious room perfect for families with extra bedding"
    },
    {
        id: 5,
        name: "Premium Suite",
        price: 6000,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        features: ["AC", "Wi-Fi", "TV", "Mini Bar", "Sofa", "Balcony", "Attached Bathroom"],
        description: "Luxury suite with balcony and premium amenities"
    }
];

// Testimonials data
const testimonialsData = [
    {
        id: 1,
        name: "Rajesh Kumar",
        role: "Business Traveler",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        content: "Excellent service and comfortable rooms. The staff went above and beyond to make my stay pleasant. Highly recommended for business travelers."
    },
    {
        id: 2,
        name: "Priya Sharma",
        role: "Family Vacation",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        content: "We had a wonderful family vacation at VP Residency. The rooms were spacious and clean, and the amenities were perfect for our needs."
    },
    {
        id: 3,
        name: "Arun Patel",
        role: "Weekend Getaway",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        content: "Perfect location and amazing hospitality. The swimming pool was well-maintained and the food was delicious. Will definitely visit again!"
    },
    {
        id: 4,
        name: "Meena Iyer",
        role: "Business Conference",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
        content: "Organized a business conference here and everything was flawless. The conference facilities were excellent and the staff was very professional."
    }
];

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeHeader();
    initializeHeroSlider();
    initializeRooms();
    initializeTestimonials();
    initializeForms();
    initializeScrollEffects();
    initializeModals();
    initializeSmoothScrolling();
    initializeRevealAnimations();
});

// Header functionality
function initializeHeader() {
    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top button visibility
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // Mobile navigation
    mobileToggle.addEventListener('click', () => {
        mobileNav.classList.add('active');
        mobileToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    mobileNavClose.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        mobileToggle.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close mobile nav when clicking on a link
    document.querySelectorAll('.mobile-nav .nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            mobileToggle.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
}

// Hero Slider functionality
function initializeHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Show current slide
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= slides.length) next = 0;
        showSlide(next);
    }
    
    function prevSlide() {
        let prev = currentSlide - 1;
        if (prev < 0) prev = slides.length - 1;
        showSlide(prev);
    }

    // Auto-play slideshow
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    // Pause slideshow on hover
    const heroSection = document.querySelector('.hero');
    heroSection.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });

    heroSection.addEventListener('mouseleave', () => {
        startSlideShow();
    });

    // Indicator click events
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            clearInterval(slideInterval);
            startSlideShow();
        });
    });
    
    // Navigation button events
    if (heroNext) {
        heroNext.addEventListener('click', () => {
            nextSlide();
            clearInterval(slideInterval);
            startSlideShow();
        });
    }
    
    if (heroPrev) {
        heroPrev.addEventListener('click', () => {
            prevSlide();
            clearInterval(slideInterval);
            startSlideShow();
        });
    }

    // Initialize slider
    showSlide(0);
    startSlideShow();
}

// Rooms carousel initialization
function initializeRooms() {
    const roomsTrack = document.getElementById('rooms-track');
    const roomsIndicators = document.getElementById('rooms-indicators');
    
    // Generate room cards
    roomsData.forEach((room, index) => {
        const roomCard = createRoomCard(room, index);
        roomsTrack.appendChild(roomCard);
        
        // Create indicator
        const indicator = document.createElement('button');
        indicator.className = `carousel-indicator ${index === 0 ? 'active' : ''}`;
        indicator.setAttribute('data-index', index);
        indicator.addEventListener('click', () => goToRoomSlide(index));
        roomsIndicators.appendChild(indicator);
    });
}

// Create room card element
function createRoomCard(room, index) {
    const card = document.createElement('div');
    card.className = 'room-card reveal';
    card.setAttribute('data-index', index);
    card.style.transitionDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="room-image">
            <img src="${room.image}" alt="${room.name}" loading="lazy">
            <div class="room-badge">Popular</div>
        </div>
        <div class="room-content">
            <h3 class="room-title">${room.name}</h3>
            <div class="room-price">₹${room.price} <span>/ night</span></div>
            <div class="room-features">
                ${room.features.map(feature => `
                    <div class="room-feature">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                        </svg>
                        <span>${feature}</span>
                    </div>
                `).join('')}
            </div>
            <p>${room.description}</p>
            <div class="room-actions">
                <button class="btn btn-primary room-book-btn" data-room="${room.name}">Book Now</button>
                <button class="btn btn-secondary">View Details</button>
            </div>
        </div>
    `;
    
    // Add event listener to book button
    card.querySelector('.room-book-btn').addEventListener('click', () => {
        openBookingModal();
        // Pre-select the room type
        document.getElementById('room-type').value = room.name.toLowerCase().replace(' ', '-');
    });
    
    return card;
}

// Testimonials carousel initialization
function initializeTestimonials() {
    const testimonialsTrack = document.getElementById('testimonials-track');
    
    // Generate testimonial cards
    testimonialsData.forEach((testimonial, index) => {
        const testimonialCard = createTestimonialCard(testimonial, index);
        testimonialsTrack.appendChild(testimonialCard);
    });
}

// Create testimonial card element
function createTestimonialCard(testimonial, index) {
    const card = document.createElement('div');
    card.className = 'testimonial-card reveal';
    card.setAttribute('data-index', index);
    card.style.transitionDelay = `${index * 0.1}s`;
    
    card.innerHTML = `
        <div class="testimonial-content">
            ${testimonial.content}
        </div>
        <div class="testimonial-author">
            <div class="author-avatar">
                <img src="${testimonial.avatar}" alt="${testimonial.name}">
            </div>
            <div class="author-info">
                <h4>${testimonial.name}</h4>
                <p>${testimonial.role}</p>
            </div>
        </div>
    `;
    
    return card;
}

// Form handling
function initializeForms() {
    // Booking form
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleBookingSubmission();
    });

    // Contact form
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleContactSubmission();
    });

    // Newsletter form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleNewsletterSubscription();
        });
    }

    // Set minimum date for check-in to today
    const today = new Date().toISOString().split('T')[0];
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput) {
        checkinInput.min = today;
        
        // Update checkout min date when checkin changes
        checkinInput.addEventListener('change', function() {
            checkoutInput.min = this.value;
        });
    }
}

// Handle booking form submission
function handleBookingSubmission() {
    const formData = new FormData(bookingForm);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.phone || !data.checkin || !data.checkout || !data['room-type']) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Thank you for your booking request! We will contact you shortly to confirm your reservation.', 'success');
    closeBookingModal();
    bookingForm.reset();
}

// Handle contact form submission
function handleContactSubmission() {
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.subject || !data.message) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Thank you for your message! We will get back to you soon.', 'success');
    contactForm.reset();
}

// Handle newsletter subscription
function handleNewsletterSubscription() {
    const email = document.querySelector('.newsletter-form input[type="email"]').value;
    
    if (!email) {
        showNotification('Please enter your email address', 'error');
        return;
    }
    
    // Simulate subscription
    showNotification('Thank you for subscribing to our newsletter!', 'success');
    document.querySelector('.newsletter-form input[type="email"]').value = '';
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'error' ? '#e74c3c' : type === 'success' ? '#27ae60' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 3000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
    
    // Close button event
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
}

// Scroll effects
function initializeScrollEffects() {
    // Back to top functionality
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Reveal animations with Intersection Observer
function initializeRevealAnimations() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(r => observer.observe(r));
}

// Modal functionality
function initializeModals() {
    // Booking modal
    const openBookingModal = () => {
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeBookingModal = () => {
        bookingModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    bookNowBtn.addEventListener('click', openBookingModal);
    heroBookBtn.addEventListener('click', openBookingModal);
    mobileBookBtn.addEventListener('click', openBookingModal);
    bookingClose.addEventListener('click', closeBookingModal);

    // Close modal when clicking outside
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            closeBookingModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && bookingModal.classList.contains('active')) {
            closeBookingModal();
        }
    });

    // Room book buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('room-book-btn')) {
            openBookingModal();
        }
    });
}

// Smooth scrolling for anchor links
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Utility function for room carousel navigation
function goToRoomSlide(index) {
    const roomsTrack = document.getElementById('rooms-track');
    const roomCards = document.querySelectorAll('.room-card');
    const roomWidth = roomCards[0].offsetWidth + 32; // card width + gap
    roomsTrack.style.transform = `translateX(-${index * roomWidth}px)`;
    
    // Update indicators
    document.querySelectorAll('.carousel-indicator').forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });
}

// Initialize room carousel controls
document.addEventListener('DOMContentLoaded', function() {
    const roomsPrev = document.getElementById('rooms-prev');
    const roomsNext = document.getElementById('rooms-next');
    let currentRoomIndex = 0;
    const totalRooms = roomsData.length;

    if (roomsPrev && roomsNext) {
        roomsPrev.addEventListener('click', () => {
            currentRoomIndex = (currentRoomIndex - 1 + totalRooms) % totalRooms;
            goToRoomSlide(currentRoomIndex);
        });

        roomsNext.addEventListener('click', () => {
            currentRoomIndex = (currentRoomIndex + 1) % totalRooms;
            goToRoomSlide(currentRoomIndex);
        });
    }

    // Initialize testimonials carousel
    const testimonialsPrev = document.getElementById('testimonials-prev');
    const testimonialsNext = document.getElementById('testimonials-next');
    let currentTestimonialIndex = 0;
    const totalTestimonials = testimonialsData.length;

    if (testimonialsPrev && testimonialsNext) {
        testimonialsPrev.addEventListener('click', () => {
            currentTestimonialIndex = (currentTestimonialIndex - 1 + totalTestimonials) % totalTestimonials;
            goToTestimonialSlide(currentTestimonialIndex);
        });

        testimonialsNext.addEventListener('click', () => {
            currentTestimonialIndex = (currentTestimonialIndex + 1) % totalTestimonials;
            goToTestimonialSlide(currentTestimonialIndex);
        });
    }
});

function goToTestimonialSlide(index) {
    const testimonialsTrack = document.getElementById('testimonials-track');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialWidth = testimonialCards[0].offsetWidth + 32; // card width + gap
    testimonialsTrack.style.transform = `translateX(-${index * testimonialWidth}px)`;
}

// Add CSS for notifications
const notificationStyles = `
@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOutRight {
    from {
        transform: translateX(0);
        opacity: 1;
    }
    to {
        transform: translateX(100%);
        opacity: 0;
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);