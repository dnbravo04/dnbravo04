import React, { createContext, useContext, useEffect, useState } from "react";

// Idioma del sitio: ?lang=en|es en la URL > elección guardada > idioma del navegador
const LanguageContext = createContext({ lang: "es", setLang: () => {} });

const META = {
  es: {
    title: "Diego Bravo Arias | QA Analyst — Portafolio",
    description:
      "Diego Bravo Arias — QA Analyst con más de 2 años probando software de salud: pruebas funcionales, de regresión y de API. Automatización con Playwright y Postman/Newman.",
  },
  en: {
    title: "Diego Bravo Arias | QA Analyst — Portfolio",
    description:
      "Diego Bravo Arias — QA Analyst with 2+ years testing healthcare software: functional, regression and API testing. Test automation with Playwright and Postman/Newman.",
  },
};

function initialLang() {
  if (typeof window === "undefined") return "es";
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl === "es" || fromUrl === "en") return fromUrl;
  const saved = window.localStorage.getItem("lang");
  if (saved === "es" || saved === "en") return saved;
  return navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", META[lang].description);
    window.localStorage.setItem("lang", lang);
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export const useLang = () => useContext(LanguageContext);

// Elige el texto del idioma activo: pick({ es: "...", en: "..." })
export function usePick() {
  const { lang } = useLang();
  return (obj) => obj[lang];
}
