
// Mobile navigation and footer year

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const yearElement = document.getElementById("year");

    // Automatically update the copyright year
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Stop if navigation elements are not available
    if (!menuToggle || !navLinks) {
        return;
    }

    // Close the mobile navigation
    const closeMenu = () => {
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    };

    // Open the mobile navigation
    const openMenu = () => {
        navLinks.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
    };

    // Toggle navigation when the hamburger is clicked
    menuToggle.addEventListener("click", () => {
        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu after clicking a navigation link
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside navigation
    document.addEventListener("click", (event) => {
        const clickedInsideNavigation =
            navLinks.contains(event.target);

        const clickedToggle =
            menuToggle.contains(event.target);

        if (!clickedInsideNavigation && !clickedToggle) {
            closeMenu();
        }
    });

    // Close menu using the Escape key
    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            menuToggle.getAttribute("aria-expanded") === "true"
        ) {
            closeMenu();
            menuToggle.focus();
        }
    });

    // Close mobile menu when returning to desktop width
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
});
