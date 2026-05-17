// js/script.js
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
});
// Fungsi untuk memuat komponen eksternal
async function includeHTML() {
    const elements = document.querySelectorAll('[data-include]');
    
    for (let el of elements) {
        const file = el.getAttribute('data-include');
        try {
            const response = await fetch(file);
            if (response.ok) {
                el.innerHTML = await response.text();
                el.removeAttribute('data-include');
                // Inisialisasi ulang event listener setelah navbar dimuat
                initMobileMenu();
            }
        } catch (err) {
            console.error("Error loading component:", file, err);
        }
    }
}

// Fungsi untuk Toggle Mobile Menu
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    // Pastikan element ada sebelum menambah listener
    if (menuBtn && mobileMenu) {
        // Hapus listener lama jika ada (biar gak double)
        menuBtn.replaceWith(menuBtn.cloneNode(true));
        const newMenuBtn = document.getElementById('mobile-menu-btn');
        
        newMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            // Animasi sederhana
            mobileMenu.classList.add('animate-in', 'fade-in', 'slide-in-from-top-4');
        });
    }
}

// Jalankan fungsi saat dokumen siap
document.addEventListener('DOMContentLoaded', includeHTML);

/**
 * Typewriter Effect Logic
 * Handles dynamic text changes without shifting the layout.
 */

const typewriterElement = document.getElementById('typewriter');
const phrases = [
    "Masterpieces",
    "Web Solutions",
    "Cinematic Visuals",
    "Graphic Designs"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 150;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    // Determine typing or deleting state
    if (isDeleting) {
        typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 80; // Faster deletion for better UX
    } else {
        typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 150; // Natural typing speed
    }

    // Logic for pausing and switching phrases
    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2500; // Long pause at the end of a phrase
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Small pause before starting a new phrase
    }

    setTimeout(typeEffect, typeSpeed);
}

// Ensure the script runs after the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Slight delay before starting for a smoother entrance
    setTimeout(typeEffect, 1000);
});

const scrollContainer = document.getElementById('scrollContainer');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    const scrollAmount = 500;
    nextBtn.addEventListener('click', () => {
        scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
    prevBtn.addEventListener('click', () => {
        scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    // Drag-to-scroll functionality
    let isDown = false;
    let startX, scrollLeft;

    scrollContainer.addEventListener('mousedown', (e) => {
        isDown = true;
        scrollContainer.classList.replace('cursor-grab', 'cursor-grabbing');
        startX = e.pageX - scrollContainer.offsetLeft;
        scrollLeft = scrollContainer.scrollLeft;
    });
    scrollContainer.addEventListener('mouseleave', () => { isDown = false; });
    scrollContainer.addEventListener('mouseup', () => { 
        isDown = false; 
        scrollContainer.classList.replace('cursor-grabbing', 'cursor-grab');
    });
    scrollContainer.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - scrollContainer.offsetLeft;
        const walk = (x - startX) * 2; 
        scrollContainer.scrollLeft = scrollLeft - walk;
    });