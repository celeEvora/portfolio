import type { LocalizedText } from "@/i18n/ui";
import projectOne from "@/assets/img/ilfe-website.png";
import projectTwo from "@/assets/img/hotel-website.png";
import projectThree from "@/assets/img/ilfe-website.png";

export interface Project {
  image: ImageMetadata;
  title: string;
  description: LocalizedText;
  stack: string[];
  role: LocalizedText;
  href?: string;
  github?: string;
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
  },

  {
    image: projectTwo,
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
  },

  {
    image: projectThree,

    title: "Pre-Credit Application Platform",

    description: {
      en: "Frontend for a pre-credit application platform that guided users through authentication and financial application flows. I was responsible for implementing the complete client-side interface from provided requirements and designs.",
      es: "Frontend para una plataforma de solicitudes de precrédito que guiaba a los usuarios a través de autenticación y flujos de solicitud financiera. Fui responsable de implementar toda la interfaz del lado del cliente a partir de requerimientos y diseños proporcionados.",
    },

    role: {
      en: "Client project — Frontend Development",
      es: "Proyecto de cliente — Desarrollo Frontend",
    },
    stack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "TanStack Router",
      "Tailwind CSS",
    ],
  },

  {
    title: "VibeMatch",

    image: projectThree,

    description: {
      en: "Full-stack mobile dating app built around profile discovery, mutual matches and real-time messaging. I developed both the mobile experience and backend, including authentication, data persistence and WebSocket-based chat.",
      es: "Aplicación móvil full-stack de citas basada en descubrimiento de perfiles, matches mutuos y mensajería en tiempo real. Desarrollé tanto la experiencia móvil como el backend, incluyendo autenticación, persistencia de datos y chat mediante WebSockets.",
    },

    role: {
      en: "Full-Stack Development",
      es: "Desarrollo Full Stack",
    },

    stack: ["React Native", "Node.js", "PostgreSQL", "WebSockets"],

    github: "https://github.com/celeEvora/vibematch",
  },
];
