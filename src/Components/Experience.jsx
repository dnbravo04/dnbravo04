import React from "react";
import { FaReact, FaNodeJs, FaGitAlt, FaHtml5, FaCss3Alt, FaDatabase } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiFirebase, SiVite, SiFlutter, SiPostman, SiJira, SiTypescript } from "react-icons/si";
import SectionTitle from "./MiniComponents/SectionTitle";
import { useLang, usePick } from "../i18n.jsx";

const EXPERIENCE = {
  es: [
    {
      role: "Asistente de Testing (QA)",
      company: "Sydicol",
      companyUrl: "https://www.sydicol.com.co/",
      period: "Jul 2024 – Actualidad",
      tasks: [
        "QA de un software de gestión clínica (HIS) en migración de escritorio a web",
        "Matrices de casos límite: en un módulo financiero, 73 casos y 35 fallas detectadas (duplicados, negativos y porcentajes > 100 % aceptados, opciones sin permisos)",
        "34 hallazgos en reportes de otro módulo, 3 críticos (saldos que no cuadraban entre reportes)",
        "Validación de módulos migrados contra la versión de escritorio, con reportes de bug reproducibles y evidencia",
        "Acompañamiento de la salida a producción de un cliente: plan del go-live y análisis de causas raíz en 2.252 mensajes de soporte",
        "Catálogo de 2.752 cambios de 539 commits para priorizar pruebas de regresión",
      ],
    },
    {
      role: "Desarrollador de Apps (Proyectos Personales)",
      company: "Freelance / Personal",
      period: "2023 – Presente",
      tasks: [
        "Desarrollo de aplicaciones móviles con Flutter y aplicaciones web con React",
        "Diseño e implementación de interfaces de usuario responsivas y nativas",
        "Gestión de repositorios con Git y GitHub",
        "Deploy en Firebase Hosting y configuración de CI/CD básico",
      ],
    },
  ],
  en: [
    {
      role: "Testing Assistant (QA)",
      company: "Sydicol",
      companyUrl: "https://www.sydicol.com.co/",
      period: "Jul 2024 – Present",
      tasks: [
        "QA for a clinical management system (HIS) migrating from desktop to web",
        "Edge-case test matrices: in a finance module, 73 test cases found 35 defects (duplicates, negative values and percentages > 100 % accepted, options without permission checks)",
        "34 findings in another module's reports, 3 critical (balances that didn't match across reports)",
        "Validation of migrated features against the desktop version, with reproducible bug reports and evidence",
        "Supported a client's go-live: rollout plan and root-cause analysis of 2,252 support messages",
        "Catalogued 2,752 changes from 539 commits to prioritize regression testing",
      ],
    },
    {
      role: "App Developer (Personal Projects)",
      company: "Freelance / Personal",
      period: "2023 – Present",
      tasks: [
        "Mobile apps with Flutter and web apps with React",
        "Responsive and native user interface design and implementation",
        "Repository management with Git and GitHub",
        "Firebase Hosting deployments and basic CI/CD setup",
      ],
    },
  ],
};

const skills = [
  { name: "Postman", icon: SiPostman },
  { name: "Jira", icon: SiJira },
  { name: "Flutter", icon: SiFlutter },
  { name: "React", icon: FaReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Node.js", icon: FaNodeJs },
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3Alt },
  { name: "TailwindCSS", icon: SiTailwindcss },
  { name: "Git", icon: FaGitAlt },
  { name: "Firebase", icon: SiFirebase },
  { name: "Vite", icon: SiVite },
  { name: "SQL", icon: FaDatabase },
];

const EDUCATION = {
  es: [
    { title: "Ingeniería Agrícola (en curso)", institution: "Universidad Nacional de Colombia · 2026 – Actualidad" },
    { title: "Tecnólogo en Análisis y Desarrollo de Software", institution: "SENA · 2021 – 2025" },
    { title: "Bootcamp Desarrollo Web Frontend con React", institution: "Bogotá Institute of Technology · 2023" },
  ],
  en: [
    { title: "Agricultural Engineering (in progress)", institution: "Universidad Nacional de Colombia · 2026 – Present" },
    { title: "Software Analysis and Development Technologist", institution: "SENA · 2021 – 2025" },
    { title: "Frontend Web Development Bootcamp (React)", institution: "Bogotá Institute of Technology · 2023" },
  ],
};

const WORKFLOW = {
  es: [
    { step: "01", title: "Identificación", desc: "Detección y reproducción de bugs en apps móviles y web", icon: "🔍" },
    { step: "02", title: "Documentación", desc: "Casos de prueba detallados, evidencia y reportes claros", icon: "📝" },
    { step: "03", title: "Comunicación", desc: "Coordinación directa con developers para resolución ágil", icon: "💬" },
  ],
  en: [
    { step: "01", title: "Identify", desc: "Find and reproduce bugs in mobile and web apps", icon: "🔍" },
    { step: "02", title: "Document", desc: "Detailed test cases, evidence and clear reports", icon: "📝" },
    { step: "03", title: "Communicate", desc: "Work directly with developers for fast resolution", icon: "💬" },
  ],
};

