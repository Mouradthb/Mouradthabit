export const profile = {
  name: "Mourad Thabit",
  title: "Product Builder",
  subtitle: "Workflow Automation & SaaS Solutions",
  location: "Casablanca, Morocco",
  phone: "+212 657072284",
  email: "mouradthb@gmail.com",
  linkedin: "https://linkedin.com/in/mouradthabit",
  github: "https://github.com/Mouradthb",
  portfolio: "https://mouradthabit.vercel.app",
  summary:
    "Digital Solutions Specialist with experience designing, developing, and deploying end-to-end digital solutions. Skilled at transforming business requirements into scalable applications by combining full-stack development, artificial intelligence, automation, and user-centered design to improve operational efficiency.",
};

export const experiences = [
  {
    role: "Chargé IT et Conformité",
    company: "NBDI Consulting",
    period: "Mai 2024 - Aujourd'hui",
    bullets: [
      "Conception et livraison de solutions digitales end-to-end, en traduisant des besoins métier en applications web et outils d'automatisation.",
      "Construction et amélioration continue d'un LMS (dashboards par rôle, authentification, certificats, CMS, paiement intégré).",
      "Développement d'une plateforme IA de comparaison de devis (React, FastAPI, OpenAI API) pour automatiser l'analyse de PDF.",
      "Automatisation de workflows métier et de reporting via Python et Excel VBA.",
      "Intégration d'APIs REST, bases de données et services d'authentification tiers.",
      "Design d'interfaces intuitives et optimisation des parcours utilisateurs.",
      "Déploiement, hébergement, tests et amélioration continue en production.",
    ],
  },
  {
    role: "Freelance",
    company: "Alleco Solutions",
    period: "Mars 2024",
    bullets: [
      "Conception et développement d'un site web responsive multi-pages (accueil, contact, blog) en HTML/CSS/JavaScript, déployé sur Vercel.",
    ],
  },
];

export const projects = [
  {
    title: "AI Quotation Comparison Platform",
    description:
      "Plateforme propulsée par l'IA pour automatiser l'analyse et la comparaison de devis PDF.",
    stack: ["React", "FastAPI", "OpenAI API"],
    githubUrl: null,
    demoUrl: null,
    isPrivate: true,
  },
  {
    title: "LMS — Learning Management System",
    description:
      "Système de gestion de formation avec dashboards par rôle, authentification, certificats, CMS et paiement intégré.",
    stack: ["React", "Supabase", "REST APIs"],
    githubUrl: null,
    demoUrl: null,
    isPrivate: true,
  },
  {
    title: "Tramauto — PPPT Automation",
    description:
      "Outil d'automatisation Excel VBA pour fiabiliser et accélérer des process métier répétitifs.",
    stack: ["VBA", "Excel"],
    githubUrl: "https://github.com/Mouradthb/Tramauto",
    demoUrl: null,
    isPrivate: false,
  },
  {
    title: "Site Vitrine — Alleco Solutions",
    description:
      "Site multi-pages responsive pour un client (accueil, contact, blog), déployé sur Vercel.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    githubUrl: null,
    demoUrl: null,
    isPrivate: true,
  },
];

export const skills = {
  languages: ["C", "JavaScript", "VBA", "SQL", "HTML", "CSS", "Python"],
  frameworks: ["React", "FastAPI", "Tailwind CSS", "REST APIs", "OpenAI API", "Supabase"],
  tools: ["Git", "Vercel", "Hostinger", "Postman", "Excel", "Power Query", "Figma", "AI-assisted development"],
  softSkills: ["Team Collaboration", "Effective Communication", "Problem-Solving", "Critical Thinking"],
};

export const education = [
  { school: "UM6P 1337 Coding School", degree: "Information Technology Architecture", location: "Khouribga, Morocco", period: "Sep 2022 – Dec 2024" },
  { school: "Université Hassan II", degree: "Professional Bachelor's Degree in Solar & Wind Energy", location: "Casablanca", period: "Sep 2018 – Juin 2022" },
  { school: "Centre des classes préparatoires du BTS", degree: "Electromechanical and Automated Systems", location: "Settat", period: "Sep 2014 – Juin 2017" },
];
