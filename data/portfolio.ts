export const personal = {
  name: "Alif Nurvian",
  title: "Full Stack Developer",
  tagline: "Membangun produk digital yang cepat, indah, dan bermakna.",
  bio: "Saya adalah seorang Full Stack Developer dengan passion di bidang web & mobile development. Saya suka mengubah ide kompleks menjadi pengalaman pengguna yang sederhana dan intuitif — dari arsitektur backend hingga detail pixel di frontend.",
  email: "alifnurvian@gmail.com",
  github: "https://github.com/alifnurvian212",
  linkedin: "https://linkedin.com/in/alifnurvian",
  twitter: "https://twitter.com/alifnurvian",
  location: "Indonesia",
  available: true,
};

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React / Next.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Framer Motion", level: 75 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js / Express", level: 82 },
      { name: "PostgreSQL", level: 78 },
      { name: "Prisma ORM", level: 80 },
      { name: "REST & GraphQL", level: 75 },
    ],
  },
  {
    category: "Tools & Others",
    items: [
      { name: "Git & GitHub", level: 88 },
      { name: "Docker", level: 65 },
      { name: "Vercel / Railway", level: 85 },
      { name: "Figma", level: 70 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "IMS SaaS",
    description:
      "Inventory Management System berbasis SaaS dengan fitur multi-tenant, laporan real-time, dan manajemen stok otomatis.",
    tags: ["Next.js", "PostgreSQL", "Prisma", "Tailwind"],
    github: "https://github.com/alifnurvian212",
    demo: "#",
    featured: true,
    status: "in-progress",
  },
  {
    id: 2,
    title: "Portfolio Website",
    description:
      "Portfolio personal yang dibangun dengan Next.js 14, Tailwind CSS, dan Framer Motion untuk animasi yang smooth.",
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    github: "https://github.com/alifnurvian212/alifnurvian-portfolio",
    demo: "#",
    featured: true,
    status: "live",
  },
  {
    id: 3,
    title: "Task Manager App",
    description:
      "Aplikasi manajemen tugas dengan fitur drag & drop, kolaborasi tim, dan notifikasi real-time.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    github: "https://github.com/alifnurvian212",
    demo: "#",
    featured: false,
    status: "completed",
  },
  {
    id: 4,
    title: "E-Commerce Platform",
    description:
      "Platform e-commerce lengkap dengan payment gateway, dashboard admin, dan analitik penjualan.",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Redis"],
    github: "https://github.com/alifnurvian212",
    demo: "#",
    featured: false,
    status: "completed",
  },
];

export const experiences = [
  {
    year: "2024 – Sekarang",
    role: "Full Stack Developer",
    company: "Freelance",
    desc: "Mengerjakan berbagai proyek web & SaaS untuk klien lokal dan internasional.",
  },
  {
    year: "2023",
    role: "Frontend Developer Intern",
    company: "Startup Teknologi",
    desc: "Membangun komponen UI dengan React dan mengoptimalkan performa aplikasi web.",
  },
];
