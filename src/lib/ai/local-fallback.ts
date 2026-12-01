import { PORTFOLIO_DATA } from "@/data/portfolio";
import { executePortfolioTool } from "@/lib/ai/tools";
import type { ToolResultPayload } from "@/types/portfolio";

interface LocalFallbackResponse {
  text: string;
  toolResults: ToolResultPayload[];
}

export function runLocalFallback(userMessage: string): LocalFallbackResponse {
  const q = userMessage.toLowerCase();
  const isEnglish =
    /\b(show|what|who|projects|education|certificates|experience|skills|contact|resume|hire|tell me)\b/.test(
      q
    ) && !/\b(tampilkan|lihat|apa|siapa|pendidikan|sertifikat|pengalaman|kontak|proyek)\b/.test(q);

  const toolResults: ToolResultPayload[] = [];
  const sections: string[] = [];

  const pushTool = (name: string, args: Record<string, unknown> = {}) => {
    const res = executePortfolioTool(name, args);
    if (res) toolResults.push(res.payload);
  };

  if (/(project|proyek|karya|portofolio|portfolio|buat apa|bikin apa|app)/.test(q)) {
    const featuredOnly = /(unggulan|featured|terbaik|best|utama)/.test(q);
    pushTool("show_projects", { featuredOnly });
    sections.push("projects");
  }

  if (/(pendidikan|education|kuliah|kampus|universitas|sekolah|lulusan|jurusan|ipk|gpa)/.test(q)) {
    pushTool("show_education");
    sections.push("education");
  }

  if (/(sertifikat|sertifikasi|certificate|certification|lisensi|license|aws|gcp|cloud)/.test(q)) {
    pushTool("show_certificates");
    sections.push("certificates");
  }

  if (/(pengalaman|experience|kerja|karier|career|perusahaan|company|work)/.test(q)) {
    pushTool("show_experience");
    sections.push("experience");
  }

  if (/(skill|stack|teknologi|tech|bahasa pemrograman|framework|keahlian)/.test(q)) {
    pushTool("show_skills");
    sections.push("skills");
  }

  if (/(kontak|contact|email|linkedin|github|hubungi|hire|cv|resume|download)/.test(q)) {
    pushTool("show_contact");
    sections.push("contact");
  }

  const { profile } = PORTFOLIO_DATA;

  if (sections.length === 0) {
    // Default helpful intro + featured projects
    pushTool("show_projects", { featuredOnly: true });
    return {
      toolResults,
      text: isEnglish
        ? `Hi! I'm **${profile.name}**'s portfolio assistant. ${profile.name} is a **${profile.role}** based in ${profile.location} with ${profile.yearsOfExperience}+ years of experience.\n\nHere are the featured projects to get started. Feel free to ask about **education**, **certificates**, **work experience**, **tech stack**, or **contact & CV**!`
        : `Halo! Saya asisten portofolio **${profile.name}** (${profile.role}, berbasis di ${profile.location} dengan pengalaman ${profile.yearsOfExperience}+ tahun).\n\nSebagai pembuka, berikut beberapa project unggulan yang pernah dibangun. Kamu juga bisa langsung tanya tentang **pendidikan**, **sertifikat**, **pengalaman kerja**, **tech stack**, atau **kontak & CV**!`,
    };
  }

  const labelMapId: Record<string, string> = {
    projects: "daftar project",
    education: "riwayat pendidikan",
    certificates: "sertifikat & lisensi",
    experience: "pengalaman kerja",
    skills: "tech stack & keahlian",
    contact: "informasi kontak & CV",
  };

  const labelMapEn: Record<string, string> = {
    projects: "projects",
    education: "education background",
    certificates: "certifications",
    experience: "work experience",
    skills: "tech stack & skills",
    contact: "contact info & resume",
  };

  const summaryList = sections
    .map((s) => (isEnglish ? labelMapEn[s] : labelMapId[s]))
    .join(", ");

  return {
    toolResults,
    text: isEnglish
      ? `Here is **${profile.name}**'s ${summaryList}. Click any card or ask a follow-up question if you'd like to explore more details!`
      : `Berikut adalah ${summaryList} dari **${profile.name}**. Kamu bisa klik detail pada kartu di atas atau lanjut bertanya kalau ingin tahu lebih spesifik!`,
  };
}
