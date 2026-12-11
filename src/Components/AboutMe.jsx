import React from "react";
import violin from "/violin.jpg";
import guitarra from "/guitarra.jpg";
import atardecer from "/imagen atardecer.jpg";
import SectionTitle from "./MiniComponents/SectionTitle";
import { useLang, usePick } from "../i18n.jsx";

const PHOTOS = {
  es: [
    { src: violin, alt: "Diego Bravo tocando el violín", label: "Violín" },
    { src: guitarra, alt: "Diego Bravo tocando la guitarra", label: "Guitarra" },
    { src: atardecer, alt: "Atardecer fotografiado por Diego Bravo", label: "Atardecer" },
  ],
  en: [
    { src: violin, alt: "Diego Bravo playing the violin", label: "Violin" },
    { src: guitarra, alt: "Diego Bravo playing the guitar", label: "Guitar" },
    { src: atardecer, alt: "Sunset photographed by Diego Bravo", label: "Sunset" },
  ],
};

const INTERESTS = {
  es: [
    { icon: "🎵", text: "Canto" },
    { icon: "📸", text: "Fotografía" },
    { icon: "💻", text: "Tecnología" },
    { icon: "🎮", text: "Gaming" },
  ],
  en: [
    { icon: "🎵", text: "Singing" },
    { icon: "📸", text: "Photography" },
    { icon: "💻", text: "Technology" },
    { icon: "🎮", text: "Gaming" },
  ],
};

export const AboutMe = () => {
  const { lang } = useLang();
  const pick = usePick();
  const photos = PHOTOS[lang];
  const interests = INTERESTS[lang];
  return (
    <section
      id="about"
      className="py-20 px-4 bg-white relative overflow-hidden"
    >
      {/* Subtle screentone — una sola vez, sin opacity redundante */}
      <div className="absolute inset-0 bg-screentone"></div>

      <div className="max-w-7xl mx-auto relative">
        <SectionTitle label={pick({ es: "Sobre mí", en: "About me" })} title={pick({ es: "UN POCO SOBRE MÍ", en: "A LITTLE ABOUT ME" })} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Fotos — layout asimétrico con violín dominante */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 animate-slide-in-left">
            {photos.map((photo, index) => {
              const isViolin = index === 0;
              return (
                <div
                  key={index}
                  className={`bg-white border-2 border-manga-black p-3 shadow-panel hover:shadow-panel-hover transition-all ${
                    isViolin ? 'lg:row-span-2 lg:h-full flex flex-col' : ''
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {isViolin ? (
                    <>
                      <div className="flex-1 overflow-hidden">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-full h-full object-cover grayscale-[30%]"
                          loading="lazy"
                        />
                      </div>
                      <p className="font-inter text-xs font-semibold text-center mt-3 text-manga-gray-700 flex-shrink-0">
                        {photo.label}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-full h-full object-cover grayscale-[30%]"
                          loading="lazy"
                        />
                      </div>
                      <p className="font-inter text-xs font-semibold text-center mt-3 text-manga-gray-700">
                        {photo.label}
                      </p>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {/* Texto — jerarquía visual diferenciada entre paneles */}
          <div className="space-y-8 animate-slide-in-right">
            {/* Panel principal — más prominente: borde completo + fondo sutil */}
            <div className="bg-manga-gray-50 border-2 border-manga-black p-8 shadow-panel">
              <p className="font-inter text-xl text-manga-gray-800 leading-relaxed">
                {lang === "es" ? "Soy" : "I'm a"}{" "}
                <span className="font-semibold text-manga-black">
                  QA Analyst
                </span>{" "}
                {pick({
                  es: "con más de 2 años probando software clínico: diseño casos límite, reporto bugs reproducibles y valido migraciones de escritorio a web. Tecnólogo en Análisis y Desarrollo de Software (SENA).",
                  en: "with 2+ years testing clinical software: I design edge-case tests, write reproducible bug reports and validate desktop-to-web migrations. Software Analysis and Development Technologist (SENA).",
                })}
              </p>
            </div>

            {/* Panel secundario — border-l, menos peso visual */}
            <div className="border-l-4 border-manga-accent-olive pl-8 py-2">
              <p className="font-inter text-lg text-manga-gray-700 leading-relaxed">
                {pick({ es: "También curso", en: "I'm also studying" })}{" "}
                <span className="font-semibold text-manga-black">
                  {pick({ es: "Ingeniería Agrícola", en: "Agricultural Engineering" })}
                </span>{" "}
                {pick({
                  es: "en la Universidad Nacional de Colombia 🌱 — perspectiva interdisciplinaria para resolver problemas complejos.",
                  en: "at Universidad Nacional de Colombia 🌱 — an interdisciplinary lens for solving complex problems.",
                })}
              </p>
            </div>

            {/* Panel terciario — el más discreto, solo texto */}
            <div className="border-l-4 border-manga-accent-blue pl-8 py-2">
              <p className="font-inter text-lg text-manga-gray-600 leading-relaxed">
                {pick({ es: "Vengo del desarrollo con", en: "I come from development with" })}{" "}
                <span className="font-semibold text-manga-accent-olive">
                  Flutter
                </span>{" "}
                {pick({ es: "y", en: "and" })}{" "}
                <span className="font-semibold text-manga-accent-blue">
                  React
                </span>
                {pick({
                  es: ": entiendo el código detrás de cada falla y automatizo pruebas de API (Postman + Newman) y end-to-end (Playwright) en CI.",
                  en: ": I understand the code behind each bug and automate API (Postman + Newman) and end-to-end (Playwright) tests in CI.",
                })}
              </p>
            </div>

            {/* Badges — sin hover porque no son interactivos */}
            <div className="flex flex-wrap gap-4" role="list" aria-label={pick({ es: "Intereses personales", en: "Personal interests" })}>
              {interests.map((interest, index) => (
                <div
                  key={index}
                  role="listitem"
                  className="flex items-center gap-2 bg-white border-2 border-manga-gray-300 px-5 py-3"
                >
                  <span className="text-xl" aria-hidden="true">{interest.icon}</span>
                  <span className="font-inter text-sm font-medium text-manga-gray-700">
                    {interest.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};