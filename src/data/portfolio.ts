import type { PortfolioData } from "@/types/portfolio";

/**
 * Single Source of Truth untuk seluruh isi portofolio.
 * Edit file ini untuk mengganti profil, project, pendidikan, sertifikat,
 * pengalaman, skills, dan kontak — sidebar & AI Agent otomatis ikut terupdate.
 */
export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: "Romi Yusnandar",
    initials: "RY",
    role: "Full-Stack & AI Engineer",
    tagline:
      "Membangun produk web berkecepatan tinggi dan sistem AI agent yang praktis untuk skala produksi.",
    bio: "Software engineer dengan fokus pada arsitektur Next.js, TypeScript, sistem terdistribusi, dan integrasi LLM multi-provider. Suka mengubah alur kerja kompleks menjadi antarmuka yang bersih, cepat, dan mudah digunakan.",
    location: "Garut, Indonesia",
    availability: "Available for Freelance & Full-time",
    isAvailable: true,
    yearsOfExperience: 4,
    email: "raka.pratama@example.com",
    cvUrl: "/cv-raka-pratama.pdf",
    cvFilename: "CV-Raka-Pratama-2026.pdf",
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/romiyusnandar",
        handle: "@romiyusnandar",
        icon: "github",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/romiyusnandar",
        handle: "in/romiyusnandar",
        icon: "linkedin",
      },
      {
        label: "Email",
        href: "mailto:raka.pratama@example.com",
        handle: "raka.pratama@example.com",
        icon: "email",
      },
    ],
  },

  projects: [
    {
      id: "nexus-ai-gateway",
      title: "Nexus Multi-LLM Router",
      tagline: "Open-source proxy dengan auto-fallback & hemat kuota API",
      description:
        "Gateway ringan untuk menggabungkan berbagai provider LLM OpenAI-compatible (Groq, Gemini, OpenRouter, Mistral) dengan automatic failover, rate-limit backoff, dan monitoring latensi real-time.",
      thumbnail: "/projects/nexus-router.svg",
      category: "AI & Agents",
      year: "2026",
      featured: true,
      stack: ["TypeScript", "Next.js", "Edge Runtime", "Redis", "SSE"],
      highlights: [
        "Menurunkan downtime API hingga 99.8% melalui auto-fallback multi-provider",
        "Streaming token < 180ms time-to-first-token pada rute Groq & Gemini",
      ],
      demoUrl: "https://example.com/nexus-router",
      repoUrl: "https://github.com/rakapratama/nexus-llm-router",
    },
    {
      id: "karya-saas-analytics",
      title: "KaryaFlow Analytics",
      tagline: "Dashboard analitik SaaS real-time dengan AI insight assistant",
      description:
        "Platform analitik produk B2B yang melacak retensi cohort, funnel konversi, dan anomali revenue secara otomatis, dilengkapi asisten AI untuk query metrik pakai bahasa sehari-hari.",
      thumbnail: "/projects/karyaflow.svg",
      category: "Full-Stack",
      year: "2025",
      featured: true,
      stack: ["Next.js", "PostgreSQL", "Prisma", "Tailwind CSS", "ClickHouse"],
      highlights: [
        "Memproses 1.2M+ event harian dengan latensi query dashboard di bawah 250ms",
        "Digunakan oleh 18 tim produk startup di Asia Tenggara",
      ],
      demoUrl: "https://example.com/karyaflow",
      repoUrl: "https://github.com/rakapratama/karyaflow",
    },
    {
      id: "docupulse-rag",
      title: "DocuPulse Knowledge Copilot",
      tagline: "Asisten dokumen internal perusahaan dengan sitasi akurat",
      description:
        "Aplikasi manajemen pengetahuan tim yang mengindeks PDF, Notion, dan Confluence lalu menjawab pertanyaan operasional lengkap dengan kutipan halaman sumber.",
      thumbnail: "/projects/docupulse.svg",
      category: "AI & Agents",
      year: "2025",
      featured: true,
      stack: ["Python", "FastAPI", "Next.js", "pgvector", "Docker"],
      highlights: [
        "Hybrid search (BM25 + vector) meningkatkan akurasi jawaban hingga 34%",
        "Role-based access control per divisi agar dokumen sensitif tetap aman",
      ],
      demoUrl: "https://example.com/docupulse",
      repoUrl: "https://github.com/rakapratama/docupulse",
    },
    {
      id: "velox-ui-kit",
      title: "Velox Design System",
      tagline: "Komponen UI aksesibel untuk aplikasi data-heavy",
      description:
        "Koleksi 40+ komponen React & Tailwind CSS yang dioptimalkan untuk dashboard enterprise, tabel virtualisasi besar, keyboard navigation, dan dukungan Dark/Light mode native.",
      thumbnail: "/projects/velox-ui.svg",
      category: "Open Source",
      year: "2024",
      featured: false,
      stack: ["React", "TypeScript", "Tailwind CSS", "Radix UI", "Storybook"],
      highlights: [
        "Skor aksesibilitas Lighthouse 100/100 dan bundle size tree-shakeable",
        "Diadopsi oleh 300+ developer di GitHub",
      ],
      demoUrl: "https://example.com/velox-ui",
      repoUrl: "https://github.com/rakapratama/velox-ui",
    },
  ],

  education: [
    {
      id: "edu-ui",
      institution: "Universitas Indonesia",
      degree: "Sarjana Komputer (S.Kom)",
      field: "Ilmu Komputer — Konsentrasi Rekayasa Perangkat Lunak & AI",
      period: "2018 – 2022",
      location: "Depok, Indonesia",
      gpa: "3.87 / 4.00 (Cum Laude)",
      highlights: [
        "Skripsi: Optimasi Routing Inference Model Bahasa pada Infrastruktur Hybrid Cloud",
        "Asisten Dosen mata kuliah Pemrograman Berbasis Platform & Struktur Data",
        "Juara 1 Hackathon Nasional Pengembangan Solusi Smart City 2021",
      ],
    },
    {
      id: "edu-bangkit",
      institution: "Bangkit Academy (Google, GoTo, Traveloka)",
      degree: "Cloud Computing & Machine Learning Track",
      field: "Program Intensif Industri & Sertifikasi Cloud",
      period: "2021",
      location: "Remote / Indonesia",
      highlights: [
        "Lulus dengan predikat Distinction (Top 10% peserta nasional)",
        "Memimpin tim capstone 6 orang membangun aplikasi deteksi dini penyakit tanaman",
      ],
    },
  ],

  certificates: [
    {
      id: "cert-aws-saa",
      title: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services (AWS)",
      date: "Agustus 2025",
      credentialId: "AWS-SAA-2025-8841",
      credentialUrl: "https://aws.amazon.com/verification",
      topics: ["Cloud Architecture", "Serverless", "Security", "Networking"],
    },
    {
      id: "cert-gcp-ace",
      title: "Google Cloud Associate Cloud Engineer",
      issuer: "Google Cloud",
      date: "Maret 2024",
      credentialId: "GCP-ACE-2024-4190",
      credentialUrl: "https://cloud.google.com/certification",
      topics: ["GCP", "Kubernetes", "CI/CD", "IAM"],
    },
    {
      id: "cert-deeplearning-ai",
      title: "AI Agents & LLM Application Engineering",
      issuer: "DeepLearning.AI",
      date: "Januari 2025",
      credentialId: "DLAI-AGT-9920",
      credentialUrl: "https://www.deeplearning.ai",
      topics: ["Tool Calling", "RAG", "Evaluation", "Multi-Agent"],
    },
    {
      id: "cert-meta-fe",
      title: "Meta Advanced React & Performance Specialization",
      issuer: "Meta (Coursera)",
      date: "November 2023",
      credentialId: "META-REACT-7731",
      credentialUrl: "https://www.coursera.org",
      topics: ["React", "Performance", "Testing", "Accessibility"],
    },
  ],

  experience: [
    {
      id: "exp-nusa",
      role: "Senior Full-Stack & AI Engineer",
      company: "NusaTech Digital",
      type: "Full-time",
      period: "2024 – Sekarang",
      location: "Jakarta (Hybrid)",
      summary:
        "Memimpin pengembangan platform web inti dan fitur AI copilot untuk lebih dari 120.000 pengguna aktif bulanan.",
      achievements: [
        "Merancang arsitektur AI multi-provider dengan auto-fallback yang memangkas biaya API hingga 62%",
        "Meningkatkan Core Web Vitals (LCP dari 3.4s menjadi 1.1s) lewat migrasi ke Next.js App Router",
        "Melakukan mentoring untuk 4 frontend & backend engineer junior",
      ],
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Docker", "LLM APIs"],
    },
    {
      id: "exp-fintech",
      role: "Full-Stack Software Engineer",
      company: "FinPulse Indonesia",
      type: "Full-time",
      period: "2022 – 2024",
      location: "Jakarta",
      summary:
        "Membangun dashboard merchant, sistem rekonsiliasi transaksi, dan REST/Webhook API berkeandalan tinggi.",
      achievements: [
        "Mengembangkan portal settlement real-time yang digunakan oleh 4.500+ UMKM",
        "Mengimplementasikan automated E2E testing yang menurunkan regression bug saat rilis sebesar 45%",
      ],
      stack: ["React", "Node.js", "Go", "PostgreSQL", "Tailwind CSS"],
    },
    {
      id: "exp-intern",
      role: "Frontend Engineering Intern",
      company: "KaryaCloud Studio",
      type: "Internship",
      period: "2021 – 2022",
      location: "Remote",
      summary:
        "Berkontribusi membangun komponen design system dan landing page interaktif untuk klien startup.",
      achievements: [
        "Membangun 15+ komponen UI reusable dengan dokumentasi Storybook",
        "Mengoptimalkan aset dan animasi sehingga skor Lighthouse rata-rata di atas 95",
      ],
      stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    },
  ],

  skills: [
    {
      id: "frontend",
      name: "Frontend & UI Engineering",
      description: "Antarmuka cepat, responsif, dan aksesibel",
      skills: [
        { name: "Next.js (App Router)", level: "Core" },
        { name: "React 19", level: "Core" },
        { name: "TypeScript", level: "Core" },
        { name: "Tailwind CSS", level: "Core" },
        { name: "Framer Motion", level: "Proficient" },
        { name: "Accessibility (a11y)", level: "Proficient" },
      ],
    },
    {
      id: "backend",
      name: "Backend & Database",
      description: "API tangguh, skema data rapi, dan performa tinggi",
      skills: [
        { name: "Node.js", level: "Core" },
        { name: "PostgreSQL", level: "Core" },
        { name: "Redis", level: "Proficient" },
        { name: "Prisma / Drizzle", level: "Core" },
        { name: "FastAPI (Python)", level: "Proficient" },
        { name: "Go", level: "Familiar" },
      ],
    },
    {
      id: "ai",
      name: "AI Engineering & Agents",
      description: "Orkestrasi LLM, tool calling, dan arsitektur multi-provider",
      skills: [
        { name: "Tool Calling & Generative UI", level: "Core" },
        { name: "Multi-Provider Fallback Routing", level: "Core" },
        { name: "RAG & Hybrid Search", level: "Proficient" },
        { name: "Prompt & Eval Engineering", level: "Core" },
        { name: "Streaming SSE", level: "Core" },
      ],
    },
    {
      id: "devops",
      name: "Cloud & DevOps",
      description: "Deployment modern, container, dan observabilitas",
      skills: [
        { name: "Docker", level: "Proficient" },
        { name: "AWS & GCP", level: "Proficient" },
        { name: "GitHub Actions CI/CD", level: "Core" },
        { name: "Linux / VPS / Coolify", level: "Proficient" },
      ],
    },
  ],

  contact: {
    email: "raka.pratama@example.com",
    location: "Jakarta, Indonesia (WIB / UTC+7)",
    availability: "Terbuka untuk diskusi proyek freelance, konsultasi AI, atau posisi Full-time",
    responseTime: "Biasanya membalas dalam < 24 jam",
    cvUrl: "/cv-raka-pratama.pdf",
    cvFilename: "CV-Raka-Pratama-2026.pdf",
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/rakapratama",
        handle: "github.com/rakapratama",
        icon: "github",
      },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/rakapratama",
        handle: "linkedin.com/in/rakapratama",
        icon: "linkedin",
      },
      {
        label: "Website",
        href: "https://example.com",
        handle: "rakapratama.dev",
        icon: "globe",
      },
    ],
  },
};
