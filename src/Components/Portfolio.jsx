import React from "react";
import project1 from "/territory-run.webp";
import project2 from "/academia-ukelele.webp";
import project3 from "/PlantyLink.webp";
import SectionTitle from "./MiniComponents/SectionTitle";
import { usePick } from "../i18n.jsx";

// Cada texto puede ser un string o { es, en }
const qaProjects = [
  {
    title: { es: "Pruebas de API · Restful Booker", en: "API Testing · Restful Booker" },
    problem: {
      es: "Una API de reservas sin validaciones: ¿qué pasa con fechas invertidas, precios negativos o sin token?",
      en: "A booking API without validations: what happens with reversed dates, negative prices or no token?",
    },
    solution: {
      es: "Suite en Postman que corre con Newman en GitHub Actions: CRUD encadenado, contrato con JSON Schema, seguridad y pruebas con datos desde CSV. 50 verificaciones y 7 defectos reportados.",
      en: "Postman suite running with Newman in GitHub Actions: chained CRUD, JSON Schema contract checks, security and CSV data-driven tests. 50 assertions and 7 defects reported.",
    },
    stack: ["Postman", "Newman", "GitHub Actions", "7 bugs"],
    link: "https://github.com/dnbravo04/api-testing-postman",
  },
  {
    title: { es: "Pruebas E2E · Sauce Demo", en: "E2E Testing · Sauce Demo" },
    problem: {
      es: "Una tienda en línea donde un usuario no puede terminar la compra y nadie lo ha detectado",
      en: "An online store where a user can't complete checkout and nobody has noticed",
    },
    solution: {
      es: "22 casos end-to-end con Playwright y TypeScript (Page Object Model) en Chrome, Firefox y móvil. 4 defectos reportados, uno crítico que bloquea el checkout.",
      en: "22 end-to-end tests with Playwright and TypeScript (Page Object Model) on Chrome, Firefox and mobile. 4 defects reported, one critical that blocks checkout.",
    },
    stack: ["Playwright", "TypeScript", "CI", "4 bugs"],
    link: "https://github.com/dnbravo04/e2e-playwright",
  },
];

const projects = [
  {
    image: project1,
    title: "Territory Run",
    problem: { es: "Falta de motivación y gamificación en el running diario", en: "Lack of motivation and gamification in everyday running" },
    solution: {
      es: "App móvil que gamifica las carreras permitiendo conquistar territorios de la ciudad, con mapas interactivos, estadísticas en tiempo real y sistema de logros",
      en: "Mobile app that gamifies runs by letting you conquer city territories, with interactive maps, real-time stats and achievements",
    },
    stack: ["Flutter", "Firebase", "Google Maps", "Riverpod"],
    link: "https://territory-run.netlify.app/",
  },
  {
    image: project2,
    title: "Academia Ukelele",
    problem: {
      es: "Una academia de música en Bogotá necesitaba presencia digital para gestionar clases, instrumentos y estudiantes de forma centralizada",
      en: "A music academy in Bogotá needed a digital presence to manage classes, instruments and students in one place",
    },
    solution: {
      es: "Plataforma web con React y Firebase: autenticación, gestión de clases para múltiples instrumentos, reservas y sitio institucional. Proyecto propio con usuarios reales en producción",
      en: "Web platform with React and Firebase: authentication, class management for multiple instruments, bookings and a public site. Own project with real users in production",
    },
    stack: ["React", "Firebase", "TailwindCSS"],
    link: "https://academiaukelele-e89ae.web.app/",
  },
  {
    image: project3,
    title: "PlantyLink",
    problem: {
      es: "Falta de herramientas accesibles para monitorear parámetros críticos en cultivos hidropónicos domésticos e institucionales",
      en: "No affordable tools to monitor critical parameters in home and institutional hydroponic crops",
    },
    solution: {
      es: "App móvil vinculada por NFC a un ESP32 para monitorear pH, temperatura y niveles del tanque, y controlar riego y fertilización. 71 pruebas automatizadas (unitarias y de widgets).",
      en: "Mobile app paired over NFC with an ESP32 to monitor pH, temperature and tank levels, and control watering and fertilizing. 71 automated tests (unit and widget).",
    },
    stack: ["Flutter", "Firebase", "IoT", { es: "71 pruebas", en: "71 tests" }],
    link: "https://plantylink.netlify.app/",
  },
];

