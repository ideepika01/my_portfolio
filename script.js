// 1. MOBILE MENU TOGGLE
const hamburger = document.querySelector(".hamburger");
const leftPanel = document.querySelector(".left-panel");
const navLinks = document.querySelectorAll(".nav-link");

if (hamburger !== null && leftPanel !== null) {
    // Open or close the mobile menu
    function toggleMenu() {
        hamburger.classList.toggle("active");
        leftPanel.classList.toggle("active");
    }

    hamburger.addEventListener("click", toggleMenu);

    // Forcefully close the menu when a link is clicked
    function closeMenu() {
        hamburger.classList.remove("active");
        leftPanel.classList.remove("active");
    }

    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", closeMenu);
    }
}

// 2. SCROLL ANIMATIONS (Reveal animations)
document.body.classList.add('js-enabled');

// Watch elements to animate them as they appear on screen
const revealObserver = new IntersectionObserver(function(entries) {
    for (let i = 0; i < entries.length; i++) {
        let entry = entries[i];
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    }
}, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });

const elementsToReveal = document.querySelectorAll('.reveal');
for (let i = 0; i < elementsToReveal.length; i++) {
    revealObserver.observe(elementsToReveal[i]);
}

// 3. SCROLL SPY (Highlight link based on scroll)
// Highlight navigation links corresponding to the current visible section
const spyObserver = new IntersectionObserver(function(entries) {
    for (let i = 0; i < entries.length; i++) {
        let entry = entries[i];
        
        if (entry.isIntersecting) {
            const currentSectionId = entry.target.getAttribute("id");
            
            for (let j = 0; j < navLinks.length; j++) {
                const link = navLinks[j];
                const linkTargetUrl = link.getAttribute("href");
                
                if (linkTargetUrl === "#" + currentSectionId) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            }
        }
    }
}, { threshold: 0.3, rootMargin: "-10% 0px -50% 0px" });

const sections = document.querySelectorAll("section");
for (let i = 0; i < sections.length; i++) {
    spyObserver.observe(sections[i]);
}

// 4. CAROUSEL ANIMATION
const slides = document.querySelectorAll('.carousel-slide');

if (slides.length > 0) {
    let currentSlide = 0;
    
    // Switch to the next project slide in the carousel loop
    function showNextSlide() {
        slides[currentSlide].classList.remove('active');
        
        currentSlide = currentSlide + 1;
        
        // Loop back to the first slide at the end
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }
        
        slides[currentSlide].classList.add('active');
    }

    // Auto-advance slides every 5 seconds
    setInterval(showNextSlide, 5000);
}
