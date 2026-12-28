
/* =========================================
   NICOLAS EHOUMAN — PROFESSIONAL PORTFOLIO
   PROJECT DATABASE
   Version 1.0
========================================= */

const projects = [

    {
        id: "P01",
        title: "Municipal Wastewater Treatment Design & Simulation",
        location: "Vaudreuil-Dorion, Québec",
        institution: "Concordia University",
        period: "Fall 2025",
        type: "academic",
        contribution: "Team project",

        domains: ["environmental"],

        metric: "2",
        metricLabel: "Treatment configurations evaluated",

        description:
            "Evaluation of alternative municipal wastewater treatment configurations using GPS-X process simulation, comparing IFAS-MBBR and membrane bioreactor technologies.",

        tools: [
            "GPS-X",
            "MBR",
            "IFAS-MBBR",
            "Process Simulation",
            "Water Quality"
        ],

        slug: "municipal-wastewater",
        published: true
    },

    {
        id: "P02",
        title: "Ammonia Fate & Transport Modelling",
        location: "Saint-Lawrence River, Québec",
        institution: "Concordia University",
        period: "Fall 2025",
        type: "academic",
        contribution: "Individual project",

        domains: ["environmental", "analytics"],

        metric: "26 km",
        metricLabel: "River reach modelled",

        description:
            "Mathematical modelling of ammonia transport, dilution, reaction kinetics and dissolved oxygen dynamics downstream of Montréal's wastewater outfall.",

        tools: [
            "ADRE",
            "Streeter-Phelps",
            "Mass Balance",
            "Reaction Kinetics",
            "Water Quality"
        ],

        slug: "ammonia-transport",
        published: true
    },

    {
        id: "P03",
        title: "Environmental Impact Assessment - Wheeler River",
        location: "Saskatchewan, Canada",
        institution: "Concordia University",
        period: "Winter 2026",
        type: "academic",
        contribution: "Individual project",

        domains: ["environmental"],

        metric: "24",
        metricLabel: "Project activities assessed",

        description:
            "Environmental assessment of an in-situ recovery uranium mining project, evaluating groundwater, surface water, soil and air impacts using published environmental impact statement data.",

        tools: [
            "EIA",
            "CCME",
            "CNSC",
            "Environmental Risk",
            "Source-Pathway-Receptor"
        ],

        slug: "wheeler-river-eia",
        published: true
    },

    {
        id: "P04",
        title: "Strategic Methane Mitigation in Municipal Waste Management",
        location: "Edmonton, Alberta",
        institution: "Concordia University",
        period: "Winter 2026",
        type: "academic",
        contribution: "Individual project",

        domains: [
            "environmental",
            "analytics",
            "management"
        ],

        metric: "64.3%",
        metricLabel: "Potential modelled emissions reduction",

        description:
            "Assessment of methane mitigation scenarios integrating organic waste diversion, landfill gas recovery and a phased implementation strategy.",

        tools: [
            "IPCC",
            "First-Order Decay",
            "GHG Quantification",
            "Scenario Analysis",
            "Strategic Planning"
        ],

        slug: "methane-mitigation",
        published: true
    },

    {
       id: "P05",
title: "Industrial Ventilation & Workplace Thermal Improvement",
location: "Côte d'Ivoire",
institution: "Imperial Brands",
period: "2022–2023",
type: "professional",
contribution: "Project Manager",

domains: ["management", "industrial"],

metric: "10%",
metricLabel: "Ambient temperature reduction",

description:
    "Led a C$70K industrial infrastructure improvement project, delivering 14 roof-mounted turbine ventilators through technical specifications, competitive tendering, contractor coordination and formal project closeout.",

tools: [
    "Capital Project Management",
    "Industrial Ventilation",
    "Technical Specifications",
    "Competitive Tendering",
    "Contractor Management",
    "Project Controls",
    "Risk Management"
],

slug: "industrial-ventilation",
published: true
    },

    {
        id: "P06",
        title: "Historical Extreme Heat & Building Climate Adaptation",
        location: "Montréal, Québec",
        institution: "Concordia University",
        period: "Fall 2026",
        type: "academic",
        contribution: "Individual research project",

        domains: ["environmental", "analytics"],

        metric: "50 years",
        metricLabel: "Historical climate observations",

        description:
            "Statistical analysis of historical extreme heat trends and their implications for building overheating exposure, thermal comfort and climate adaptation.",

        tools: [
            "Python",
            "Pandas",
            "Mann-Kendall",
            "Sen's Slope",
            "Time-Series Analysis",
            "Climate Adaptation"
        ],

        slug: "montreal-extreme-heat",
        published: true
    },

    {
        id: "P07",
        title: "Historical & Future Climate Analytics for Infrastructure Resilience",
        location: "Whitehorse, Yukon",
        institution: "Concordia University",
        period: "Fall 2026",
        type: "study",
        contribution: "Individual applied study",

        domains: ["environmental", "analytics"],

        metric: "438,000",
        metricLabel: "Projected daily temperature values",

        description:
            "Integrated historical climate analysis and future temperature projections involving bias correction, SSP scenarios, extreme value modelling and climate-informed engineering design.",

        tools: [
            "Python",
            "Xarray",
            "NetCDF",
            "CMIP6",
            "Bias Correction",
            "GEV",
            "Scenario Analysis"
        ],

        slug: "whitehorse-climate",
        published: true
    },

    {
        id: "P08",
        title: "BIXI Ridership Optimization & Geospatial Analytics",
        location: "Montréal, Québec",
        institution: "McGill University",
        period: "Summer 2026",
        type: "academic",
        contribution: "Academic project",

        domains: ["analytics", "management"],

        metric: "14.2M+",
        metricLabel: "Historical trip records analyzed",

        description:
            "Large-scale mobility analytics combining historical bike-sharing data, real-time station availability, geospatial analysis, predictive modelling and controlled pilot planning.",

        tools: [
            "Python",
            "Pandas",
            "Random Forest",
            "GBFS API",
            "OpenStreetMap",
            "Tableau",
            "Geospatial Analytics"
        ],

        slug: "bixi-optimization",
        published: true
    },

    {
        id: "P09",
        title: "BIXI Demand Forecasting & Predictive Analytics",
        location: "Montréal, Québec",
        institution: "McGill University",
        period: "Winter 2026",
        type: "academic",
        contribution: "Academic project",

        domains: ["analytics"],

        metric: "Hourly",
        metricLabel: "Bicycle demand forecasting",

        description:
            "Predictive analysis of bike-sharing demand using historical ride transactions, meteorological data and operational performance indicators.",

        tools: [
            "Alteryx",
            "Tableau",
            "Machine Learning",
            "ETL",
            "Demand Forecasting"
        ],

        slug: "bixi-demand-forecasting",
        published: true
    },

    {
        id: "P10",
        title: "Business Process Improvement in Infrastructure Project Management",
        location: "Canada",
        institution: "Jacques Cartier and Champlain Bridges Incorporated (JCCBI)",
        period: "2026",
        type: "professional",
        contribution: "Project management intern",
        domains: ["management", "analytics"],
        metric: "~400",
        metricLabel: "Assignment records centralized across 20+ projects",
        description: "Developed two process improvements: historical contractor performance analysis to strengthen expenditure forecasting, and a centralized assignment directory covering nearly 400 records across 20+ infrastructure projects.",
        tools: ["Excel", "Power BI", "SharePoint", "Financial Forecasting", "Statistical Modeling", "Process Improvement"],
        slug: "infrastructure-project-controls",
        published: true
    },

    {
        id: "P11",
        title: "Fire-Alarm Workload Forecasting & Predictive Analytics",
        location: "Montréal, Québec",
        institution: "McGill University",
        period: "Fall 2026",
        type: "academic",
        contribution: "Data Analytics Capstone Project",

        domains: ["analytics", "management"],

        metric: "1.35M+",
        metricLabel: "Emergency intervention records analyzed",

        description:
            "Three-month-ahead forecasting of fire-alarm workload across 66 Montréal fire-station territories. Evaluated machine learning and hybrid forecasting models, achieving a 9% reduction in MAE against the best historical baseline and identifying 78% of the busiest territories.",

        tools: [
            "Python",
            "Pandas",
            "Scikit-learn",
            "Linear Regression",
            "Random Forest",
            "Machine Learning",
            "Time-Series Forecasting",
            "Rolling Validation",
            "Geospatial Analytics",
            "Resource Planning"
        ],

        slug: "fire-alarm-forecasting",
published: true
    },

    {
        id: "P12",
        title: "Wine Profitability Prediction",
        location: "Montréal, Québec",
        institution: "McGill University",
        period: "Summer 2026",
        type: "academic",
        contribution: "Applied Data Analytics Project",

        domains: ["analytics"],

        metric: "87.3%",
        metricLabel: "Precision at selected classification threshold",

        description:
            "End-to-end profitability classification pipeline using 5,320 wine records. Benchmarked Logistic Regression, Decision Tree and Random Forest models, achieving 83.6% ROC-AUC. Optimized the classification threshold to capture approximately 81% of available profit in the test sample.",

        tools: [
            "Python",
            "Random Forest",
            "Logistic Regression",
            "Decision Tree",
            "Classification",
            "Feature Engineering",
            "Data Leakage Prevention",
            "Class Balancing",
            "Threshold Optimization",
            "Profitability Analysis",
            "ROC-AUC"
        ],

        slug: "wine-profitability",
        published: true
    },

    {
        id: "P13",
        title: "Student Performance Predictive Analytics",
        location: "Montréal, Québec",
        institution: "McGill University",
        period: "Summer 2026",
        type: "academic",
        contribution: "Applied Data Analytics Project",

        domains: ["analytics"],

        metric: "0.717",
        metricLabel: "R² of initial regression model",

        description:
            "Predictive analytics workflow using 1,040 student records to assess academic, demographic, behavioral and social performance factors. Applied multiple linear regression and BIC-based feature selection, reducing more than 30 predictors to five and developing an early-warning decision-support framework.",

        tools: [
            "SQL",
            "Alteryx",
            "Exploratory Data Analysis",
            "Statistical Analysis",
            "Correlation Analysis",
            "Multiple Linear Regression",
            "BIC",
            "Feature Selection",
            "Regression Diagnostics",
            "Predictive Analytics"
        ],

        slug: "student-performance",
        published: true
    },
    {
    id: "P14",
    title: "Industrial Flooring Rehabilitation & Epoxy Floor Installation",
    location: "Côte d'Ivoire",
    institution: "Imperial Brands",
    period: "2021–2022",
    type: "professional",
    contribution: "Project Manager",

    domains: ["management", "industrial"],

    metric: "4,000 m²",
    metricLabel: "Industrial flooring rehabilitated",

    description:
        "Led a C$140K industrial flooring rehabilitation project, managing competitive procurement, adaptive construction scheduling, contractor performance and technical quality compliance without requiring a dedicated production shutdown.",

    tools: [
        "Capital Project Management",
        "Industrial Facility Rehabilitation",
        "Adaptive Scheduling",
        "Technical Specifications",
        "Competitive Tendering",
        "Contractor Management",
        "Quality Assurance",
        "Risk Management",
        "Operational Continuity"
    ],

    slug: "industrial-flooring",
    published: true
},
{
    id: "P15",
    title: "Industrial Compressed Air Network Modernization & Capacity Upgrade",
    location: "Côte d'Ivoire",
    institution: "Imperial Brands",
    period: "2018–2019",
    type: "professional",
    contribution: "Project Manager",

    domains: ["management", "industrial"],

    metric: "100%",
    metricLabel: "Distribution network modernization scope completed",

    description:
        "Led a C$70K modernization of the compressed air distribution network serving an entire primary workshop, addressing aging infrastructure, leaks and growing demand through parallel installation and a staged transition without requiring a dedicated production shutdown.",

    tools: [
        "Industrial Utilities",
        "Compressed Air Systems",
        "Capital Project Management",
        "Technical Specifications",
        "Competitive Tendering",
        "Parallel Installation",
        "Contractor Management",
        "Risk Management",
        "Operational Continuity"
    ],

    slug: "industrial-compressed-air",
    published: true
},
{
    id: "P16",
    title: "Primary Tobacco Processing Plant Modernization & Capacity Expansion",
    location: "Côte d'Ivoire",
    institution: "Imperial Brands",
    period: "2018–2022",
    type: "professional",
    contribution: "Project Coordinator",

    domains: ["management", "industrial"],

    metric: "C$4.6M",
    metricLabel: "Capital modernization program · 50% capacity increase",

    description:
        "Contributed to a major three-phase industrial modernization program involving mechanical equipment replacement, industrial automation and production capacity expansion from 8,000 to 12,000 tons annually, while maintaining operational continuity.",

    tools: [
        "Capital Project Management",
        "Industrial Engineering",
        "Brownfield Modernization",
        "Industrial Automation",
        "Project Coordination",
        "Project Controls",
        "Risk Management",
        "Contractor Coordination",
        "Safety Management",
        "Commissioning",
        "Operational Readiness"
    ],

    slug: "primary-plant-modernization",
    published: true
},
{
    id: "P17",
    title: "Industrial Steam & Condensate Network Modernization",
    location: "Côte d'Ivoire",
    institution: "Imperial Brands",
    period: "2019",
    type: "professional",
    contribution: "Project Coordinator",
    domains: ["management", "industrial"],
    metric: "-30%",
    metricLabel: "Absolute fuel consumption · C$140K capital investment",
    description: "Coordinated the execution of a 60 million FCFA thermal utility modernization project involving complete steam network replacement, condensate recovery improvements and parallel installation to maintain production. The project reduced absolute fuel consumption by 30% while retaining existing boiler capacity.",
    tools: [
        "Capital Project Coordination",
        "Industrial Utilities",
        "Steam & Condensate Systems",
        "Energy Efficiency",
        "Brownfield Execution",
        "Contractor Coordination",
        "Commissioning & Testing",
        "Energy Performance Analysis"
    ],
    slug: "industrial-steam-condensate",
    published: true
}

];



