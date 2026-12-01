import { PORTFOLIO_DATA } from "@/data/portfolio";
import type { ToolName, ToolResultPayload } from "@/types/portfolio";

export interface OpenAIToolDefinition {
  type: "function";
  function: {
    name: ToolName;
    description: string;
    parameters: {
      type: "object";
      properties: Record<string, unknown>;
      required?: string[];
    };
  };
}

export const PORTFOLIO_TOOLS: OpenAIToolDefinition[] = [
  {
    type: "function",
    function: {
      name: "show_projects",
      description:
        "Menampilkan daftar project portofolio dalam bentuk kartu visual lengkap (thumbnail, judul, deskripsi, tech stack, dan link). Gunakan tool ini kapan pun pengunjung menanyakan project, karya, atau portofolio.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description:
              "Kata kunci opsional untuk memfilter project berdasarkan judul, kategori, atau deskripsi.",
          },
          tech: {
            type: "string",
            description:
              "Filter opsional berdasarkan teknologi/stack tertentu (mis. Next.js, Python, AI, React).",
          },
          featuredOnly: {
            type: "boolean",
            description: "Jika true, hanya tampilkan project unggulan.",
          },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "show_education",
      description:
        "Menampilkan timeline riwayat pendidikan formal dan program intensif dalam bentuk visual.",
      parameters: {
        type: "object",
        properties: {},
      },
    },
  },
  {
    type: "function",
    function: {
      name: "show_certificates",
      description:
        "Menampilkan kartu sertifikat, lisensi, dan kredensial profesional.",
      parameters: {
        type: "object",
        properties: {
          topic: {
            type: "string",
            description:
              "Topik opsional untuk memfilter sertifikat (mis. AWS, Cloud, AI, React).",
          },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "show_experience",
      description:
        "Menampilkan riwayat pengalaman kerja, peran, perusahaan, pencapaian, dan tech stack yang digunakan.",
      parameters: {
        type: "object",
        properties: {},
      },
    },
  },
  {
    type: "function",
    function: {
      name: "show_skills",
      description:
        "Menampilkan matriks keahlian teknis dan tech stack berdasarkan kategori.",
      parameters: {
        type: "object",
        properties: {
          category: {
            type: "string",
            description:
              "Kategori opsional (frontend, backend, ai, devops) untuk memfilter skill.",
          },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "show_contact",
      description:
        "Menampilkan kartu kontak, email, sosial media, ketersediaan kerja, dan tombol download CV.",
      parameters: {
        type: "object",
        properties: {},
      },
    },
  },
];

export function executePortfolioTool(
  name: string,
  rawArgs: Record<string, unknown> = {}
): { payload: ToolResultPayload; summaryForModel: string } | null {
  switch (name as ToolName) {
    case "show_projects": {
      const query =
        typeof rawArgs.query === "string" ? rawArgs.query.trim().toLowerCase() : "";
      const tech =
        typeof rawArgs.tech === "string" ? rawArgs.tech.trim().toLowerCase() : "";
      const featuredOnly = Boolean(rawArgs.featuredOnly);

      let projects = [...PORTFOLIO_DATA.projects];
      if (featuredOnly) {
        projects = projects.filter((p) => p.featured);
      }
      if (query) {
        const filtered = projects.filter(
          (p) =>
            p.title.toLowerCase().includes(query) ||
            p.tagline.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
        if (filtered.length > 0) projects = filtered;
      }
      if (tech) {
        const filtered = projects.filter((p) =>
          p.stack.some((s) => s.toLowerCase().includes(tech))
        );
        if (filtered.length > 0) projects = filtered;
      }

      const title = featuredOnly
        ? "Featured Projects"
        : tech
          ? `Projects (${rawArgs.tech})`
          : "Selected Projects";

      return {
        payload: { tool: "show_projects", title, data: projects },
        summaryForModel: JSON.stringify(
          projects.map((p) => ({
            title: p.title,
            category: p.category,
            year: p.year,
            stack: p.stack,
            tagline: p.tagline,
          }))
        ),
      };
    }

    case "show_education": {
      return {
        payload: {
          tool: "show_education",
          title: "Education & Academic Background",
          data: PORTFOLIO_DATA.education,
        },
        summaryForModel: JSON.stringify(PORTFOLIO_DATA.education),
      };
    }

    case "show_certificates": {
      const topic =
        typeof rawArgs.topic === "string" ? rawArgs.topic.trim().toLowerCase() : "";
      let certs = [...PORTFOLIO_DATA.certificates];
      if (topic) {
        const filtered = certs.filter(
          (c) =>
            c.title.toLowerCase().includes(topic) ||
            c.issuer.toLowerCase().includes(topic) ||
            c.topics.some((t) => t.toLowerCase().includes(topic))
        );
        if (filtered.length > 0) certs = filtered;
      }
      return {
        payload: {
          tool: "show_certificates",
          title: "Certifications & Licenses",
          data: certs,
        },
        summaryForModel: JSON.stringify(certs),
      };
    }

    case "show_experience": {
      return {
        payload: {
          tool: "show_experience",
          title: "Work Experience",
          data: PORTFOLIO_DATA.experience,
        },
        summaryForModel: JSON.stringify(PORTFOLIO_DATA.experience),
      };
    }

    case "show_skills": {
      const category =
        typeof rawArgs.category === "string"
          ? rawArgs.category.trim().toLowerCase()
          : "";
      let categories = [...PORTFOLIO_DATA.skills];
      if (category) {
        const filtered = categories.filter(
          (c) =>
            c.id.toLowerCase().includes(category) ||
            c.name.toLowerCase().includes(category)
        );
        if (filtered.length > 0) categories = filtered;
      }
      return {
        payload: {
          tool: "show_skills",
          title: "Tech Stack & Skills",
          data: categories,
        },
        summaryForModel: JSON.stringify(categories),
      };
    }

    case "show_contact": {
      return {
        payload: {
          tool: "show_contact",
          title: "Contact & Resume",
          data: PORTFOLIO_DATA.contact,
        },
        summaryForModel: JSON.stringify(PORTFOLIO_DATA.contact),
      };
    }

    default:
      return null;
  }
}
