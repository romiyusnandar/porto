export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "email" | "globe" | "twitter";
}

export interface Profile {
  name: string;
  initials: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  availability: string;
  isAvailable: boolean;
  yearsOfExperience: number;
  email: string;
  cvUrl: string;
  cvFilename: string;
  socials: SocialLink[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  thumbnail: string;
  category:
    | "App"
    | "Website"
    | "Full-Stack"
    | "AI & Agents"
    | "Frontend"
    | "Backend"
    | "Custom Kernel"
    | "Custom Recovery"
    | "Tooling"
    | "Open Source";
  year: string;
  featured: boolean;
  stack: string[];
  highlights: string[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  gpa?: string;
  highlights: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  credentialUrl?: string;
  topics: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  type: "Full-time" | "Contract" | "Internship" | "Organization";
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  description: string;
  skills: {
    name: string;
    level: "Core" | "Proficient" | "Familiar";
  }[];
}

export interface ContactInfo {
  email: string;
  location: string;
  availability: string;
  responseTime: string;
  cvUrl: string;
  cvFilename: string;
  socials: SocialLink[];
}

export interface PortfolioData {
  profile: Profile;
  projects: Project[];
  education: Education[];
  certificates: Certificate[];
  experience: Experience[];
  skills: SkillCategory[];
  contact: ContactInfo;
}

export type ToolName =
  | "show_projects"
  | "show_education"
  | "show_certificates"
  | "show_experience"
  | "show_skills"
  | "show_contact";

export type ToolResultPayload =
  | { tool: "show_projects"; title: string; data: Project[] }
  | { tool: "show_education"; title: string; data: Education[] }
  | { tool: "show_certificates"; title: string; data: Certificate[] }
  | { tool: "show_experience"; title: string; data: Experience[] }
  | { tool: "show_skills"; title: string; data: SkillCategory[] }
  | { tool: "show_contact"; title: string; data: ContactInfo };

export interface ProviderMeta {
  providerId: string;
  providerName: string;
  model: string;
  fallbackCount: number;
  isLocalFallback?: boolean;
}

export type ChatStreamEvent =
  | { type: "meta"; meta: ProviderMeta }
  | { type: "tool-result"; result: ToolResultPayload }
  | { type: "text-delta"; delta: string }
  | { type: "error"; message: string }
  | { type: "done" };

export interface ChatMessageItem {
  id: string;
  role: "user" | "assistant";
  content: string;
  toolResults?: ToolResultPayload[];
  meta?: ProviderMeta;
  isStreaming?: boolean;
  error?: string;
}