export const Experience = () => {
  const { lang } = useLang();
  const pick = usePick();
  const experience = EXPERIENCE[lang];
  const education = EDUCATION[lang];
  const workflow = WORKFLOW[lang];
  return (
    <section id="resume" className="py-20 px-4 bg-white relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 bg-screentone"></div>

      <div className="max-w-7xl mx-auto relative">
        <SectionTitle label={pick({ es: "Experiencia", en: "Experience" })} title={pick({ es: "EXPERIENCIA & HABILIDADES", en: "EXPERIENCE & SKILLS" })} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Columna izquierda - 2/3 */}
          <div className="lg:col-span-2 space-y-12">
            {/* Experiencia Laboral */}
            <div>
              <h3 className="font-display text-2xl text-manga-black mb-8 flex items-center gap-3">
                <div className="w-1 h-8 bg-manga-accent-olive"></div>
                {pick({ es: "Experiencia Laboral", en: "Work Experience" })}
              </h3>
              {experience.map((exp, index) => (
                <div key={exp.role} className="bg-white border-2 border-manga-gray-300 p-8 shadow-panel hover:shadow-panel-hover hover:border-manga-black transition-all animate-slide-up mb-6" style={{ animationDelay: `${index * 100}ms` }}>
                  <h4 className="font-display text-xl text-manga-black mb-3">{exp.role}</h4>
                  <p className="font-inter text-manga-gray-700 mb-5">
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-manga-accent-olive hover:underline"
                      >
                        {exp.company}
                      </a>
                    ) : (
                      exp.company
                    )}
                    {" · "}
                    <span className="text-sm text-manga-gray-600">{exp.period}</span>
                  </p>
                  <ul className="space-y-3">
                    {exp.tasks.map((task, i) => (
                      <li key={i} className="font-inter text-sm text-manga-gray-700 flex gap-3 leading-relaxed">
                        <span className="text-manga-accent-olive mt-1">▸</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Educación */}
            <div>
              <h3 className="font-display text-2xl text-manga-black mb-8 flex items-center gap-3">
                <div className="w-1 h-8 bg-manga-accent-olive-light"></div>
                {pick({ es: "Educación", en: "Education" })}
              </h3>
              {education.map((edu, index) => (
                <div key={edu.title} className="bg-white border-2 border-manga-gray-300 p-8 shadow-panel hover:shadow-panel-hover hover:border-manga-black transition-all animate-slide-up mb-6" style={{ animationDelay: `${index * 100}ms` }}>
                  <h4 className="font-inter text-lg font-semibold text-manga-black mb-2">{edu.title}</h4>
                  <p className="font-inter text-sm text-manga-gray-700">{edu.institution}</p>
                </div>
              ))}
            </div>

            {/* MI WORKFLOW DE TESTING */}
            <div className="bg-manga-black p-8 md:p-12 border-t-4 border-manga-accent-olive relative">
              <h3 className="font-display text-3xl md:text-4xl text-white mb-10 text-center">
                {pick({ es: "MI WORKFLOW DE TESTING", en: "MY TESTING WORKFLOW" })}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {workflow.map((item, index) => (
                  <div key={item.step} className="relative bg-white p-6 shadow-manga-lg animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                    <div className="text-center">
                      <div className="text-5xl mb-4">{item.icon}</div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-manga-accent-olive text-white font-inter text-xs font-bold tracking-wider mb-3">
                        <div className="w-1.5 h-1.5 bg-white"></div>
                        {pick({ es: "PASO", en: "STEP" })} {item.step}
                      </div>
                      <h4 className="font-display text-xl text-manga-black mb-2">
                        {item.title.toUpperCase()}
                      </h4>
                      <p className="font-inter text-sm text-manga-gray-700 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    {index < workflow.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                        <svg className="w-8 h-8 text-manga-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Columna derecha - 1/3 */}
          <div>
            <h3 className="font-display text-2xl text-manga-black mb-6 flex items-center gap-3">
              <div className="w-1 h-8 bg-manga-accent-olive"></div>
              {pick({ es: "Habilidades", en: "Skills" })}
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-2 bg-white border-2 border-manga-gray-300 px-3 py-2 animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                  title={skill.name}
                >
                  <skill.icon className="text-lg text-manga-accent-olive flex-shrink-0" aria-hidden="true" />
                  <span className="font-inter text-xs font-medium text-manga-gray-700">{skill.name}</span>
                </div>
              ))}
            </div>

            {/* Descargar CV (español e inglés) */}
            <div className={`flex gap-3 ${lang === "en" ? "flex-col-reverse" : "flex-col"}`}>
              <a
                href="/cv-diego-bravo.pdf"
                download="CV_QA_Diego_Bravo_ES.pdf"
                className="flex items-center justify-center gap-2 bg-manga-black text-white px-4 py-4 font-inter font-semibold border-b-4 border-manga-gray-900 hover:border-manga-accent-olive transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Descargar CV (Español)
              </a>
              <a
                href="/resume-diego-bravo-en.pdf"
                download="Resume_QA_Diego_Bravo_EN.pdf"
                lang="en"
                className="flex items-center justify-center gap-2 bg-white text-manga-black px-4 py-4 font-inter font-semibold border-2 border-manga-black border-b-4 hover:border-manga-accent-olive transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download Resume (English)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
