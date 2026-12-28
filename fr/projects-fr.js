
/* =========================================
   NICOLAS EHOUMAN — PROFESSIONAL PORTFOLIO
   PROJECT DATABASE
   Version 1.0
========================================= */

const translatedCaseStudies = new Set(["fire-alarm-forecasting", "bixi-optimization", "bixi-demand-forecasting", "wine-profitability", "student-performance", "municipal-wastewater", "ammonia-transport", "wheeler-river-eia", "methane-mitigation", "montreal-extreme-heat", "whitehorse-climate", "industrial-ventilation", "industrial-flooring", "industrial-compressed-air", "industrial-steam-condensate", "primary-plant-modernization", "infrastructure-project-controls"]);

const projects = [
  {
    "id": "P01",
    "title": "Conception et simulation du traitement des eaux usées municipales",
    "location": "Vaudreuil-Dorion, Québec",
    "institution": "Université Concordia",
    "period": "Automne 2025",
    "type": "academic",
    "contribution": "Projet d’équipe",
    "domains": [
      "environmental"
    ],
    "metric": "2",
    "metricLabel": "Configurations de traitement évaluées",
    "description": "Évaluation de différentes configurations de traitement des eaux usées municipales à l’aide du simulateur de procédés GPS-X, avec comparaison des technologies IFAS-MBBR et des bioréacteurs à membranes.",
    "tools": [
      "GPS-X",
      "MBR",
      "IFAS-MBBR",
      "Simulation de procédés",
      "Qualité de l’eau"
    ],
    "slug": "municipal-wastewater",
    "published": true,
    "searchAliases": "Municipal Wastewater Treatment Design & Simulation Concordia University GPS-X MBR IFAS-MBBR Process Simulation Water Quality",
    "cover": {
      "file": "covers-1.png",
      "x": 0,
      "y": 0,
      "size": "200% 200%",
      "alt": "Illustration : Station de traitement des eaux usées municipales"
    }
  },
  {
    "id": "P02",
    "title": "Modélisation du devenir et du transport de l’ammoniac",
    "location": "Fleuve Saint-Laurent, Québec",
    "institution": "Université Concordia",
    "period": "Automne 2025",
    "type": "academic",
    "contribution": "Projet individuel",
    "domains": [
      "environmental",
      "analytics"
    ],
    "metric": "26 km",
    "metricLabel": "Tronçon du fleuve modélisé",
    "description": "Modélisation mathématique du transport de l’ammoniac, de la dilution, de la cinétique réactionnelle et de la dynamique de l’oxygène dissous en aval de l’émissaire des eaux usées de Montréal.",
    "tools": [
      "ADRE",
      "Streeter-Phelps",
      "Bilan massique",
      "Cinétique réactionnelle",
      "Qualité de l’eau"
    ],
    "slug": "ammonia-transport",
    "published": true,
    "searchAliases": "Ammonia Fate & Transport Modelling Concordia University ADRE Streeter-Phelps Mass Balance Reaction Kinetics Water Quality",
    "cover": {
      "file": "covers-1.png",
      "x": 100,
      "y": 0,
      "size": "200% 200%",
      "alt": "Illustration : Fleuve et rive urbaine"
    }
  },
  {
    "id": "P03",
    "title": "Évaluation des impacts environnementaux — Wheeler River",
    "location": "Saskatchewan, Canada",
    "institution": "Université Concordia",
    "period": "Hiver 2026",
    "type": "academic",
    "contribution": "Projet individuel",
    "domains": [
      "environmental"
    ],
    "metric": "24",
    "metricLabel": "Activités du projet évaluées",
    "description": "Évaluation environnementale d’un projet d’extraction d’uranium par récupération in situ, portant sur les impacts sur les eaux souterraines, les eaux de surface, les sols et l’air, à partir des données publiées dans l’étude d’impact environnemental.",
    "tools": [
      "Évaluation des impacts environnementaux (EIE)",
      "CCME",
      "CCSN",
      "Risques environnementaux",
      "Source – voie de transfert – récepteur"
    ],
    "slug": "wheeler-river-eia",
    "published": true,
    "searchAliases": "Environmental Impact Assessment - Wheeler River Concordia University EIA CCME CNSC Environmental Risk Source-Pathway-Receptor",
    "cover": {
      "file": "covers-1.png",
      "x": 0,
      "y": 100,
      "size": "200% 200%",
      "alt": "Illustration : Installation industrielle et prairie"
    }
  },
  {
    "id": "P04",
    "title": "Stratégie de réduction du méthane dans la gestion des déchets municipaux",
    "location": "Edmonton, Alberta",
    "institution": "Université Concordia",
    "period": "Hiver 2026",
    "type": "academic",
    "contribution": "Projet individuel",
    "domains": [
      "environmental",
      "analytics",
      "management"
    ],
    "metric": "64,3 %",
    "metricLabel": "Réduction potentielle des émissions selon la modélisation",
    "description": "Évaluation de scénarios de réduction du méthane combinant le détournement des matières organiques de l’enfouissement, la récupération des biogaz et une stratégie de mise en œuvre par étapes.",
    "tools": [
      "GIEC",
      "Décroissance de premier ordre",
      "Quantification des GES",
      "Analyse de scénarios",
      "Planification stratégique"
    ],
    "slug": "methane-mitigation",
    "published": true,
    "searchAliases": "Strategic Methane Mitigation in Municipal Waste Management Concordia University IPCC First-Order Decay GHG Quantification Scenario Analysis Strategic Planning",
    "cover": {
      "file": "covers-1.png",
      "x": 100,
      "y": 100,
      "size": "200% 200%",
      "alt": "Illustration : Infrastructure de récupération des biogaz"
    }
  },
  {
    "id": "P05",
    "title": "Ventilation industrielle et amélioration du confort thermique au travail",
    "location": "Côte d’Ivoire",
    "institution": "Imperial Brands",
    "period": "2022–2023",
    "type": "professional",
    "contribution": "Chargé de projets",
    "domains": [
      "management",
      "industrial"
    ],
    "metric": "10 %",
    "metricLabel": "Réduction de la température ambiante",
    "description": "Pilotage d’un projet d’amélioration des infrastructures industrielles de 70 000 $ CA, avec installation de 14 extracteurs d’air à turbine en toiture, élaboration des spécifications techniques, appel d’offres, coordination des entrepreneurs et clôture du projet.",
    "tools": [
      "Gestion de projets d’investissement",
      "Ventilation industrielle",
      "Spécifications techniques",
      "Appels d’offres concurrentiels",
      "Gestion des entrepreneurs",
      "Contrôle de projets",
      "Gestion des risques"
    ],
    "slug": "industrial-ventilation",
    "published": true,
    "searchAliases": "Industrial Ventilation & Workplace Thermal Improvement Imperial Brands Capital Project Management Industrial Ventilation Technical Specifications Competitive Tendering Contractor Management Project Controls Risk Management",
    "cover": {
      "file": "industrial-ventilation-cover.png",
      "x": 50,
      "y": 50,
      "size": "cover",
      "alt": "Illustration : Toiture industrielle avec extracteurs d’air"
    }
  },
  {
    "id": "P06",
    "title": "Chaleurs extrêmes historiques et adaptation climatique des bâtiments",
    "location": "Montréal, Québec",
    "institution": "Université Concordia",
    "period": "Automne 2026",
    "type": "academic",
    "contribution": "Projet de recherche individuel",
    "domains": [
      "environmental",
      "analytics"
    ],
    "metric": "50 ans",
    "metricLabel": "Observations climatiques historiques",
    "description": "Analyse statistique des tendances historiques de chaleur extrême et de leurs implications pour le risque de surchauffe des bâtiments, le confort thermique et l’adaptation climatique.",
    "tools": [
      "Python",
      "Pandas",
      "Mann-Kendall",
      "Pente de Sen",
      "Analyse de séries temporelles",
      "Adaptation climatique"
    ],
    "slug": "montreal-extreme-heat",
    "published": true,
    "searchAliases": "Historical Extreme Heat & Building Climate Adaptation Concordia University Python Pandas Mann-Kendall Sen's Slope Time-Series Analysis Climate Adaptation",
    "cover": {
      "file": "covers-2.png",
      "x": 100,
      "y": 0,
      "size": "200% 200%",
      "alt": "Illustration : Quartier résidentiel en été"
    }
  },
  {
    "id": "P07",
    "title": "Analyse climatique historique et prospective pour la résilience des infrastructures",
    "location": "Whitehorse, Yukon",
    "institution": "Université Concordia",
    "period": "Automne 2026",
    "type": "study",
    "contribution": "Étude appliquée individuelle",
    "domains": [
      "environmental",
      "analytics"
    ],
    "metric": "438 000",
    "metricLabel": "Valeurs quotidiennes de température projetées",
    "description": "Analyse intégrée du climat historique et des projections de température, comprenant la correction des biais, les scénarios SSP, la modélisation des valeurs extrêmes et la conception d’ouvrages tenant compte du climat.",
    "tools": [
      "Python",
      "Xarray",
      "NetCDF",
      "CMIP6",
      "Correction des biais",
      "GEV",
      "Analyse de scénarios"
    ],
    "slug": "whitehorse-climate",
    "published": true,
    "searchAliases": "Historical & Future Climate Analytics for Infrastructure Resilience Concordia University Python Xarray NetCDF CMIP6 Bias Correction GEV Scenario Analysis",
    "cover": {
      "file": "covers-2.png",
      "x": 0,
      "y": 100,
      "size": "200% 200%",
      "alt": "Illustration : Vallée fluviale et montagnes nordiques"
    }
  },
  {
    "id": "P08",
    "title": "Optimisation de l’achalandage BIXI et analyse géospatiale",
    "location": "Montréal, Québec",
    "institution": "Université McGill",
    "period": "Été 2026",
    "type": "academic",
    "contribution": "Projet universitaire",
    "domains": [
      "analytics",
      "management"
    ],
    "metric": "14,2 M+",
    "metricLabel": "Trajets historiques analysés",
    "description": "Analyse de données de mobilité à grande échelle combinant les données historiques de vélopartage, la disponibilité des stations en temps réel, l’analyse géospatiale, la modélisation prédictive et la planification d’un projet pilote contrôlé.",
    "tools": [
      "Python",
      "Pandas",
      "Forêts aléatoires",
      "API GBFS",
      "OpenStreetMap",
      "Tableau",
      "Analyse géospatiale"
    ],
    "slug": "bixi-optimization",
    "published": true,
    "searchAliases": "BIXI Ridership Optimization & Geospatial Analytics McGill University Python Pandas Random Forest GBFS API OpenStreetMap Tableau Geospatial Analytics",
    "cover": {
      "file": "covers-2.png",
      "x": 100,
      "y": 100,
      "size": "200% 200%",
      "alt": "Illustration : Station de vélos en libre-service"
    }
  },
  {
    "id": "P09",
    "title": "Prévision de la demande BIXI et analyse prédictive",
    "location": "Montréal, Québec",
    "institution": "Université McGill",
    "period": "Hiver 2026",
    "type": "academic",
    "contribution": "Projet universitaire",
    "domains": [
      "analytics"
    ],
    "metric": "Horaire",
    "metricLabel": "Prévision de la demande de vélos",
    "description": "Analyse prédictive de la demande de vélopartage à partir des données historiques de trajets, des données météorologiques et des indicateurs de performance opérationnelle.",
    "tools": [
      "Alteryx",
      "Tableau",
      "Apprentissage automatique",
      "ETL",
      "Prévision de la demande"
    ],
    "slug": "bixi-demand-forecasting",
    "published": true,
    "searchAliases": "BIXI Demand Forecasting & Predictive Analytics McGill University Alteryx Tableau Machine Learning ETL Demand Forecasting",
    "cover": {
      "file": "covers-3.png",
      "x": 0,
      "y": 0,
      "size": "200% 200%",
      "alt": "Illustration : Cyclistes en milieu urbain"
    }
  },
  {
    "id": "P10",
    "title": "Amélioration des processus de gestion de projets d’infrastructures",
    "location": "Canada",
    "institution": "Les Ponts Jacques Cartier et Champlain Incorporée (PJCCI)",
    "period": "2026",
    "type": "professional",
    "contribution": "Assistant gestion de projets",
    "domains": [
        "management",
        "analytics"
    ],
    "metric": "~400",
    "metricLabel": "Affectations centralisées dans plus de 20 projets",
    "description": "Développement de deux améliorations : analyse historique de la capacité d’exécution des entrepreneurs pour fiabiliser les prévisions de dépenses, et centralisation de près de 400 affectations dans plus de 20 projets d’infrastructures.",
    "tools": [
        "Excel",
        "Power BI",
        "SharePoint",
        "Prévisions financières",
        "Modélisation statistique",
        "Amélioration des processus"
    ],
    "slug": "infrastructure-project-controls",
    "published": true,
    "searchAliases": "Business Process Improvement in Infrastructure Project Management Excel Power BI SharePoint financial forecasting process improvement",
    "cover": {
        "file": "covers-3.png",
        "x": 100,
        "y": 0,
        "size": "200% 200%",
        "alt": "Illustration : infrastructure de pont"
    }
  },
  {
    "id": "P11",
    "title": "Prévision de la charge d’interventions liées aux alarmes incendie",
    "location": "Montréal, Québec",
    "institution": "Université McGill",
    "period": "Automne 2026",
    "type": "academic",
    "contribution": "Projet de fin d’études en analyse de données",
    "domains": [
      "analytics",
      "management"
    ],
    "metric": "1,35 M+",
    "metricLabel": "Dossiers d’interventions d’urgence analysés",
    "description": "Prévision à trois mois de la charge d’interventions liées aux alarmes incendie dans 66 territoires de casernes de Montréal. Évaluation de modèles d’apprentissage automatique et hybrides : réduction de 9 % de l’erreur absolue moyenne (MAE) par rapport au meilleur modèle historique de référence et identification de 78 % des territoires les plus sollicités.",
    "tools": [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Régression linéaire",
      "Forêts aléatoires",
      "Apprentissage automatique",
      "Prévision de séries temporelles",
      "Validation à fenêtre glissante",
      "Analyse géospatiale",
      "Planification des ressources"
    ],
    "slug": "fire-alarm-forecasting",
    "published": true,
    "searchAliases": "Fire-Alarm Workload Forecasting & Predictive Analytics McGill University Python Pandas Scikit-learn Linear Regression Random Forest Machine Learning Time-Series Forecasting Rolling Validation Geospatial Analytics Resource Planning",
    "cover": {
      "file": "covers-3.png",
      "x": 0,
      "y": 100,
      "size": "200% 200%",
      "alt": "Illustration : Caserne et véhicule d’incendie"
    }
  },
  {
    "id": "P12",
    "title": "Prédiction de la rentabilité des vins",
    "location": "Montréal, Québec",
    "institution": "Université McGill",
    "period": "Été 2026",
    "type": "academic",
    "contribution": "Projet d’analyse de données appliquée",
    "domains": [
      "analytics"
    ],
    "metric": "90,6 %",
    "metricLabel": "Précision sur le jeu de test au seuil de score de 80 %",
    "description": "Chaîne de traitement de classification de la rentabilité portant sur 5 320 dossiers de vins. Comparaison des modèles par validation croisée stratifiée, avec une aire sous la courbe ROC de 83,5 % sur le jeu de test final. Sélection d’un seuil prudent réduisant les faux positifs de 74,3 % par rapport au seuil par défaut.",
    "tools": [
      "Python",
      "Forêts aléatoires",
      "Régression logistique",
      "Arbre de décision",
      "Classification",
      "Ingénierie des variables",
      "Prévention des fuites de données",
      "Équilibrage des classes",
      "Optimisation du seuil",
      "Analyse de rentabilité",
      "ROC-AUC"
    ],
    "slug": "wine-profitability",
    "published": true,
    "searchAliases": "Wine Profitability Prediction McGill University Python Random Forest Logistic Regression Decision Tree Classification Feature Engineering Data Leakage Prevention Class Balancing Threshold Optimization Profitability Analysis ROC-AUC",
    "cover": {
      "file": "covers-3.png",
      "x": 100,
      "y": 100,
      "size": "200% 200%",
      "alt": "Illustration : Laboratoire de contrôle de la qualité du vin"
    }
  },
  {
    "id": "P13",
    "title": "Analyse prédictive de la réussite scolaire",
    "location": "Montréal, Québec",
    "institution": "Université McGill",
    "period": "Été 2026",
    "type": "academic",
    "contribution": "Projet d’analyse de données appliquée",
    "domains": [
      "analytics"
    ],
    "metric": "0,717",
    "metricLabel": "R² du modèle de régression initial",
    "description": "Analyse prédictive à partir de 1 040 dossiers d’élèves pour évaluer les facteurs scolaires, démographiques, comportementaux et sociaux de réussite. Application de la régression linéaire multiple et de la sélection des variables selon le BIC : réduction de plus de 30 prédicteurs à cinq et élaboration d’un cadre d’aide à la décision pour la détection précoce des risques.",
    "tools": [
      "SQL",
      "Alteryx",
      "Analyse exploratoire des données",
      "Analyse statistique",
      "Analyse de corrélation",
      "Régression linéaire multiple",
      "BIC",
      "Sélection des variables",
      "Diagnostics de régression",
      "Analyse prédictive"
    ],
    "slug": "student-performance",
    "published": true,
    "searchAliases": "Student Performance Predictive Analytics McGill University SQL Alteryx Exploratory Data Analysis Statistical Analysis Correlation Analysis Multiple Linear Regression BIC Feature Selection Regression Diagnostics Predictive Analytics",
    "cover": {
      "file": "covers-4.png",
      "x": 0,
      "y": 0,
      "size": "200% 200%",
      "alt": "Illustration : Environnement d’apprentissage universitaire"
    }
  },
  {
    "id": "P14",
    "title": "Réhabilitation des sols industriels et pose d’un revêtement époxy",
    "location": "Côte d’Ivoire",
    "institution": "Imperial Brands",
    "period": "2021–2022",
    "type": "professional",
    "contribution": "Chargé de projets",
    "domains": [
      "management",
      "industrial"
    ],
    "metric": "4 000 m²",
    "metricLabel": "Surface de sol industriel réhabilitée",
    "description": "Pilotage d’un projet de réhabilitation des sols industriels de 140 000 $ CA, incluant l’approvisionnement par mise en concurrence, l’adaptation de l’échéancier des travaux, le suivi des entrepreneurs et la conformité technique, sans arrêt de production spécifiquement consacré au projet.",
    "tools": [
      "Gestion de projets d’investissement",
      "Réhabilitation des installations industrielles",
      "Planification adaptative",
      "Spécifications techniques",
      "Appels d’offres concurrentiels",
      "Gestion des entrepreneurs",
      "Assurance qualité",
      "Gestion des risques",
      "Continuité opérationnelle"
    ],
    "slug": "industrial-flooring",
    "published": true,
    "searchAliases": "Industrial Flooring Rehabilitation & Epoxy Floor Installation Imperial Brands Capital Project Management Industrial Facility Rehabilitation Adaptive Scheduling Technical Specifications Competitive Tendering Contractor Management Quality Assurance Risk Management Operational Continuity",
    "cover": {
      "file": "industrial-flooring-cover.png",
      "x": 50,
      "y": 50,
      "size": "cover",
      "alt": "Illustration : Atelier industriel avec revêtement de sol"
    }
  },
  {
    "id": "P15",
    "title": "Modernisation du réseau d’air comprimé industriel et augmentation de capacité",
    "location": "Côte d’Ivoire",
    "institution": "Imperial Brands",
    "period": "2018–2019",
    "type": "professional",
    "contribution": "Chargé de projets",
    "domains": [
      "management",
      "industrial"
    ],
    "metric": "100 %",
    "metricLabel": "Périmètre de modernisation du réseau réalisé",
    "description": "Pilotage d’un projet de modernisation de 70 000 $ CA du réseau d’air comprimé desservant un atelier primaire entier. Traitement du vieillissement des infrastructures, des fuites et de la croissance des besoins grâce à une installation en parallèle et une transition progressive, sans arrêt de production spécifiquement consacré au projet.",
    "tools": [
      "Utilités industrielles",
      "Systèmes d’air comprimé",
      "Gestion de projets d’investissement",
      "Spécifications techniques",
      "Appels d’offres concurrentiels",
      "Installation en parallèle",
      "Gestion des entrepreneurs",
      "Gestion des risques",
      "Continuité opérationnelle"
    ],
    "slug": "industrial-compressed-air",
    "published": true,
    "searchAliases": "Industrial Compressed Air Network Modernization & Capacity Upgrade Imperial Brands Industrial Utilities Compressed Air Systems Capital Project Management Technical Specifications Competitive Tendering Parallel Installation Contractor Management Risk Management Operational Continuity",
    "cover": {
      "file": "industrial-compressed-air-cover.png",
      "x": 50,
      "y": 50,
      "size": "cover",
      "alt": "Illustration : Réseau aérien de distribution d’air comprimé"
    }
  },
  {
    "id": "P16",
    "title": "Modernisation et augmentation de capacité de l’usine de traitement primaire du tabac",
    "location": "Côte d’Ivoire",
    "institution": "Imperial Brands",
    "period": "2018–2022",
    "type": "professional",
    "contribution": "Coordonnateur de projets",
    "domains": [
      "management",
      "industrial"
    ],
    "metric": "4,6 M$ CA",
    "metricLabel": "Programme de modernisation · hausse de capacité de 50 %",
    "description": "Contribution à un important programme de modernisation industrielle en trois phases, comprenant le remplacement des équipements mécaniques, l’automatisation industrielle et l’augmentation de la capacité de production de 8 000 à 12 000 tonnes par an, tout en maintenant la continuité des opérations.",
    "tools": [
      "Gestion de projets d’investissement",
      "Génie industriel",
      "Modernisation d’installations existantes",
      "Automatisation industrielle",
      "Coordination de projets",
      "Contrôle de projets",
      "Gestion des risques",
      "Coordination des entrepreneurs",
      "Gestion de la sécurité",
      "Mise en service",
      "Préparation opérationnelle"
    ],
    "slug": "primary-plant-modernization",
    "published": true,
    "searchAliases": "Primary Tobacco Processing Plant Modernization & Capacity Expansion Imperial Brands Capital Project Management Industrial Engineering Brownfield Modernization Industrial Automation Project Coordination Project Controls Risk Management Contractor Coordination Safety Management Commissioning Operational Readiness",
    "cover": {
      "file": "primary-plant-modernization-cover.png",
      "x": 50,
      "y": 50,
      "size": "cover",
      "alt": "Illustration : Installation industrielle de traitement primaire"
    }
  },
  {
    "id": "P17",
    "title": "Modernisation du réseau industriel de vapeur et de condensats",
    "location": "Côte d’Ivoire",
    "institution": "Imperial Brands",
    "period": "2019",
    "type": "professional",
    "contribution": "Coordonnateur de projets",
    "domains": [
      "management",
      "industrial"
    ],
    "metric": "−30 %",
    "metricLabel": "Consommation absolue de combustible · investissement de 140 000 $ CA",
    "description": "Coordination d’un projet de modernisation des utilités thermiques de 60 millions de FCFA, comprenant le remplacement intégral du réseau de vapeur, l’amélioration de la récupération des condensats et l’installation en parallèle pour maintenir la production. Réduction de 30 % de la consommation absolue de combustible, sans augmentation de la capacité des chaudières existantes.",
    "tools": [
      "Coordination de projets d’investissement",
      "Utilités industrielles",
      "Systèmes de vapeur et de condensats",
      "Efficacité énergétique",
      "Réalisation en site existant",
      "Coordination des entrepreneurs",
      "Mise en service et essais",
      "Analyse de la performance énergétique"
    ],
    "slug": "industrial-steam-condensate",
    "published": true,
    "searchAliases": "Industrial Steam & Condensate Network Modernization Imperial Brands Capital Project Coordination Industrial Utilities Steam & Condensate Systems Energy Efficiency Brownfield Execution Contractor Coordination Commissioning & Testing Energy Performance Analysis",
    "cover": {
      "file": "industrial-steam-condensate-cover.png",
      "x": 50,
      "y": 50,
      "size": "cover",
      "alt": "Illustration : Tuyauterie industrielle isolée de vapeur et de condensats"
    }
  }
];

