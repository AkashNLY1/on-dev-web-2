// Simple slider functionality for rooms and testimonials

document.addEventListener('DOMContentLoaded', function() {
    initializeRoomSlider();
    initializeTestimonialSlider();
});

function initializeRoomSlider() {
    const roomsTrack = document.getElementById('rooms-track');
    const roomsPrev = document.getElementById('rooms-prev');
    const roomsNext = document.getElementById('rooms-next');
    const roomIndicators = document.getElementById('rooms-indicators');
    
    if (!roomsTrack || !roomsPrev || !roomsNext) return;
    
    const roomCards = document.querySelectorAll('.room-card');
    if (roomCards.length === 0) return;
    
    let currentRoomIndex = 0;
    const roomWidth = roomCards[0].offsetWidth + 32; // card width + gap
    
    function updateRoomSlider() {
        roomsTrack.style.transform = `translateX(-${currentRoomIndex * roomWidth}px)`;
        
        // Update indicators
        if (roomIndicators) {
            const indicators = roomIndicators.querySelectorAll('.carousel-indicator');
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentRoomIndex);
            });
        }
    }
    
    roomsPrev.addEventListener('click', () => {
        currentRoomIndex = (currentRoomIndex - 1 + roomCards.length) % roomCards.length;
        updateRoomSlider();
    });
    
    roomsNext.addEventListener('click', () => {
        currentRoomIndex = (currentRoomIndex + 1) % roomCards.length;
        updateRoomSlider();
    });
    
    // Auto-advance rooms
    setInterval(() => {
        currentRoomIndex = (currentRoomIndex + 1) % roomCards.length;
        updateRoomSlider();
    }, 5000);
}

function initializeTestimonialSlider() {
    const testimonialsTrack = document.getElementById('testimonials-track');
    const testimonialsPrev = document.getElementById('testimonials-prev');
    const testimonialsNext = document.getElementById('testimonials-next');
    
    if (!testimonialsTrack || !testimonialsPrev || !testimonialsNext) return;
    
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    if (testimonialCards.length === 0) return;
    
    let currentTestimonialIndex = 0;
    const testimonialWidth = testimonialCards[0].offsetWidth + 32; // card width + gap
    
    function updateTestimonialSlider() {
        testimonialsTrack.style.transform = `translateX(-${currentTestimonialIndex * testimonialWidth}px)`;
    }
    
    testimonialsPrev.addEventListener('click', () => {
        currentTestimonialIndex = (currentTestimonialIndex - 1 + testimonialCards.length) % testimonialCards.length;
        updateTestimonialSlider();
    });
    
    testimonialsNext.addEventListener('click', () => {
        currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonialCards.length;
        updateTestimonialSlider();
    });
    
    // Auto-advance testimonials
    setInterval(() => {
        currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonialCards.length;
        updateTestimonialSlider();
    }, 6000);
}