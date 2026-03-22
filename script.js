document.addEventListener('DOMContentLoaded', () => {
    // ---- Carousel Logic ----
    const track = document.getElementById('carouselTrack');
    const slides = Array.from(track.children);
    const dots = Array.from(document.getElementById('carouselIndicators').children);
    
    let currentIndex = 0;
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    
    // Update active states
    const updateCarousel = (index) => {
        // Ensure index is within bounds
        if (index < 0) index = 0;
        if (index >= slides.length) index = slides.length - 1;
        
        currentIndex = index;
        
        // Move track
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
        
        // Add active class to corresponding slide for animation
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentIndex);
        });
    };
    
    // Initialize first slide as active
    slides[0].classList.add('active');
    
    // Dot clicks
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => updateCarousel(index));
    });
    
    // Touch Events
    track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        // Disable transition during drag for smoothness
        track.style.transition = 'none';
    });
    
    track.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
        const diffX = currentX - startX;
        
        // Add resistance at edges
        let scrollPos = -(currentIndex * 100) + (diffX / track.offsetWidth * 100);
        
        if (currentIndex === 0 && diffX > 0) {
            scrollPos = (diffX / track.offsetWidth * 20); // Resistance left
        } else if (currentIndex === slides.length - 1 && diffX < 0) {
            scrollPos = -(currentIndex * 100) + (diffX / track.offsetWidth * 20); // Resistance right
        }
        
        track.style.transform = `translateX(${scrollPos}%)`;
    });
    
    track.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;
        
        // Re-enable transition
        track.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        
        const endX = e.changedTouches[0].clientX;
        const diffX = endX - startX;
        
        // Threshold for swipe
        if (Math.abs(diffX) > 50) {
            if (diffX > 0 && currentIndex > 0) {
                // Swipe right (prev)
                updateCarousel(currentIndex - 1);
            } else if (diffX < 0 && currentIndex < slides.length - 1) {
                // Swipe left (next)
                updateCarousel(currentIndex + 1);
            } else {
                // Return to original
                updateCarousel(currentIndex);
            }
        } else {
            // Not enough diff, snap back
            updateCarousel(currentIndex);
        }
    });

    // Mouse Events for testing on desktop
    track.addEventListener('mousedown', (e) => {
        startX = e.clientX;
        isDragging = true;
        track.style.transition = 'none';
        e.preventDefault(); // Prevent text selection
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        currentX = e.clientX;
        const diffX = currentX - startX;
        
        let scrollPos = -(currentIndex * 100) + (diffX / track.offsetWidth * 100);
        
        if (currentIndex === 0 && diffX > 0) {
            scrollPos = (diffX / track.offsetWidth * 20);
        } else if (currentIndex === slides.length - 1 && diffX < 0) {
            scrollPos = -(currentIndex * 100) + (diffX / track.offsetWidth * 20);
        }
        
        track.style.transform = `translateX(${scrollPos}%)`;
    });

    window.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        
        track.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
        
        const endX = e.clientX;
        const diffX = endX - startX;
        
        if (Math.abs(diffX) > 50) {
            if (diffX > 0 && currentIndex > 0) {
                updateCarousel(currentIndex - 1);
            } else if (diffX < 0 && currentIndex < slides.length - 1) {
                updateCarousel(currentIndex + 1);
            } else {
                updateCarousel(currentIndex);
            }
        } else {
            updateCarousel(currentIndex);
        }
    });

    // ---- Language Selector (Mock) ----
    const langSelect = document.getElementById('language');
    langSelect.addEventListener('change', (e) => {
        const langCode = e.target.value;
        const langNames = {
            'en': 'English',
            'hi': 'Hindi',
            'ta': 'Tamil',
            'ur': 'Urdu',
            'te': 'Telugu'
        };
        console.log(`Language switched to: ${langNames[langCode]}`);
        
        // In a real app, we would update the text content based on a dictionary
        // Example feedback for demo:
        const langDropdown = document.querySelector('.lang-selector');
        langDropdown.style.backgroundColor = 'rgba(230, 238, 219, 0.9)';
        setTimeout(() => {
            langDropdown.style.backgroundColor = 'rgba(255, 255, 255, 0.7)';
        }, 300);
    });

    // ---- Buttons Actions ----
    document.getElementById('btn-skip').addEventListener('click', () => {
        console.log('Skipping onboarding...');
        document.querySelector('.app-container').style.opacity = '0';
        setTimeout(() => {
            window.location.href = 'home.html';
        }, 500);
    });

    document.querySelector('.btn-primary').addEventListener('click', () => {
        console.log('Get Started clicked!');
        document.querySelector('.app-container').style.transform = 'scale(0.95)';
        document.querySelector('.app-container').style.opacity = '0';
        setTimeout(() => {
            window.location.href = 'home.html';
        }, 300);
    });
});
