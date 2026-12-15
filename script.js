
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

//login and registeration


// MERO FILE - Frontend Authentication UI

// Show / hide password
document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.target);

        if (!input) return;

        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        button.textContent = isPassword ? 'Hide' : 'Show';
    });
});

// Login form demonstration
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', event => {
        event.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const message = document.getElementById('loginMessage');

        if (!email || !password) {
            showMessage(message, 'Please complete all fields.', 'error');
            return;
        }

        showMessage(
            message,
            'Frontend demo only. Backend login will be connected later.',
            'success'
        );
    });
}

// Registration form demonstration
const registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', event => {
        event.preventDefault();

        const name = document.getElementById('fullName').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const terms = document.getElementById('agreeTerms').checked;
        const message = document.getElementById('registerMessage');

        if (!name || !email || !password || !confirmPassword) {
            showMessage(message, 'Please complete all fields.', 'error');
            return;
        }

        if (password.length < 8) {
            showMessage(message, 'Password must be at least 8 characters.', 'error');
            return;
        }

        if (password !== confirmPassword) {
            showMessage(message, 'Passwords do not match.', 'error');
            return;
        }

        if (!terms) {
            showMessage(message, 'Please accept the Terms and Privacy Policy.', 'error');
            return;
        }

        showMessage(
            message,
            'Registration UI successful! Backend will be connected later.',
            'success'
        );
    });
}

function showMessage(element, message, type) {
    element.textContent = message;
    element.className = 'form-message ' + type;
}

