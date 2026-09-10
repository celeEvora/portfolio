import type { LocalizedText } from "@/i18n/ui";

export type FocusItem = string | LocalizedText;

export interface Experience {
  role: string;
  org: string;
  meta: string;
  focus: FocusItem[];
}

export interface ExperienceIntro {
  headingStart: LocalizedText;
  headingAccent: LocalizedText;
  label: LocalizedText;
}

export const experienceIntro: ExperienceIntro = {
  headingStart: {
    en: "Where I've",
    es: "Donde he",
  },
  headingAccent: {
    en: "worked.",
    es: "trabajado.",
  },
  label: {
    en: "Experience",
    es: "Experiencia",
  },
};

export const experiences: Experience[] = [
  {
    role: "Freelance Web Developer",
    org: "Independent",
    meta: "Remote · Aug 2026 — Present",
    focus: [
      {
        en: "Responsive corporate websites",
        es: "Sitios web corporativos responsivos",
      },
      "Astro",
      "Sanity CMS",
      "Performance",
      "Accessibility",
      {
        en: "Client collaboration",
        es: "Colaboración con clientes",
      },
    ],
  },
  {
    role: "Frontend Developer",
    org: "MCSystems · Freelance Contract",
    meta: "Remote · Sep 2025 — Nov 2025",
    focus: [
      {
        en: "Customer-facing fintech platform",
        es: "Plataforma fintech orientada al cliente",
      },
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      {
        en: "Backend API integrations",
        es: "Integraciones con APIs backend",
      },
      {
        en: "User accounts",
        es: "Cuentas de usuario",
      },
      {
        en: "Pre-credit application workflows",
        es: "Flujos de solicitud de pre-crédito",
      },
    ],
  },
  {
    role: "Web Developer",
    org: "All-Win Solutions",
    meta: "Remote · Jul 2024 — Oct 2025",
    focus: [
      {
        en: "Reusable frontend services",
        es: "Servicios frontend reutilizables",
      },
      {
        en: "Dynamic UI components",
        es: "Componentes de UI dinámicos",
      },
      "React",
      "TypeScript",
      "Tailwind CSS",
      {
        en: "Backend API integrations",
        es: "Integraciones con APIs backend",
      },
      "Agile / Scrum",
      {
        en: "Code reviews",
        es: "Revisiones de código",
      },
    ],
  },
  {
    role: "Teaching Assistant — Web Development",
    org: "Keiser University",
    meta: "Jan 2024 — Dec 2024",
    focus: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      {
        en: "Learning materials",
        es: "Materiales de aprendizaje",
      },
      {
        en: "Student mentoring",
        es: "Mentoría a estudiantes",
      },
    ],
  },
];
