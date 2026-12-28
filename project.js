
/* =========================================
   NICOLAS EHOUMAN — PROFESSIONAL PORTFOLIO
   SHARED CASE STUDY JAVASCRIPT
   Version 1.0
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeCaseNavigation();
    initializeCaseMobileMenu();
    initializeCaseBackToTop();
    initializeImageLightbox();

});


/* =========================================
   1. CASE STUDY SECTION NAVIGATION
========================================= */

function initializeCaseNavigation() {

    const links = document.querySelectorAll(
        ".case-nav a[href^='#']"
    );

    const sections = [...links]
        .map(link => document.getElementById(
            link.getAttribute("href").slice(1)
        ))
        .filter(Boolean);

    if (!sections.length) return;

    function updateNavigation() {

        let currentSection = sections[0].id;

        const header = document.querySelector(".header");

        const offset = (header?.offsetHeight || 85) + 40;

        sections.forEach(section => {

            if (
                section.getBoundingClientRect().top <= offset
            ) {
                currentSection = section.id;
            }

        });

        if (
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5
        ) {
            currentSection =
                sections[sections.length - 1].id;
        }

        links.forEach(link => {

            const active =
                link.getAttribute("href") ===
                `#${currentSection}`;

            link.classList.toggle("active", active);

            if (active) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateNavigation,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateNavigation
    );

    updateNavigation();

}


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

function initializeCaseMobileMenu() {

    const navbar = document.querySelector(".navbar");

    const navLinks = document.querySelector(".nav-links");

    if (!navbar || !navLinks) return;

    navLinks.id = "case-main-navigation";

    const button = document.createElement("button");

    button.type = "button";

    button.className = "mobile-menu-button";

    button.textContent = "☰";

    button.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    button.setAttribute(
        "aria-expanded",
        "false"
    );

    button.setAttribute(
        "aria-controls",
        navLinks.id
    );

    navbar.insertBefore(button, navLinks);

    function closeMenu() {

        navLinks.classList.remove("open");

        button.textContent = "☰";

        button.setAttribute(
            "aria-expanded",
            "false"
        );

        button.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }

    button.addEventListener("click", () => {

        const isOpen =
            navLinks.classList.toggle("open");

        button.textContent = isOpen ? "✕" : "☰";

        button.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        button.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            navLinks.classList.contains("open")
        ) {

            closeMenu();

            button.focus();

        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            closeMenu();

        }

    });

}


/* =========================================
   3. BACK-TO-TOP BUTTON
========================================= */

function initializeCaseBackToTop() {

    const button = document.createElement("button");

    button.type = "button";

    button.className = "back-to-top";

    button.textContent = "↑";

    button.setAttribute(
        "aria-label",
        "Back to top"
    );

    document.body.appendChild(button);

    function updateButton() {

        button.classList.toggle(
            "visible",
            window.scrollY > 500
        );

    }

    window.addEventListener(
        "scroll",
        updateButton,
        { passive: true }
    );

    button.addEventListener("click", () => {

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({

            top: 0,

            behavior: reduceMotion
                ? "auto"
                : "smooth"

        });

    });

    updateButton();

}


/* =========================================
   4. IMAGE LIGHTBOX
========================================= */

function initializeImageLightbox() {

    const images = document.querySelectorAll(
        "img.zoomable"
    );

    if (!images.length) return;

    const dialog = document.createElement("dialog");

    dialog.className = "image-lightbox";

    dialog.setAttribute(
        "aria-label",
        "Expanded project visualization"
    );

    const closeButton =
        document.createElement("button");

    closeButton.className = "lightbox-close";

    closeButton.type = "button";

    closeButton.textContent = "×";

    closeButton.setAttribute(
        "aria-label",
        "Close expanded image"
    );

    const expandedImage =
        document.createElement("img");

    const caption =
        document.createElement("p");

    caption.className = "lightbox-caption";

    dialog.append(
        closeButton,
        expandedImage,
        caption
    );

    document.body.appendChild(dialog);

    let previousFocus = null;

    function openImage(image) {

        previousFocus = document.activeElement;

        expandedImage.src =
            image.currentSrc || image.src;

        expandedImage.alt = image.alt;

        const figureCaption = image
            .closest("figure")
            ?.querySelector("figcaption");

        caption.textContent =
            figureCaption?.textContent ||
            image.alt;

        dialog.showModal();

        closeButton.focus();

    }

    images.forEach(image => {

        image.tabIndex = 0;

        image.setAttribute("role", "button");

        image.setAttribute(
            "aria-label",
            `Enlarge image: ${image.alt}`
        );

        image.addEventListener("click", () => {

            openImage(image);

        });

        image.addEventListener("keydown", event => {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {

                event.preventDefault();

                openImage(image);

            }

        });

    });

    closeButton.addEventListener("click", () => {

        dialog.close();

    });

    dialog.addEventListener("click", event => {

        if (event.target === dialog) {

            const bounds =
                dialog.getBoundingClientRect();

            const outside =
                event.clientX < bounds.left ||
                event.clientX > bounds.right ||
                event.clientY < bounds.top ||
                event.clientY > bounds.bottom;

            if (outside) {

                dialog.close();

            }

        }

    });

    dialog.addEventListener("close", () => {

        previousFocus?.focus();

    });

}
// Load shared project visuals
(() => {
    const script = document.createElement("script");
    script.src = new URL("project-visuals.js", document.currentScript.src).href;
    document.head.appendChild(script);
})();
// Load bilingual project navigation
(() => {
    const script = document.createElement("script");
    script.src = new URL(
        "language-switch.js?v=20261228-3g",
        document.currentScript.src
    ).href;
    document.head.appendChild(script);
})();