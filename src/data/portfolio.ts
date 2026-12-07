import type { PortfolioData } from "@/types/portfolio";

/**
 * Single Source of Truth untuk seluruh isi portofolio.
 * Data diambil dari https://miidev-porto.vercel.app/
 * Edit file ini untuk melengkapi detail (seperti sertifikat, highlight project, atau file CV).
 */
export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: "Romi Yusnandar",
    initials: "RY",
    role: "Full-Stack Developer & Android Enthusiast",
    tagline:
      "Membangun website fungsional, aplikasi web modern, serta proyek custom kernel & tooling Android.",
    bio: "Full-Stack Developer dan Android Enthusiast berbasis di Garut, Indonesia. Berfokus pada pengembangan web modern dengan Next.js, TypeScript, Astro, Kotlin, integrasi AI/LLM multi-provider, serta eksplorasi custom ROM, kernel, dan otomatisasi build Android.",
    location: "Garut, Indonesia",
    availability: "Available for Freelance & Full-time",
    isAvailable: true,
    yearsOfExperience: 4,
    email: "yusromi04@gmail.com",
    cvUrl: "/cv-romi.pdf",
    cvFilename: "CV-Romi-Yusnandar-2026.pdf",
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/romiyusnandar",
        handle: "@romiyusnandar",
        icon: "github",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/romi-yusnandar-34067830a",
        handle: "in/romi-yusnandar-34067830a",
        icon: "linkedin",
      },
      {
        label: "Telegram",
        href: "https://t.me/romiyusna",
        handle: "@romiyusna",
        icon: "globe",
      },
      {
        label: "Email",
        href: "mailto:yusromi04@gmail.com",
        handle: "yusromi04@gmail.com",
        icon: "email",
      },
    ],
  },

  projects: [
    {
      id: "free-stream",
      title: "FreeStream",
      tagline: "Aplikasi streaming anime Android gratis tanpa iklan & tanpa login",
      description:
        "Aplikasi streaming anime Android berbasis Material 3 yang bersih dan modern, lengkap dengan video player terintegrasi, pustaka lokal (favorit & riwayat), serta pembaruan otomatis dari GitHub Releases.",
      thumbnail: "/projects/free-stream.svg",
      category: "App",
      year: "2026",
      featured: true,
      stack: [
        "Kotlin",
        "Jetpack Compose",
        "Material 3",
        "Room",
        "Retrofit",
        "Coil 3",
      ],
      highlights: [
        "Langsung nonton tanpa akun/login dengan beranda sinematik, pencarian cepat, dan filter status tayang",
        "Video player terintegrasi dengan fullscreen landscape, pilihan server & kualitas (480p/720p), serta pemblokir redirect",
        "Favorit & riwayat lokal menggunakan Room Database serta fitur auto-update dari GitHub Releases",
      ],
      repoUrl: "https://github.com/romiyusnandar/free_stream",
    },
    {
      id: "adskip",
      title: "AdSkip",
      tagline: "Otomatisasi skip iklan YouTube di Android",
      description:
        "Aplikasi Android yang memanfaatkan Accessibility Service untuk melakukan skip iklan YouTube secara otomatis.",
      thumbnail: "/projects/adskip.webp",
      category: "App",
      year: "2026",
      featured: true,
      stack: ["Kotlin", "Jetpack Compose", "Android", "GitHub Actions"],
      highlights: [
        "Menggunakan Jetpack Compose untuk desain antarmuka modern",
        "Otomatis build signed APK/app via CI/CD setiap kali membuat tag rilis baru",
      ],
      repoUrl: "https://github.com/romiyusnandar/AdSkip",
    },
    {
      id: "aniverse",
      title: "Aniverse",
      tagline: "Aplikasi web full-stack untuk streaming anime",
      description:
        "Aplikasi web full-stack yang dibangun dengan Next.js, Tailwind CSS, dan MongoDB untuk streaming anime dengan antarmuka yang cepat dan responsif.",
      thumbnail: "https://miidev-porto.vercel.app/porto/aniverse.png",
      category: "Website",
      year: "2025",
      featured: true,
      stack: ["Next.js", "Tailwind CSS", "MongoDB", "TypeScript"],
      highlights: [
        "Arsitektur full-stack Next.js dengan integrasi database MongoDB",
        "Desain responsif menggunakan Tailwind CSS untuk pengalaman menonton yang nyaman",
      ],
      demoUrl: "https://aniverse.nl",
    },
    {
      id: "orionos",
      title: "OrionOS",
      tagline: "Website resmi proyek custom ROM Android OrionOS",
      description:
        "Website resmi untuk proyek custom ROM Android OrionOS yang dibangun menggunakan Astro, React, dan Supabase.",
      thumbnail: "https://miidev-porto.vercel.app/porto/orionos.png",
      category: "Website",
      year: "2025",
      featured: true,
      stack: ["Astro", "React", "Supabase", "Tailwind CSS"],
      highlights: [
        "Performa halaman cepat menggunakan arsitektur Astro + React islands",
        "Terintegrasi dengan Supabase untuk pengelolaan data perangkat & rilis ROM",
      ],
      demoUrl: "https://orionos-project.com",
    },
    {
      id: "android-kernel-msm8953",
      title: "Android Kernel Xiaomi MSM8953",
      tagline: "Custom kernel Android untuk chipset Snapdragon MSM8953",
      description:
        "Custom kernel Android yang dikembangkan khusus untuk perangkat berbasis chipset Snapdragon MSM8953.",
      thumbnail: "https://miidev-porto.vercel.app/porto/android-kernel.png",
      category: "Custom Kernel",
      year: "2024",
      featured: true,
      stack: ["C", "Linux Kernel", "Android", "Snapdragon MSM8953"],
      highlights: [
        "Optimasi kernel untuk stabilitas dan performa perangkat berbasis MSM8953",
      ],
      repoUrl: "https://github.com/romiyusnandar/android_kernel_xiaomi_msm8953",
    },
    {
      id: "github-action-kernel-build",
      title: "GitHub Action - Android Kernel Build",
      tagline: "Otomatisasi CI/CD untuk build kernel Android",
      description:
        "GitHub Action untuk mengotomatisasi proses build kernel Android, mendukung berbagai perangkat dan konfigurasi build.",
      thumbnail: "https://miidev-porto.vercel.app/porto/github-action.png",
      category: "Tooling",
      year: "2024",
      featured: true,
      stack: ["GitHub Actions", "Shell Script", "CI/CD", "Android Kernel"],
      highlights: [
        "Mempercepat workflow kompilasi kernel secara otomatis langsung di GitHub Actions",
        "Mendukung konfigurasi fleksibel untuk berbagai tipe perangkat Android",
      ],
      repoUrl: "https://github.com/romiyusnandar/kernel_build_action",
    },
    {
      id: "twrp-xiaomi-sweet",
      title: "TWRP Xiaomi Sweet",
      tagline: "Custom recovery TWRP untuk Redmi Note 10 / 10 Pro Max",
      description:
        "Custom recovery image TWRP untuk perangkat Xiaomi Sweet (Redmi Note 10 / 10 Pro Max) yang menghadirkan fitur recovery tingkat lanjut.",
      thumbnail: "https://miidev-porto.vercel.app/porto/twrp.jpg",
      category: "Custom Recovery",
      year: "2024",
      featured: false,
      stack: ["TWRP", "Android", "Device Tree", "Makefile"],
      highlights: [
        "Mendukung backup, restore, dan flashing custom ROM untuk seri Xiaomi Sweet",
      ],
      repoUrl: "https://github.com/romiyusnandar/device_xiaomi_sweet-twrp",
    },
    {
      id: "script-compile-kernel",
      title: "Script Compile Kernel",
      tagline: "Script otomatis untuk kompilasi kernel Android",
      description:
        "Script sederhana untuk mempermudah proses compile kernel Android dengan dukungan multi-konfigurasi dan berbagai perangkat.",
      thumbnail: "https://miidev-porto.vercel.app/porto/script-compile.webp",
      category: "Tooling",
      year: "2024",
      featured: false,
      stack: ["Bash", "Linux", "Clang", "Android Kernel"],
      highlights: [
        "Mengurangi langkah manual saat kompilasi kernel lintas perangkat",
      ],
      repoUrl: "https://github.com/romiyusnandar/script-compile",
    },
  ],

  education: [
    {
      id: "edu-itg",
      institution: "Institut Teknologi Garut",
      degree: "Sarjana Komputer (S.Kom)",
      field: "Teknik Informatika",
      period: "2022 – 2026",
      location: "Garut, Indonesia",
      highlights: [
        "Lulus dari program studi Teknik Informatika",
      ],
    },
    {
      id: "edu-sma",
      institution: "SMA Ciledug Al-Musadaddiyah",
      degree: "SMA",
      field: "Sekolah Menengah Atas",
      period: "2019 – 2022",
      location: "Garut, Indonesia",
      highlights: [
        "Mempersiapkan diri untuk mendalami dunia teknologi dan programming",
      ],
    },
    {
      id: "edu-smp",
      institution: "SMPN 2 Talegong",
      degree: "SMP",
      field: "Sekolah Menengah Pertama",
      period: "2016 – 2019",
      location: "Garut, Indonesia",
      highlights: [
        "Masa remaja yang penuh dengan penemuan dan pembelajaran",
      ],
    },
    {
      id: "edu-sd",
      institution: "SDN Selaawi 2",
      degree: "SD",
      field: "Sekolah Dasar",
      period: "2010 – 2016",
      location: "Garut, Indonesia",
      highlights: [
        "Pendidikan dasar yang membentuk fondasi awal",
      ],
    },
  ],

  /**
   * Tambahkan daftar sertifikat kamu di sini nanti:
   * {
   *   id: "cert-1",
   *   title: "Nama Sertifikat",
   *   issuer: "Penyelenggara",
   *   date: "Bulan Tahun",
   *   credentialId: "ID-OPSIONAL",
   *   credentialUrl: "https://...",
   *   topics: ["Topik 1", "Topik 2"],
   * }
   */
  certificates: [],

  experience: [
    {
      id: "exp-freelance",
      role: "Full Stack Developer",
      company: "Freelance",
      type: "Contract",
      period: "2021 – Sekarang",
      location: "Garut, Indonesia (Remote)",
      summary:
        "Membangun dan memelihara aplikasi web full-stack, antarmuka UI/UX yang responsif, serta berkontribusi pada proyek open-source dan tooling Android.",
      achievements: [
        "Mengembangkan aplikasi web modern menggunakan Next.js, React, Astro, Tailwind CSS, MongoDB, dan Supabase",
        "Membangun tooling otomatisasi CI/CD dan custom kernel/recovery untuk komunitas Android",
      ],
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Astro",
        "MongoDB",
        "Supabase",
      ],
    },
  ],

  skills: [
    {
      id: "frontend",
      name: "Web & UI/UX Development",
      description: "Membangun antarmuka web yang cepat, responsif, dan intuitif",
      skills: [
        { name: "JavaScript / TypeScript", level: "Core" },
        { name: "React / Next.js", level: "Core" },
        { name: "Tailwind CSS", level: "Core" },
        { name: "Astro", level: "Proficient" },
        { name: "UI/UX Design", level: "Proficient" },
      ],
    },
    {
      id: "backend",
      name: "Backend & Database",
      description: "Pengelolaan data dan API untuk aplikasi full-stack",
      skills: [
        { name: "Node.js", level: "Core" },
        { name: "MongoDB", level: "Proficient" },
        { name: "Supabase", level: "Proficient" },
        { name: "Multi-Provider LLM API", level: "Proficient" },
      ],
    },
    {
      id: "android",
      name: "Android & Systems",
      description: "Custom ROM, kernel Android, recovery, dan build tooling",
      skills: [
        { name: "Android Custom Kernel", level: "Core" },
        { name: "Kotlin", level: "Proficient" },
        { name: "TWRP / Custom Recovery", level: "Proficient" },
        { name: "Bash & Linux", level: "Core" },
      ],
    },
    {
      id: "tools",
      name: "Development Tools",
      description: "Workflow dan environment harian untuk pengembangan & CI/CD",
      skills: [
        { name: "Git & GitHub Actions", level: "Core" },
        { name: "VS Code", level: "Core" },
        { name: "Android Studio", level: "Proficient" },
      ],
    },
  ],

  contact: {
    email: "yusromi04@gmail.com",
    location: "Garut, Indonesia (WIB / UTC+7)",
    availability: "Terbuka untuk proyek freelance, kolaborasi, atau peluang kerja Full-time",
    responseTime: "Telepon / WhatsApp: +62 813-2301-5577",
    cvUrl: "/cv-romi.pdf",
    cvFilename: "CV-Romi-Yusnandar-2026.pdf",
    socials: [
      {
        label: "GitHub",
        href: "https://github.com/romiyusnandar",
        handle: "github.com/romiyusnandar",
        icon: "github",
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/romi-yusnandar-34067830a",
        handle: "in/romi-yusnandar",
        icon: "linkedin",
      },
      {
        label: "Telegram",
        href: "https://t.me/asterisxx",
        handle: "@asterisxx",
        icon: "globe",
      },
      {
        label: "Portfolio Lama",
        href: "https://miidev-porto.vercel.app",
        handle: "miidev-porto.vercel.app",
        icon: "globe",
      },
    ],
  },
};
