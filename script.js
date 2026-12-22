/* ================================
   THEME TOGGLE
================================ */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const root = document.documentElement;


// Load previously saved theme

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme or default light theme

if (savedTheme === "dark") {

    root.setAttribute("data-theme", "dark");

    themeIcon.textContent = "☀";

} else {

    root.setAttribute("data-theme", "light");

    themeIcon.textContent = "☾";

}


// Toggle theme when button is clicked

themeToggle.addEventListener("click", () => {

    const currentTheme = root.getAttribute("data-theme");

    if (currentTheme === "dark") {

        root.setAttribute("data-theme", "light");

        themeIcon.textContent = "☾";

        localStorage.setItem("portfolio-theme", "light");

    } else {

        root.setAttribute("data-theme", "dark");

        themeIcon.textContent = "☀";

        localStorage.setItem("portfolio-theme", "dark");

    }

});


/* ================================
   MOBILE NAVIGATION
================================ */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close mobile menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


// Close menu after clicking a navigation link

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close menu when Escape is pressed

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


/* ================================
   SCROLL REVEAL ANIMATION
================================ */

const revealElements = document.querySelectorAll(".reveal");


// Check user's motion preference

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// Show everything immediately for reduced motion

if (prefersReducedMotion) {

    revealElements.forEach(element => {

        element.classList.add("visible");

    });

} else {

    // Observe elements when they enter the screen

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


    revealElements.forEach(element => {

        observer.observe(element);

    });

}