const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Expandable sections functionality
function toggleExpand(header) {
    const item = header.parentElement;
    const isExpanded = item.classList.contains('expanded');
    
    // Close all other expanded items
    document.querySelectorAll('.expandable-item.expanded').forEach(expandedItem => {
        if (expandedItem !== item) {
            expandedItem.classList.remove('expanded');
        }
    });
    
    // Toggle current item
    if (isExpanded) {
        item.classList.remove('expanded');
    } else {
        item.classList.add('expanded');
    }
}




// --- why chose us LOGIC ---
const track = document.querySelector('.slider-track');
const slides = Array.from(track.children);
const nextButton = document.getElementById('slider-next-main');
const prevButton = document.getElementById('slider-prev-main');
const indicators = document.querySelectorAll('.indicator');

// Check if elements exist before proceeding
if (!track || !nextButton || !prevButton || indicators.length === 0) {
    console.error('Slider elements not found!');
} else {

    const slideWidth = slides[0].getBoundingClientRect().width;
    let currentIndex = 0;

    const moveToSlide = (targetIndex) => {
        // Determine the maximum possible index. Since 2 slides are shown, it's length - 2.
        // On smaller screens, it becomes length - 1, but we'll adapt.
        const maxIndex = window.innerWidth <= 768 ? slides.length - 1 : slides.length - 2;

        // Check bounds and loop
        if (targetIndex < 0) {
            targetIndex = maxIndex;
        } else if (targetIndex > maxIndex) {
            targetIndex = 0;
        }

        track.style.transform = 'translateX(-' + (slideWidth * targetIndex) + 'px)';
        
        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.remove('active');
            if (index === targetIndex) {
                indicator.classList.add('active');
            }
        });
        
        currentIndex = targetIndex;
    };
    
    // Initial setup
    moveToSlide(0);

    // When I click left, move slides to the left
    prevButton.addEventListener('click', e => {
        moveToSlide(currentIndex - 1);
    });
    
    // When I click right, move slides to the right
    nextButton.addEventListener('click', e => {
        moveToSlide(currentIndex + 1);
    });

    // NOTE: The testimonial section is static in this example as per the single image.
    // It could be converted into a dynamic slider using the same logic as above.
}

