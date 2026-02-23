// =========================================
// 1. MOBILE MENU TOGGLE
// =========================================
const hamburger = document.querySelector(".hamburger");
const leftPanel = document.querySelector(".left-panel");
const navLinks = document.querySelectorAll(".nav-link");

if (hamburger && leftPanel) {
    const toggleMenu = (forceClose = false) => {
        hamburger.classList[forceClose ? 'remove' : 'toggle']("active");
        leftPanel.classList[forceClose ? 'remove' : 'toggle']("active");
    };

    hamburger.addEventListener("click", () => toggleMenu());
    navLinks.forEach(link => link.addEventListener("click", () => toggleMenu(true)));
}

// =========================================
// 2. SCROLL ANIMATIONS (Reveal & Spy)
// =========================================
document.body.classList.add('js-enabled');

// Intersection Observer for Scroll Reveal
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Intersection Observer for Scroll Spy (Active Link Highlighting)
const spyOptions = { threshold: 0.3, rootMargin: "-10% 0px -50% 0px" };
const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        }
    });
}, spyOptions);

document.querySelectorAll("section").forEach(section => spyObserver.observe(section));

