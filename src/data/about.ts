import type { LocalizedText } from "@/i18n/ui";

export interface ToolkitCategory {
  name: string;
  items: string[];
}

export interface AboutData {
  headingStart: LocalizedText;
  headingAccent: LocalizedText;
  label: LocalizedText;
  bio: LocalizedText;
  toolkit: ToolkitCategory[];
}

export const about: AboutData = {
  headingStart: {
    en: "How I",
    es: "Cómo",
  },
  headingAccent: {
    en: "work.",
    es: "trabajo.",
  },

  label: {
    en: "About me",
    es: "Sobre mí",
  },
  bio: {
    en: "I'm a web developer focused on building responsive, accessible, and polished interfaces. I enjoy translating ideas into clear, intuitive experiences and making thoughtful technical decisions that keep products maintainable as they grow. My background is primarily in frontend development, and I'm continuing to expand into backend technologies to build more complete products.",
    es: "Soy una desarrolladora web enfocada en construir interfaces responsivas, accesibles y pulidas. Disfruto traducir ideas en experiencias claras e intuitivas, y tomar decisiones técnicas cuidadosas que mantengan los productos sostenibles a medida que crecen. Mi experiencia se centra principalmente en el desarrollo frontend, y continúo expandiéndome hacia tecnologías backend para construir productos más completos.",
  },

  toolkit: [
    {
      name: "Frontend",
      items: ["React", "TypeScript", "Astro", "Tailwind CSS"],
    },
    {
      name: "Data & APIs",
      items: ["TanStack Query", "REST APIs"],
    },
    {
      name: "Backend",
      items: ["Node.js", "Express"],
    },
    {
      name: "AI Tools",
      items: ["Opencode", "Claude Code", "Codex"],
    },
  ],
};
