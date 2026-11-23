export const languages = {
  en: "English",
  es: "Español",
} as const;

export const defaultLang = "en";

export const ui = {
  en: {
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.work": "Work",
    "nav.contact": "Contact",
    "nav.theme": "Toggle light/dark theme",

    "hero.role": "Software Engineer · Web Developer",
    "hero.heading":
      "I build thoughtful, accessible, and high-performance web experiences.",
    "hero.description":
      "My work focuses on turning ideas and designs into polished interfaces, integrating APIs and content systems, and keeping the codebase clear and maintainable as products grow.",
    "hero.ctaWork": "View my work",
    "hero.ctaContact": "Contact me",

    "about.label": "About",
    "about.heading": "I build with clarity, care, and attention to detail.",

    "experience.label": "Experience",

    "work.label": "Selected work",

    "contact.label": "Contact",
    "contact.heading": "Let's talk.",
    "contact.description":
      "If you're hiring, collaborating, or just want to connect, I'd be happy to hear from you.",
    "contact.emailCta": "Send me an email",

    "footer.role": "Software Engineer · Web Developer",
    "footer.tagline": "Built with Astro & TypeScript",

    "layout.title": "Celeste Evora - Portfolio",
    "layout.description":
      "Portfolio of Celeste Evora — Web Developer specializing in accessible, high-performance web experiences.",
  },

  es: {
    "nav.about": "Sobre mí",
    "nav.experience": "Experiencia",
    "nav.work": "Proyectos",
    "nav.contact": "Contacto",
    "nav.theme": "Cambiar tema claro/oscuro",

    "hero.role": "Ingeniera de Software · Desarrolladora Web",
    "hero.heading":
      "Creo experiencias web accesibles, de alto rendimiento y bien pensadas.",
    "hero.description":
      "Mi trabajo se centra en convertir ideas y diseños en interfaces pulidas, integrar APIs y sistemas de contenido, y mantener el código claro y sostenible a medida que los productos crecen.",
    "hero.ctaWork": "Ver proyectos",
    "hero.ctaContact": "Contáctame",

    "about.label": "Sobre mí",
    "about.heading": "Construyo con claridad, cuidado y atención al detalle.",

    "experience.label": "Experiencia",

    "work.label": "Proyectos seleccionados",

    "contact.label": "Contacto",
    "contact.heading": "Hablemos.",
    "contact.description":
      "Si estás contratando, colaborando o simplemente quieres conectar, me encantaría saber de ti.",
    "contact.emailCta": "Envíame un correo",

    "footer.role": "Software Engineer · Web Developer",
    "footer.tagline": "Construido con Astro y TypeScript",

    "layout.title": "Celeste Evora - Portafolio",
    "layout.description":
      "Portafolio de Celeste Evora — Desarrolladora Web especializada en experiencias web accesibles y de alto rendimiento.",
  },
} as const;

export type Lang = keyof typeof ui;
export type LocalizedText = Record<Lang, string>;
