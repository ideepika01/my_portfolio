// =========================================
// 1. CUSTOM CURSOR
// =========================================
// Select the cursor elements from HTML
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

// Listen for when the mouse moves
window.addEventListener('mousemove', function (event) {
    // Get the mouse position (X = left/right, Y = up/down)
    const posX = event.clientX;
    const posY = event.clientY;

    // Move the small dot instantly to the mouse position
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Move the outline with a smooth animation (0.5s duration)
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// =========================================
// 2. MOBILE MENU TOGGLE
// =========================================
// Select the hamburger button and the menu list
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

// When hamburger is clicked, toggle the 'active' class
// 'active' class usually shows/hides the menu in CSS
hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Select all links in the menu
const navLinks = document.querySelectorAll(".nav-link");

// For each link, add a click event
// When a link is clicked, close the menu (remove 'active')
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// =========================================
// 3. HEADER SCROLL EFFECT
// =========================================
const header = document.querySelector(".header");

// Listen for the page scroll event
window.addEventListener("scroll", () => {
    // If we have scrolled down more than 50 pixels...
    if (window.scrollY > 50) {
        // ...add a shadow and background color
        header.style.boxShadow = "0 10px 30px -10px rgba(2, 12, 27, 0.7)";
        header.style.background = "rgba(10, 25, 47, 0.85)";
    } else {
        // ...otherwise, make it transparent again
        header.style.boxShadow = "none";
        header.style.background = "transparent";
    }
});

// =========================================
// 4. SCROLL REVEAL ANIMATION
// =========================================
// This "Observer" checks if elements are visible on the screen
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        // If the element is visible (intersecting with the screen)...
        if (entry.isIntersecting) {
            // ...add the 'show' class to trigger the CSS animation
            entry.target.classList.add('show');
        }
        // Note: We are NOT removing the class, so it stays visible once shown
    });
});

// --- SCROLL SPY (Active Link Highlighting) ---
const scrollSpySections = document.querySelectorAll("section");
const scrollSpyNavLinks = document.querySelectorAll(".nav-link");

const scrollSpyOptions = {
    threshold: 0.3, // Trigger when 30% of section is visible
    rootMargin: "-10% 0px -50% 0px" // Adjust viewport to trigger earlier/later
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Remove active class from all links
            scrollSpyNavLinks.forEach(link => {
                link.classList.remove("active");
                // Reset width of line
                link.style.color = "var(--text-muted)";
            });

            // Add active class to corresponding link
            const id = entry.target.getAttribute("id");
            const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
            if (activeLink) {
                activeLink.classList.add("active");
                activeLink.style.color = "var(--text-primary)";
            }
        }
    });
}, scrollSpyOptions);

scrollSpySections.forEach(section => {
    sectionObserver.observe(section);
});

