import type { LocalizedText } from "@/i18n/ui";
import projectOne from "@/assets/img/ilfe-website.png";
import projectTwo from "@/assets/img/hotel-website.png";

export interface Project {
  image: ImageMetadata;
  alt: LocalizedText;
  title: string;
  description: LocalizedText;
  stack: string[];
  role: LocalizedText;
  href?: string;
  github?: string;
  hrefAria: LocalizedText;
}

export interface ProjectIntro {
  heading: LocalizedText;
  label: LocalizedText;
  githubLabel: LocalizedText;
  linkLabel: LocalizedText;
}

export const projectsIntro: ProjectIntro = {
  heading: {
    en: "Projects",
    es: "Proyectos",
  },
  label: {
    en: "A bit of what I do",
    es: "Un poco de lo que hago",
  },
  githubLabel: {
    en: "Code",
    es: "Código",
  },
  linkLabel: {
    en: "Visit",
    es: "Visitar",
  },
};

export const projects: Project[] = [
  {
    image: projectOne,
    alt: {
      en: "Screenshot of the ILFE website homepage",
      es: "Captura de pantalla del sitio web de ILFE",
    },
    title: "ILFE Website",

    description: {
      en: 'Official website for Iglesia Luterana "Fe y Esperanza", designed and developed from end to end. The site presents the organization, its work and community, with dynamic blog and events content managed through CMS.',
      es: 'Sitio web oficial de la Iglesia Luterana "Fe y Esperanza", diseñado y desarrollado de principio a fin. El sitio presenta la organización, su trabajo y comunidad, con contenido dinámico de blog y eventos administrado mediante CMS.',
    },

    role: {
      en: "Design & Development",
      es: "Diseño y desarrollo",
    },

    stack: ["Astro", "TypeScript", "Tailwind CSS", "Sanity CMS"],

    href: "https://ilfe-website.pages.dev/",
    hrefAria: {
      en: "Visit the ILFE website",
      es: "Visitar el sitio web de ILFE",
    },
  },

  {
    image: projectTwo,
    alt: {
      en: "Screenshot of the Hotel San José Matagalpa booking platform",
      es: "Captura de pantalla de la plataforma de reservas del Hotel San José Matagalpa",
    },
    title: "Hotel San José Matagalpa",

    description: {
      en: "Frontend development for a hotel booking platform where guests can explore rooms, manage their account and make reservations online. I implemented the responsive user interface based on provided designs.",
      es: "Desarrollo frontend para una plataforma de reservas de hotel donde los huéspedes pueden explorar habitaciones, gestionar su cuenta y realizar reservaciones en línea. Implementé la interfaz responsiva a partir de diseños proporcionados.",
    },

    role: {
      en: "Frontend Development",
      es: "Desarrollo Frontend",
    },

    stack: ["React", "TypeScript", "Tailwind CSS", "React Router", "SWR"],

    href: "https://hotelsanjosematagalpa.com/",
    hrefAria: {
      en: "Visit the Hotel San José Matagalpa website",
      es: "Visitar el sitio web del Hotel San José Matagalpa",
    },
  },
];
