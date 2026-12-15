
// =========================================
// MERO FILE - JAVASCRIPT
// =========================================


// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    // Open and close menu
    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("show");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu after clicking a link
    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // Close menu when clicking outside
    document.addEventListener("click", event => {

        if (
            !navMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navMenu.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });


    // Close mobile menu on desktop resize
    window.addEventListener("resize", () => {

        if (window.innerWidth > 700) {

            navMenu.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


// ACTIVE NAVIGATION WHILE SCROLLING

const sections = document.querySelectorAll("main section[id]");
const allNavLinks = document.querySelectorAll(".nav-link");

function updateActiveNavigation() {

    let currentSection = "home";

    sections.forEach(section => {

        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.id;
        }

    });

    allNavLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

updateActiveNavigation();