/* =========================================
   DOMAIN AND PROJECT TYPE LABELS
========================================= */

const domainLabels = {
    environmental: "Génie de l’environnement",
    industrial: "Génie industriel",
    analytics: "Analyse de données et IA",
    management: "Gestion de projets"
};

const typeLabels = {
    academic: "Projet universitaire",
    study: "Étude universitaire appliquée",
    professional: "Expérience professionnelle"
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

        const translated = translatedCaseStudies.has(project.slug);
        const projectLink = project.published

            ? `<a class="case-study-link"
                  href="${translated ? "projects/" : "../projects/"}${project.slug}.html" hreflang="${translated ? "fr-CA" : "en"}">
                  Consulter l’étude de cas${translated ? "" : " (EN)"} →
               </a>`

            : `<span class="case-study-pending">
                  Étude de cas détaillée en préparation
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

        const cover = document.createElement("div");
        cover.className = "pv-photo pv-tile";
        cover.setAttribute("role", "img");
        cover.setAttribute("aria-label", project.cover.alt);
        cover.style.backgroundImage = 'url("../assets/images/projects/' + project.cover.file + '")';
        cover.style.backgroundSize = project.cover.size;
        cover.style.backgroundPosition = project.cover.x + "%" + " " + project.cover.y + "%";
        card.prepend(cover);
        return card;

    }


    /* =====================================
       SEARCH AND FILTER
    ===================================== */

    function renderProjects() {

        const normalize = value => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’\x27]/g, " ").trim();
        const searchTerm = normalize(searchInput.value);

        const selectedType = typeSelect.value;

        const filteredProjects = projects.filter(project => {

            const matchesDomain =
                activeDomain === "all" ||
                project.domains.includes(activeDomain);

            const matchesType =
                selectedType === "all" ||
                project.type === selectedType;

            const searchableText = normalize([

                project.title,
                project.location,
                project.description,
                project.institution,
                project.period,
                project.contribution,
                project.metric,
                project.metricLabel,
                project.searchAliases,
                project.id,
                ...project.tools,
                ...project.domains.map(
                    domain => domainLabels[domain]
                )

            ].join(" "));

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
            `${filteredProjects.length} projet(s) affiché(s) sur ${projects.length}`;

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
        "Ouvrir le menu de navigation"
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
            "Ouvrir le menu de navigation"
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
            isOpen ? "Fermer le menu de navigation" :
                     "Ouvrir le menu de navigation"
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