export const Portfolio = () => {
  const pick = usePick();
  const t = (v) => (v && typeof v === "object" ? pick(v) : v);
  return (
    <section id="projects" className="py-20 px-4 bg-manga-gray-100 relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 bg-halftone"></div>

      <div className="max-w-7xl mx-auto relative">
        <SectionTitle label="Portfolio" title={pick({ es: "MIS PROYECTOS", en: "MY PROJECTS" })} />

        {/* Proyectos de QA: van primero porque son la evidencia principal para el rol */}
        <h3 className="font-display text-xl text-manga-black mb-6 border-l-4 border-manga-accent-olive pl-3">
          {pick({ es: "PROYECTOS DE QA Y AUTOMATIZACIÓN", en: "QA & TEST AUTOMATION PROJECTS" })}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {qaProjects.map((project, index) => (
            <a
              key={t(project.title)}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-white border-2 border-manga-gray-300 p-8 shadow-panel hover:shadow-panel-hover hover:border-manga-black transition-all animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h4 className="font-display text-2xl text-manga-black mb-5 group-hover:text-manga-accent-olive transition-colors">
                {t(project.title).toUpperCase()}
              </h4>
              <div className="space-y-4 mb-5">
                <div className="border-l-2 border-manga-accent-olive pl-4">
                  <p className="font-inter text-xs font-semibold text-manga-gray-600 mb-2 uppercase tracking-wider">{pick({ es: "Reto", en: "Challenge" })}</p>
                  <p className="font-inter text-sm text-manga-gray-800 leading-relaxed">{t(project.problem)}</p>
                </div>
                <div className="border-l-2 border-manga-accent-olive-light pl-4">
                  <p className="font-inter text-xs font-semibold text-manga-gray-600 mb-2 uppercase tracking-wider">{pick({ es: "Qué hice", en: "What I did" })}</p>
                  <p className="font-inter text-sm text-manga-gray-800 leading-relaxed">{t(project.solution)}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.stack.map((tech) => (
                  <span key={t(tech)} className="bg-manga-gray-100 border border-manga-gray-300 px-4 py-2 font-inter text-xs font-medium text-manga-gray-700">
                    {t(tech)}
                  </span>
                ))}
              </div>
              <span className="text-manga-accent-olive font-inter text-sm font-semibold">{pick({ es: "Ver en GitHub →", en: "View on GitHub →" })}</span>
            </a>
          ))}
        </div>

        <h3 className="font-display text-xl text-manga-black mb-6 border-l-4 border-manga-accent-olive pl-3">
          {pick({ es: "DESARROLLO", en: "DEVELOPMENT" })}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={t(project.title)}
              className={`group bg-white border-2 border-manga-gray-300 overflow-hidden shadow-panel hover:shadow-panel-hover hover:border-manga-black transition-all animate-slide-up ${!project.prototype ? 'cursor-pointer' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => !project.prototype && window.open(project.link, '_blank', 'noopener,noreferrer')}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-56 bg-manga-gray-100">
                <img
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  src={project.image}
                  alt={`${pick({ es: "Captura del proyecto", en: "Screenshot of" })} ${t(project.title)}`}
                  loading="lazy"
                />
              </div>

              <div className="p-8">
                {/* Title */}
                <h3 className="font-display text-2xl text-manga-black mb-5 group-hover:text-manga-accent-olive transition-colors">
                  {t(project.title).toUpperCase()}
                </h3>
                
                {/* Problem & Solution */}
                <div className="space-y-4 mb-5">
                  <div className="border-l-2 border-manga-accent-olive pl-4">
                    <p className="font-inter text-xs font-semibold text-manga-gray-600 mb-2 uppercase tracking-wider">{pick({ es: "Problema", en: "Problem" })}</p>
                    <p className="font-inter text-sm text-manga-gray-800 leading-relaxed">
                      {t(project.problem)}
                    </p>
                  </div>
                  <div className="border-l-2 border-manga-accent-olive-light pl-4">
                    <p className="font-inter text-xs font-semibold text-manga-gray-600 mb-2 uppercase tracking-wider">{pick({ es: "Solución", en: "Solution" })}</p>
                    <p className="font-inter text-sm text-manga-gray-800 leading-relaxed">
                      {t(project.solution)}
                    </p>
                  </div>
                </div>

                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.stack.map((tech) => (
                    <span
                      key={t(tech)}
                      className="bg-manga-gray-100 border border-manga-gray-300 px-4 py-2 font-inter text-xs font-medium text-manga-gray-700"
                    >
                      {t(tech)}
                    </span>
                  ))}
                </div>

                {/* View project link */}
                <div className="flex items-center gap-2 text-manga-accent-olive font-inter text-sm font-semibold group-hover:gap-3 transition-all">
                  <span>{project.prototype ? pick({ es: 'En desarrollo', en: 'In progress' }) : pick({ es: 'Ver proyecto', en: 'View project' })}</span>
                  {!project.prototype && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