/* =========================================
   DOMAIN AND PROJECT TYPE LABELS
========================================= */

const domainLabels = {
    environmental: "Environmental Engineering",
    industrial: "Industrial Engineering",
    analytics: "Data Analytics & AI",
    management: "Project Management"
};

const typeLabels = {
    academic: "Academic Project",
    study: "Applied Academic Study",
    professional: "Professional Experience"
};


/* =========================================
   INITIALIZE PROJECT LIBRARY
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const grid = document.getElementById(
        "project-library-grid"
    );

    const searchInput = document.getElementById(
        "project-search"
    );

    const typeSelect = document.getElementById(
        "project-type"
    );

    const resultCount = document.getElementById(
        "project-count"
    );

    const noProjects = document.getElementById(
        "no-projects"
    );

    const totalProjects = document.getElementById(
        "total-projects"
    );

    const filterButtons = document.querySelectorAll(
        "[data-filter]"
    );

    const resetButton = document.getElementById(
        "reset-filters"
    );

    let activeDomain = "all";

    totalProjects.textContent = projects.length;
    const totalDisciplines = document.getElementById("total-disciplines");
    if (totalDisciplines) totalDisciplines.textContent = Object.keys(domainLabels).length;


    /* =====================================
       CREATE PROJECT CARD
    ===================================== */

    function createProjectCard(project) {

        const card = document.createElement("article");

        card.className = "library-card";

        const domainTags = project.domains.map(domain =>

            `<span class="domain-tag ${domain}">
                ${domainLabels[domain]}
            </span>`

        ).join("");

        const toolTags = project.tools.map(tool =>

            `<span class="tool-tag">${tool}</span>`

        ).join("");

        const projectLink = project.published

            ? `<a class="case-study-link"
                  href="projects/${project.slug}.html">
                  View Case Study →
               </a>`

            : `<span class="case-study-pending">
                  Detailed case study in preparation
               </span>`;

        card.innerHTML = `

            <div class="library-card-header">

                <span class="project-id">
                    ${project.id}
                </span>

                <span class="project-type-tag">
                    ${typeLabels[project.type]}
                </span>

            </div>

            <div class="domain-tags">
                ${domainTags}
            </div>

            <h3>${project.title}</h3>

            <p class="project-location">
                ${project.location}
            </p>

            <p class="project-meta">
                ${project.institution} · ${project.period}
            </p>

            <div class="library-metric">

                <strong>${project.metric}</strong>

                <span>${project.metricLabel}</span>

            </div>

            <p class="library-description">
                ${project.description}
            </p>

            <p class="contribution-label">
                ${project.contribution}
            </p>

            <div class="tool-tags">
                ${toolTags}
            </div>

            <div class="library-card-footer">
                ${projectLink}
            </div>

        `;

        return card;

    }


    /* =====================================
       SEARCH AND FILTER
    ===================================== */

    function renderProjects() {

        const searchTerm = searchInput.value
            .toLowerCase()
            .trim();

        const selectedType = typeSelect.value;

        const filteredProjects = projects.filter(project => {

            const matchesDomain =
                activeDomain === "all" ||
                project.domains.includes(activeDomain);

            const matchesType =
                selectedType === "all" ||
                project.type === selectedType;

            const searchableText = [

                project.title,
                project.location,
                project.description,
                project.institution,
                project.period,
                project.contribution,
                project.metric,
                ...project.tools,
                ...project.domains.map(
                    domain => domainLabels[domain]
                )

            ].join(" ").toLowerCase();

            const matchesSearch =
                searchableText.includes(searchTerm);

            return matchesDomain &&
                   matchesType &&
                   matchesSearch;

        });

        grid.replaceChildren();

        filteredProjects.forEach(project => {

            grid.appendChild(
                createProjectCard(project)
            );

        });

        resultCount.textContent =
            `Showing ${filteredProjects.length} of ${projects.length} projects`;

        noProjects.hidden =
            filteredProjects.length !== 0;

        grid.hidden =
            filteredProjects.length === 0;

    }


    /* =====================================
       DOMAIN FILTER BUTTONS
    ===================================== */

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            activeDomain = button.dataset.filter;

            filterButtons.forEach(item => {

                const selected = item === button;

                item.classList.toggle(
                    "active",
                    selected
                );

                item.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

            });

            renderProjects();

        });

    });


    /* =====================================
       SEARCH AND TYPE EVENTS
    ===================================== */

    searchInput.addEventListener(
        "input",
        renderProjects
    );

    typeSelect.addEventListener(
        "change",
        renderProjects
    );


    /* =====================================
       RESET FILTERS
    ===================================== */

    resetButton.addEventListener("click", () => {

        activeDomain = "all";

        searchInput.value = "";

        typeSelect.value = "all";

        filterButtons.forEach(button => {

            const selected =
                button.dataset.filter === "all";

            button.classList.toggle(
                "active",
                selected
            );

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );

        });

        renderProjects();

        searchInput.focus();

    });


    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const navbar = document.querySelector(".navbar");

    const navLinks = document.querySelector(".nav-links");

    const menuButton = document.createElement("button");

    menuButton.className = "mobile-menu-button";

    menuButton.type = "button";

    menuButton.textContent = "☰";

    navLinks.id = "library-navigation";

    menuButton.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    menuButton.setAttribute(
        "aria-expanded",
        "false"
    );

    menuButton.setAttribute(
        "aria-controls",
        navLinks.id
    );

    navbar.insertBefore(menuButton, navLinks);

    function closeMenu() {

        navLinks.classList.remove("open");

        menuButton.textContent = "☰";

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }

    menuButton.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuButton.textContent = isOpen ? "✕" : "☰";

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" :
                     "Open navigation menu"
        );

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


    // INITIAL DISPLAY

    renderProjects();

});
// Load shared project visuals
(() => {
    const script = document.createElement("script");
    script.src = new URL("project-visuals.js", document.currentScript.src).href;
    document.head.appendChild(script);
})();