// Updated script.js: Enhanced for better sliding experience. Adjusted scrollAmount dynamically based on card width. Added snap support. No changes to touch/mouse drag as they already enable smooth sliding.

const container = document.getElementById('scrollContainer');
const cards = document.querySelectorAll('.card');
const scrollAmount = cards[0] ? cards[0].offsetWidth + 32 : 200; // Dynamic scroll based on card width + gap

let startX = 0;
let currentX = 0;
let isDragging = false;

function scrollLeft() {
    container.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
    });
}

function scrollRight() {
    container.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
    });
}

// Touch support for mobile swipe
container.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
    container.style.scrollSnapType = 'x none'; // Disable snap during drag
});

container.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
    currentX = e.touches[0].clientX;
    const diffX = startX - currentX;
    container.scrollLeft += diffX * 2; // Sensitivity multiplier
    startX = currentX;
}, { passive: false });

container.addEventListener('touchend', () => {
    isDragging = false;
    container.style.scrollSnapType = 'x mandatory'; // Re-enable snap
});

// Mouse drag support for desktop
let isMouseDragging = false;
let startMouseX = 0;

container.addEventListener('mousedown', (e) => {
    startMouseX = e.clientX;
    isMouseDragging = true;
    container.style.cursor = 'grabbing';
    container.style.scrollSnapType = 'x none';
});

container.addEventListener('mousemove', (e) => {
    if (!isMouseDragging) return;
    const diffX = startMouseX - e.clientX;
    container.scrollLeft += diffX * 2;
    startMouseX = e.clientX;
});

container.addEventListener('mouseup', () => {
    isMouseDragging = false;
    container.style.cursor = 'grab';
    container.style.scrollSnapType = 'x mandatory';
});

container.addEventListener('mouseleave', () => {
    isMouseDragging = false;
    container.style.cursor = 'default';
    container.style.scrollSnapType = 'x mandatory';
});

// Keyboard support for accessibility
container.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') scrollLeft();
    if (e.key === 'ArrowRight') scrollRight();
});