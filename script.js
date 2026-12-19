/* =====================================
   1. MOBILE NAVIGATION MENU
====================================== */

// Select navigation elements

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Open and close mobile navigation

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


/* =====================================
   2. CLOSE MOBILE MENU AFTER CLICKING
====================================== */

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =====================================
   3. BACK-TO-TOP BUTTON
====================================== */

const backToTop = document.getElementById("back-to-top");

// Display button after scrolling

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

});

// Scroll back to top when clicked

backToTop.addEventListener("click", function () {

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
    });

});


/* =====================================
   4. ACTIVE NAVIGATION LINK
====================================== */

// Map each section to its navigation item

const sectionGroups = {

    home: "home",
    about: "about",
    skills: "skills",
    projects: "projects",
    career: "career",

    "selected-career": "career",

    future: "career",
    competency: "skills",
    development: "career",
    journey: "journey",
    reflection: "journey",
    references: "journey",
    contact: "contact"

};

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {

    let currentSection = "home";

    sections.forEach(function (section) {

        if (section.getBoundingClientRect().top <= 150) {

            currentSection = section.id;

        }

    });

    // Make Contact active when the user reaches the bottom

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {

        currentSection = "contact";

    }

    const activeGroup = sectionGroups[currentSection];

    navigationItems.forEach(function (link) {

        const isActive =
            link.getAttribute("href") === "#" + activeGroup;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "location");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);

window.addEventListener("resize", updateActiveNavigation);

updateActiveNavigation();


/* =====================================
   5. AUTOMATIC IMAGE PLACEHOLDER

   If an image is missing, display a
   placeholder instead of a broken image.
====================================== */

const evidenceImages = document.querySelectorAll(
    ".image-frame img, .certificate-frame img"
);

evidenceImages.forEach(function (img) {

    function showPlaceholder() {

        const frame = img.closest(
            ".image-frame, .certificate-frame"
        );

        // Avoid creating multiple placeholders

        if (frame.querySelector(".image-fallback")) {

            return;

        }

        // Hide the broken image and its link

        const imageLink = img.closest("a");

        if (imageLink) {

            imageLink.hidden = true;

        } else {

            img.hidden = true;

        }

        // Create placeholder text

        const placeholder = document.createElement("span");

        placeholder.className = "image-fallback";

        placeholder.textContent = img.alt + " — Image not added yet";

        frame.appendChild(placeholder);

    }

    // Detect missing image

    img.addEventListener("error", showPlaceholder);

    // Handle images that failed before JavaScript loaded

    if (img.complete && img.naturalWidth === 0) {

        showPlaceholder();

    }

});