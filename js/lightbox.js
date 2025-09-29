// Lightbox functionality for VP Residency website

class GalleryLightbox {
    constructor() {
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImg = document.getElementById('lightbox-img');
        this.lightboxCaption = document.getElementById('lightbox-caption');
        this.lightboxClose = document.getElementById('lightbox-close');
        this.lightboxPrev = document.getElementById('lightbox-prev');
        this.lightboxNext = document.getElementById('lightbox-next');
        this.galleryItems = document.querySelectorAll('.gallery-item');
        
        this.currentIndex = 0;
        this.images = [];
        this.isTransitioning = false;
        
        this.init();
    }
    
    init() {
        this.collectImages();
        this.setupEventListeners();
        this.setupKeyboardNavigation();
        this.setupSwipeSupport();
    }
    
    collectImages() {
        this.images = Array.from(this.galleryItems).map(item => {
            const img = item.querySelector('img');
            return {
                src: img.src.replace(/\/w=\d+/, '/w=1200').replace(/&q=\d+/, '&q=85'),
                alt: img.alt || 'VP Residency',
                index: parseInt(item.getAttribute('data-index'))
            };
        });
    }
    
    setupEventListeners() {
        // Gallery item clicks
        this.galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                this.openLightbox(index);
            });
            
            // Enter key support for accessibility
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.openLightbox(index);
                }
            });
        });
        
        // Lightbox controls
        this.lightboxClose.addEventListener('click', () => {
            this.closeLightbox();
        });
        
        this.lightboxPrev.addEventListener('click', () => {
            this.previousImage();
        });
        
        this.lightboxNext.addEventListener('click', () => {
            this.nextImage();
        });
        
        // Close lightbox when clicking on backdrop
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightbox();
            }
        });
    }
    
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (!this.lightbox.classList.contains('active')) return;
            
            switch(e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowLeft':
                    this.previousImage();
                    break;
                case 'ArrowRight':
                    this.nextImage();
                    break;
            }
        });
    }
    
    setupSwipeSupport() {
        let startX = 0;
        let endX = 0;
        const minSwipeDistance = 50;
        
        this.lightbox.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });
        
        this.lightbox.addEventListener('touchmove', (e) => {
            endX = e.touches[0].clientX;
        }, { passive: true });
        
        this.lightbox.addEventListener('touchend', () => {
            const diff = startX - endX;
            
            if (Math.abs(diff) > minSwipeDistance) {
                if (diff > 0) {
                    this.nextImage();
                } else {
                    this.previousImage();
                }
            }
        });
    }
    
    openLightbox(index) {
        if (this.isTransitioning) return;
        
        this.currentIndex = index;
        this.showImage();
        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Add loading state
        this.lightboxImg.classList.add('loading');
        
        // Preload adjacent images
        this.preloadAdjacentImages();
    }
    
    closeLightbox() {
        this.lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Reset transition
        this.lightboxImg.style.transform = 'scale(1)';
        this.lightboxImg.style.opacity = '1';
    }
    
    showImage() {
        if (this.isTransitioning) return;
        
        this.isTransitioning = true;
        
        const image = this.images[this.currentIndex];
        
        // Reset image styles
        this.lightboxImg.style.transform = 'scale(0.8)';
        this.lightboxImg.style.opacity = '0';
        
        // Set image source
        this.lightboxImg.src = image.src;
        this.lightboxImg.alt = image.alt;
        this.lightboxCaption.textContent = image.alt;
        
        // Load image
        this.lightboxImg.onload = () => {
            this.lightboxImg.classList.remove('loading');
            
            // Animate in
            setTimeout(() => {
                this.lightboxImg.style.transition = 'all 0.4s var(--easing)';
                this.lightboxImg.style.transform = 'scale(1)';
                this.lightboxImg.style.opacity = '1';
                
                setTimeout(() => {
                    this.isTransitioning = false;
                }, 400);
            }, 50);
        };
        
        this.lightboxImg.onerror = () => {
            this.lightboxImg.classList.remove('loading');
            this.lightboxCaption.textContent = 'Failed to load image';
            this.isTransitioning = false;
        };
        
        // Update button states
        this.updateButtonStates();
    }
    
    nextImage() {
        if (this.isTransitioning) return;
        
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.showImage();
        this.preloadAdjacentImages();
    }
    
    previousImage() {
        if (this.isTransitioning) return;
        
        this.currentIndex = this.currentIndex === 0 ? this.images.length - 1 : this.currentIndex - 1;
        this.showImage();
        this.preloadAdjacentImages();
    }
    
    updateButtonStates() {
        // These are always enabled for continuous loop
        this.lightboxPrev.style.opacity = '1';
        this.lightboxNext.style.opacity = '1';
    }
    
    preloadAdjacentImages() {
        const preloadIndices = [
            (this.currentIndex - 1 + this.images.length) % this.images.length,
            (this.currentIndex + 1) % this.images.length
        ];
        
        preloadIndices.forEach(index => {
            const img = new Image();
            img.src = this.images[index].src;
        });
    }
    
    destroy() {
        // Remove event listeners
        this.galleryItems.forEach(item => {
            item.replaceWith(item.cloneNode(true));
        });
        
        this.lightboxClose.replaceWith(this.lightboxClose.cloneNode(true));
        this.lightboxPrev.replaceWith(this.lightboxPrev.cloneNode(true));
        this.lightboxNext.replaceWith(this.lightboxNext.cloneNode(true));
    }
}

// Initialize lightbox when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.galleryLightbox = new GalleryLightbox();
});