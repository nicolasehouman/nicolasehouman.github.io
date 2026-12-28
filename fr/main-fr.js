
/* =========================================
   NICOLAS EHOUMAN — PROFESSIONAL PORTFOLIO
   MAIN JAVASCRIPT
   Version 1.0
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeNavigation();
    initializeMobileMenu();
    initializeBackToTop();
    initializeProjectFilters();
    initializeCompetencySearch();

});


/* =========================================
   1. ACTIVE NAVIGATION
========================================= */

function initializeNavigation() {

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    function updateActiveNavigation() {

        let currentSection = "home";

        const header = document.querySelector(".header");
        const offset = (header?.offsetHeight || 85) + 30;

        sections.forEach(section => {

            if (section.getBoundingClientRect().top <= offset) {
                currentSection = section.id;
            }

        });

        if (
            window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 5
        ) {
            currentSection = sections[sections.length - 1].id;
        }

        navLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") === `#${currentSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    window.addEventListener("resize", updateActiveNavigation);

    updateActiveNavigation();

}


/* =========================================
   2. MOBILE NAVIGATION MENU
========================================= */

function initializeMobileMenu() {

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (!navbar || !navLinks) return;

    navLinks.id = "main-navigation";

    const menuButton = document.createElement("button");

    menuButton.className = "mobile-menu-button";
    menuButton.type = "button";

    menuButton.textContent = "☰";

    menuButton.setAttribute("aria-label", "Ouvrir le menu de navigation");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", "main-navigation");

    navbar.insertBefore(menuButton, navLinks);

    function closeMenu() {

        navLinks.classList.remove("open");
        menuButton.textContent = "☰";

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute(
            "aria-label",
            "Ouvrir le menu de navigation"
        );

    }

    menuButton.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuButton.textContent = isOpen ? "✕" : "☰";

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" &&
            navLinks.classList.contains("open")) {

            closeMenu();
            menuButton.focus();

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

function initializeBackToTop() {

    const button = document.createElement("button");

    button.className = "back-to-top";
    button.type = "button";
    button.textContent = "↑";

    button.setAttribute("aria-label", "Retour en haut");

    document.body.appendChild(button);

    function updateButton() {

        button.classList.toggle(
            "visible",
            window.scrollY > 500
        );

    }

    window.addEventListener("scroll", updateButton, {
        passive: true
    });

    button.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"
        });

    });

    updateButton();

}


/* =========================================
   4. PROJECT FILTERING
========================================= */

function initializeProjectFilters() {

    const projectGrid = document.querySelector(".project-grid");
    const projectCards = document.querySelectorAll(".project-card");

    if (!projectGrid || !projectCards.length) return;

    const filterContainer = document.createElement("div");

    filterContainer.className = "project-filters";

    filterContainer.setAttribute("role", "group");
    filterContainer.setAttribute("aria-label", "Filtrer les projets");

    const filters = [
        { label: "Tous les projets", value: "all" },
        { label: "Ingénierie", value: "environmental" },
        { label: "Analyse de données et IA", value: "analytics" },
        { label: "Gestion de projets", value: "management" }
    ];

    const resultCount = document.createElement("p");

    resultCount.className = "filter-result-count";
    resultCount.setAttribute("aria-live", "polite");

    resultCount.textContent =
        `${projectCards.length} projets phares`;

    filters.forEach(filter => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "filter-button";
        button.textContent = filter.label;

        button.setAttribute(
            "aria-pressed",
            String(filter.value === "all")
        );

        if (filter.value === "all") {
            button.classList.add("active");
        }

        button.addEventListener("click", () => {

            filterContainer
                .querySelectorAll(".filter-button")
                .forEach(btn => {

                    btn.classList.remove("active");
                    btn.setAttribute("aria-pressed", "false");

                });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            let visibleProjects = 0;

            projectCards.forEach(card => {

                const category = card.querySelector(".category");

                const matches =
                    filter.value === "all" ||
                    category?.classList.contains(filter.value);

                card.hidden = !matches;

                if (matches) {
                    visibleProjects++;
                }

            });

            resultCount.textContent =
                `${visibleProjects} projet(s) affiché(s) sur ${projectCards.length}`;

        });

        filterContainer.appendChild(button);

    });

    projectGrid.before(filterContainer, resultCount);

}


/* =========================================
   5. COMPETENCY SEARCH
========================================= */

function initializeCompetencySearch() {

    const skillsGrid = document.querySelector(".skills-grid");

    if (!skillsGrid) return;

    const skills = skillsGrid.querySelectorAll("span");

    const searchContainer = document.createElement("div");

    searchContainer.className = "competency-search";

    const searchLabel = document.createElement("label");

    searchLabel.htmlFor = "skill-search";
    searchLabel.textContent = "Rechercher des compétences et outils";

    const searchInput = document.createElement("input");

    searchInput.id = "skill-search";
    searchInput.type = "search";

    searchInput.placeholder =
        "Ex. Python, climat, contrôle de projets…";

    searchInput.className = "search-input";

    const resultCount = document.createElement("p");

    resultCount.className = "filter-result-count";
    resultCount.setAttribute("aria-live", "polite");

    resultCount.textContent =
        `${skills.length} compétences et outils`;

    searchInput.addEventListener("input", () => {

        const searchTerm = searchInput.value
            .toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .trim();

        let visibleSkills = 0;

        skills.forEach(skill => {

            const matches = skill.textContent
                .toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
                .includes(searchTerm);

            skill.hidden = !matches;

            if (matches) {
                visibleSkills++;
            }

        });

        resultCount.textContent = visibleSkills > 0
            ? `${visibleSkills} compétence(s) et outil(s) sur ${skills.length}`
            : "Aucune compétence correspondante.";

    });

    searchContainer.appendChild(searchLabel);
    searchContainer.appendChild(searchInput);
    searchContainer.appendChild(resultCount);

    skillsGrid.before(searchContainer);

}
