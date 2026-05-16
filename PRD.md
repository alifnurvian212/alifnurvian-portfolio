# PRD — Personal Portfolio + IMS SaaS Landing
**Product Owner:** Alif Nurvian  
**Versi:** 1.0  
**Tanggal:** 2026-05-16  
**Status:** Final Draft — Ready for Implementation

---

## Section 1 — Executive Summary

### Vision Statement

Membangun platform digital yang berfungsi sebagai *living proof of competence* — membuktikan bahwa seorang maintenance engineer lapangan Indonesia mampu merancang dan mengeksekusi solusi digital berkelas produksi, sekaligus menjadi hub komunitas thought leadership dan pipeline komersial untuk IMS (Integrated Maintenance System).

### Mission (Prioritas Strategis)

| Prioritas | Tujuan | Audiens Primer | Conversion Action |
|---|---|---|---|
| **P0-A** | Showcase Proyek | Universal | Engagement, credibility assessment |
| **P0-B** | Thought Leadership | Peer engineer, TPM/maintenance community, mahasiswa teknik | Newsletter subscribe, social share |
| **P0-C** | IMS SaaS Lead Generation | SME manufacturing owner/manager Indonesia | Waitlist signup, demo request |
| **P1** | Career Positioning | Rekruter & hiring manager FMCG/manufaktur | Download CV, kontak email/WhatsApp |

> **Prinsip positioning:** "Maintenance Engineer who codes — bridging shopfloor reality with digital tooling for Indonesian manufacturing." Career positioning berjalan implicit — portofolio yang kuat untuk P0 otomatis kuat untuk P1.

### Target Launch Timeline

| Phase | Durasi | Milestone |
|---|---|---|
| Foundation | Minggu 1–2 | 4 halaman live + design system |
| Content Engine | Minggu 3–4 | Blog + 3 artikel + newsletter |
| IMS Landing | Minggu 5–6 | Lead capture end-to-end |
| Polish & Launch | Minggu 7 | Public launch, semua NFR terpenuhi |
| Iterasi | Ongoing | 2 artikel/bulan, metrics monitoring |

**Domain:** `alifnurvian-portfolio.vercel.app` (free, fase awal) → upgrade ke `alifnurvian.dev` via Porkbun (~Rp 130.000/tahun) setelah Phase 4 selesai.

---

## Section 2 — User Personas

### Persona 1: "Pak Bambang" — Hiring Manager FMCG/Manufaktur

| Atribut | Detail |
|---|---|
| **Demografi** | Pria, 40–52 tahun, Maintenance Manager / HR Manager |
| **Perusahaan** | FMCG mid-large (Delfi, Roman Ceramic, Garudafood, Indofood) |
| **Lokasi** | Karawang, Cikarang, Gresik, Surabaya |
| **Device** | Laptop (primary), mobile (review awal) |

**Goals:**
- Hire maintenance supervisor yang bisa handle technical leadership sekaligus familiar dengan digital tools
- Cari kandidat yang sudah proven, bukan yang hanya klaim di CV
- Validasi bahwa kandidat D3 setara capability dengan S1

**Pain Points:**
- Banyak kandidat D3 tidak punya bukti konkret kemampuan di luar pekerjaan rutin
- CV generik tanpa portofolio teknis yang bisa dievaluasi
- Tidak ada cara cepat untuk assess cultural fit dengan perusahaan modern

**Success Criteria:** Menemukan halaman proyek dalam <2 menit, bisa lihat stack teknis + problem yang diselesaikan, ada link kontak/CV yang jelas.

**Conversion Path:** LinkedIn → Portfolio → Projects Index → 1–2 Project Detail → About → Download CV → Email/WhatsApp

**Funnel Stage:** Consideration → Decision

---

### Persona 2: "Bu Sari" — SME Manufacturing Owner

| Atribut | Detail |
|---|---|
| **Demografi** | Perempuan/Pria, 35–55 tahun, owner atau direktur operasional |
| **Perusahaan** | Pabrik snack/makanan/consumer goods, 30–200 karyawan |
| **Lokasi** | Sidoarjo, Semarang, Tangerang, Bandung |
| **Device** | Mobile (70%), laptop (30%) |

**Goals:**
- Kurangi downtime mesin yang tidak terduga
- Kelola jadwal PM/CM lebih terstruktur (bukan Excel + reminder WhatsApp)
- Punya data untuk justifikasi belanja sparepart ke investor/bank

**Pain Points:**
- Tidak ada sistem PM/CM yang terjangkau dan bisa dipakai tanpa IT department
- Software ERP besar (SAP, Oracle) terlalu mahal dan over-feature
- Engineer lapangan tidak mau belajar tools baru yang kompleks

**Success Criteria:** Bisa paham value IMS dalam 30 detik di hero section, form waitlist mudah diisi dari HP, ada pricing yang jelas.

**Conversion Path:** Google/LinkedIn → /ims → Waitlist signup → Demo request

**Funnel Stage:** Awareness → Interest → Action

---

### Persona 3: "Rizky" — Maintenance Engineer Berpengalaman

| Atribut | Detail |
|---|---|
| **Demografi** | Pria/Perempuan, 23–30 tahun, 2–5 tahun pengalaman |
| **Perusahaan** | Manufaktur mid-size (food, pharmaceutical, automotive components) |
| **Lokasi** | Nasional (Jawa, Kalimantan, Sulawesi) |
| **Device** | Mobile (60%), laptop (40%) |

**Goals:**
- Cari resource praktis TPM/RCM/FMECA dalam bahasa Indonesia
- Belajar dari pengalaman nyata, bukan teori buku teks
- Networking dengan engineer lain yang punya mindset serupa

**Pain Points:**
- Hampir semua referensi teknis maintenance berkualitas dalam bahasa Inggris
- Kurang contoh implementasi yang relevan dengan kondisi Indonesia (mesin lokal, constraint budget, regulasi)
- Komunitas maintenance engineer Indonesia yang aktif hampir tidak ada

**Success Criteria:** Menemukan artikel relevan dalam <30 detik via blog index, konten cukup dalam untuk langsung diaplikasikan di pekerjaan.

**Conversion Path:** Google SEO → Blog post → Newsletter subscribe → Return visitor

**Funnel Stage:** Awareness → Engagement → Loyalty

---

### Persona 4: "Dinda" — Mahasiswa Teknik Tingkat Akhir

| Atribut | Detail |
|---|---|
| **Demografi** | Perempuan/Pria, 21–24 tahun, semester 6–8 |
| **Program studi** | Teknik Mesin, Teknik Elektro, Teknik Industri |
| **Lokasi** | Kota universitas (Malang, Surabaya, Bandung, Jogja) |
| **Device** | Mobile (75%), laptop (25% untuk skripsi research) |

**Goals:**
- Inspirasi untuk topik skripsi/proyek akhir di bidang maintenance technology
- Career path planning pasca-lulus: industri mana, role apa, skill apa
- Contoh nyata bagaimana D3/S1 teknik bisa build digital tools tanpa background CS

**Pain Points:**
- Kurang exposure ke dunia industri maintenance yang sesungguhnya
- Tidak tahu bagaimana cara bridge gap antara teori kuliah dengan kebutuhan industri
- Tidak ada role model engineer Indonesia yang juga aktif di bidang technical writing/open source

**Success Criteria:** Blog post tentang career path maintainable di-share ke teman, subscribe newsletter.

**Conversion Path:** Social media share → Blog → About → Newsletter subscribe → Projects

**Funnel Stage:** Discovery → Inspiration → Engagement

---

## Section 3 — Information Architecture

### Sitemap

```
alifnurvian-portfolio.vercel.app/
│
├── /                          ← Homepage
├── /about                     ← About + Bio + CV Download
│
├── /projects                  ← Project Index (10 proyek)
│   ├── /projects/ims-integrated-maintenance-system
│   ├── /projects/rca-builder
│   ├── /projects/dhl-system
│   ├── /projects/am-step4-assessment-platform
│   ├── /projects/maintenance-window-planner
│   ├── /projects/smartway-sw-p520-technical-doc
│   ├── /projects/rcm-deep-research-report
│   ├── /projects/kanban-pr-po-monitoring
│   ├── /projects/career-pathfinder
│   └── /projects/financial-tracker
│
├── /blog                      ← Blog Index
│   ├── /blog/[slug]           ← Blog Post (MDX)
│   └── /blog/tag/[tag]        ← Tag filter (V2, siapkan routing)
│
├── /ims                       ← IMS SaaS Landing + Waitlist
├── /contact                   ← Contact Form
├── /now                       ← Now/Uses Page
│
└── /privacy                   ← Privacy Policy (UU PDP 27/2022)
```

### App Router Folder Structure

```
app/
├── layout.tsx                 ← Root layout (font, analytics, SEO base)
├── page.tsx                   ← Homepage
├── globals.css
│
├── about/
│   └── page.tsx
│
├── projects/
│   ├── page.tsx               ← Projects index
│   └── [slug]/
│       └── page.tsx           ← Dynamic project detail
│
├── blog/
│   ├── page.tsx               ← Blog index
│   └── [slug]/
│       └── page.tsx           ← Dynamic blog post (MDX)
│
├── ims/
│   └── page.tsx
│
├── contact/
│   └── page.tsx
│
├── now/
│   └── page.tsx
│
├── privacy/
│   └── page.tsx
│
└── api/
    ├── newsletter/
    │   └── route.ts           ← POST: subscribe newsletter
    ├── ims-waitlist/
    │   └── route.ts           ← POST: IMS waitlist signup
    ├── demo-request/
    │   └── route.ts           ← POST: Demo request
    └── contact/
        └── route.ts           ← POST: Contact form
```

### URL Strategy

| Halaman | URL | Slug Convention |
|---|---|---|
| Homepage | `/` | — |
| About | `/about` | — |
| Projects Index | `/projects` | — |
| Project Detail | `/projects/[slug]` | kebab-case dari nama proyek |
| Blog Index | `/blog` | — |
| Blog Post | `/blog/[slug]` | kebab-case dari judul, tanpa tanggal prefix |
| IMS Landing | `/ims` | — |
| Contact | `/contact` | — |
| Now | `/now` | — |
| Privacy | `/privacy` | — |

**Slug examples:**
- `/projects/ims-integrated-maintenance-system`
- `/blog/mengenal-fmeca-panduan-praktis-rpn`
- `/blog/dari-excel-ke-database-dhl-system`

---

## Section 4 — Page-by-Page Specifications

### 4.1 Homepage (`/`)

**Purpose:** Hub navigasi utama — establish positioning, direct audiens ke tujuan yang relevan, capture interest IMS dan blog.

**Target Persona:** Universal (semua 4 persona)  
**Funnel Stage:** Awareness → Interest

**Above the Fold:**
- Headline: "Maintenance Engineer. Builder. Penulis." (atau variant yang lebih punch)
- Sub-headline: "Team Leader Maintenance di KBU. Building IMS — platform PM/CM untuk manufaktur Indonesia."
- CTA Primer: "Lihat Proyek" → `/projects`
- CTA Sekunder: "Daftar Waitlist IMS" → `/ims` atau anchor ke IMS teaser section

**Section Breakdown (Top to Bottom):**

| # | Section | Komponen | Content |
|---|---|---|---|
| 1 | **Hero** | `HeroSection` | Foto placeholder kiri, headline + sub + 2 CTA kanan. Stats inline (10 proyek, N tahun). Background: `#EDF5FC` |
| 2 | **Featured Projects** | `ProjectCard` ×3 | IMS, RCA Builder, DHL System. Filter tag visible. "Lihat Semua →" di akhir |
| 3 | **IMS Teaser** | Custom section | Tagline IMS, 3 pain point bullets, micro waitlist form (email saja), link "Pelajari lebih lanjut →" ke `/ims` |
| 4 | **Blog Preview** | `BlogCard` ×2 | 2 artikel terbaru. "Semua Artikel →" link |
| 5 | **Stats Bar** | Stat items | 10 Proyek, 5+ Tools Built, 3+ Tahun Pengalaman, X Artikel |
| 6 | **Final CTA** | `CTAButton` | "Download CV" (secondary) + "Hubungi Saya" (primary) |

**CTA Hierarchy:**
- Primary: "Lihat Proyek" (hero)
- Secondary: "Daftar Waitlist IMS" (hero + IMS teaser)
- Tertiary: "Download CV" (stats/footer area)

**Success Metrics:**
- Bounce rate <60%
- Click-through ke `/projects` ≥30% dari visitors
- IMS waitlist micro-form conversion ≥2%

**Acceptance Criteria:**
- [ ] Hero render <1.5s LCP
- [ ] Semua 3 featured project cards tampil dengan benar di mobile 375px
- [ ] IMS micro-form submit ke Supabase tanpa reload
- [ ] Stats bar tidak wrapping aneh di tablet 768px
- [ ] "Download CV" link ke file PDF di `/public/cv-alif-nurvian.pdf`

**Wireframe Deskripsi:**
```
[HEADER: Logo | Nav: Projects Blog IMS Contact | CTA: Waitlist]
──────────────────────────────────────────────────────────────
[HERO]
  LEFT (40%): Foto placeholder 240×240px, rounded 12px
  RIGHT (60%): 
    badge: "Available for Opportunities"
    H1: "Maintenance Engineer. Builder. Penulis."
    p: "Team Leader Maintenance di PT. KBU..."
    [BTN: Lihat Proyek] [BTN outline: Waitlist IMS]
──────────────────────────────────────────────────────────────
[FEATURED PROJECTS — 3 column grid]
  [ProjectCard: IMS] [ProjectCard: RCA Builder] [ProjectCard: DHL]
                              [Lihat Semua Proyek →]
──────────────────────────────────────────────────────────────
[IMS TEASER — full width, bg: #E4EFF9]
  H2: "Kelola Maintenance seperti Enterprise. Harga SME."
  3 pain points (icon + text)
  [Email input ________] [Daftar Waitlist]
  [Pelajari lebih lanjut →]
──────────────────────────────────────────────────────────────
[BLOG PREVIEW — 2 column]
  [BlogCard: Artikel 1] [BlogCard: Artikel 2]
                         [Semua Artikel →]
──────────────────────────────────────────────────────────────
[STATS BAR: 10 Proyek | 5+ Tools | 3+ Tahun | X Artikel]
──────────────────────────────────────────────────────────────
[FINAL CTA — centered]
  H2: "Mari Berkolaborasi"
  [Download CV] [Hubungi Saya]
──────────────────────────────────────────────────────────────
[FOOTER]
```

---

### 4.2 About (`/about`)

**Purpose:** Build trust dan humanize — leverage credential story D3 sebagai kekuatan, bukan weakness. Beri konteks untuk semua proyek.

**Target Persona:** Persona 1 (hiring manager), Persona 3 (peer engineer)  
**Funnel Stage:** Consideration

**Above the Fold:**
- Foto profesional (placeholder 320×320px) + nama + tagline
- Short bio (2 kalimat)
- 3 action buttons: Download CV, LinkedIn, Contact

**Section Breakdown:**

| # | Section | Komponen | Content |
|---|---|---|---|
| 1 | **Hero** | Layout split | Foto kiri, intro kanan. Tagline: "Saya percaya engineer yang bisa coding 10x lebih efektif." |
| 2 | **Story Arc** | Paragraf naratif | 3 paragraph: (1) Awal karier + KBU journey, (2) Moment ketika mulai coding tools, (3) Visi ke depan + IMS |
| 3 | **Experience Timeline** | `Timeline` component | Urutan kronologis: KBU positions + key achievements |
| 4 | **Skills Matrix** | Grid/table | 4 kategori: Electrical & Instrumentation, Maintenance Systems, Digital Tools, Soft Skills |
| 5 | **Education** | `ExperienceItem` | D3 Teknologi Elektronika, UMM, GPA 3.82 |
| 6 | **Values** | 3-card grid | "Data over gut feeling", "Build tools, not just reports", "Share knowledge openly" |
| 7 | **CTA** | Button group | Download CV (primary), LinkedIn (secondary), Email (tertiary) |

**CTA Hierarchy:**
- Primary: Download CV (PDF)
- Secondary: Koneksi LinkedIn
- Tertiary: Send Email

**Acceptance Criteria:**
- [ ] Foto placeholder berukuran tepat, tidak distorsi
- [ ] Timeline responsif di mobile (tidak overflow)
- [ ] Skills matrix tetap readable di mobile (single column)
- [ ] CV PDF link terdownload, bukan open in browser
- [ ] LinkedIn link buka di tab baru

---

### 4.3 Projects Index (`/projects`)

**Purpose:** Gallery komprehensif semua 10 proyek. Discovery + filter berdasarkan kategori.

**Target Persona:** Universal  
**Funnel Stage:** Interest → Consideration

**Above the Fold:**
- H1: "Proyek"
- Subtitle: "Dari sistem internal pabrik hingga SaaS — semua dibangun dari masalah nyata di lapangan."
- Filter pills: Semua | SaaS | Internal Tool | Dokumentasi | Automasi

**Section Breakdown:**

| # | Section | Komponen | Content |
|---|---|---|---|
| 1 | **Header** | H1 + subtitle + filter pills | Filter client-side via React state, tidak ada route change |
| 2 | **Project Grid** | `ProjectCard` ×10 | 3-col desktop, 2-col tablet, 1-col mobile |
| 3 | **CTA IMS** | Banner section | "Tertarik dengan IMS? Daftar waitlist →" |

**ProjectCard harus tampilkan:**
- Nama proyek
- Satu kalimat deskripsi
- Stack badges (maks 3)
- Kategori badge
- Status badge (Active / Archived / Coming Soon)
- Link ke detail page

**Kategori mapping:**
| Proyek | Kategori | Status |
|---|---|---|
| IMS | SaaS | Active |
| RCA Builder | Internal Tool | Active |
| DHL System | Internal Tool | Active |
| AM Step 4 | Internal Tool | Archived |
| Maintenance Window Planner | Internal Tool | Active |
| Smartway SW-P520 Technical Doc | Dokumentasi | Complete |
| RCM Deep Research Report | Dokumentasi | Complete |
| Kanban PR/PO Monitoring | Internal Tool | Active |
| Career Pathfinder | Side Project | Active |
| Financial Tracker | Side Project | Active |

**Acceptance Criteria:**
- [ ] Filter pills berfungsi client-side tanpa page reload
- [ ] "Semua" filter menampilkan 10 proyek
- [ ] Grid tidak ada overflow horizontal di mobile 375px
- [ ] Status badge warna konsisten (Active=success, Archived=muted, Complete=info)

---

### 4.4 Project Detail Template (`/projects/[slug]`)

**Purpose:** Deep dive per proyek — beri konteks problem, solution, dan lessons learned.

**Target Persona:** Persona 1 (technical validation), Persona 3 (learning dari pengalaman)  
**Funnel Stage:** Consideration → Conversion

**Section Breakdown:**

| # | Section | Komponen | Content |
|---|---|---|---|
| 1 | **Hero** | Full-width header | Nama proyek, kategori badge, status badge, stack badges, link (GitHub / Live / Demo jika ada) |
| 2 | **Overview** | 2-col layout | LEFT: Problem statement (apa masalahnya, konteks lapangan). RIGHT: Solution summary (apa yang dibangun) |
| 3 | **Screenshot/Demo** | Media section | Screenshot, video embed, atau diagram arsitektur. Placeholder jika belum ada |
| 4 | **Tech Stack Detail** | Badge grid + deskripsi | Setiap tech dengan alasan pemilihan (1 kalimat) |
| 5 | **Key Features** | Bullet list dengan ikon | 3–5 feature highlight paling penting |
| 6 | **Implementation Notes** | MDX content | Paragraf bebas — challenge teknis, trade-off yang diambil, hasil |
| 7 | **Lessons Learned** | Numbered list | 3 pelajaran konkret |
| 8 | **Related Projects** | `ProjectCard` mini ×2 | Proyek dengan overlap teknologi/domain |
| 9 | **CTA** | Button group | "Lihat Proyek Lain", "Hubungi Saya tentang ini" |

**Konten per proyek (sumber data: MDX file di `content/projects/[slug].mdx`):**

Setiap file MDX project harus mengandung frontmatter:
```mdx
---
title: string
slug: string
category: 'saas' | 'internal-tool' | 'documentation' | 'automation' | 'side-project'
status: 'active' | 'archived' | 'complete' | 'coming-soon'
stack: string[]
githubUrl?: string
liveUrl?: string
demoUrl?: string
highlight: string          ← satu kalimat (untuk ProjectCard)
featured: boolean          ← true untuk 3 yang muncul di homepage
---
```

**Acceptance Criteria:**
- [ ] Missing `githubUrl` → tombol tidak muncul (bukan link rusak)
- [ ] Screenshot placeholder muncul jika tidak ada media
- [ ] Related projects tidak menampilkan proyek itu sendiri
- [ ] Back navigation ke `/projects` berfungsi dengan scroll position preserved

---

### 4.5 Blog Index (`/blog`)

**Purpose:** Discovery konten thought leadership.

**Target Persona:** Persona 3 & 4 (primary), Universal (secondary)  
**Funnel Stage:** Awareness → Engagement

**Section Breakdown:**

| # | Section | Komponen | Content |
|---|---|---|---|
| 1 | **Header** | H1 + subtitle | "Blog — Catatan teknis tentang maintenance, reliability, dan software." |
| 2 | **Featured Post** | `BlogCard` large | Artikel terbaru atau yang di-pin |
| 3 | **Filter Pills** | Category filter | TPM/AM | Reliability | Industrial Tools | Career | Software |
| 4 | **Post Grid** | `BlogCard` standard | 2-col desktop, 1-col mobile. 6 post per page |
| 5 | **Pagination** | `Pagination` component | Previous / Next, nomor halaman |
| 6 | **Newsletter CTA** | Inline section | Di tengah grid setelah post ke-4 (bukan popup) |

**BlogCard harus tampilkan:**
- Judul artikel
- Excerpt (maks 120 karakter)
- Tanggal publish + estimasi reading time
- Tag pills (maks 2)
- Kategori

**Acceptance Criteria:**
- [ ] Filter pills berfungsi client-side
- [ ] Newsletter CTA muncul di antara post ke-4 dan ke-5
- [ ] Artikel tanpa tag tidak crash
- [ ] Reading time dihitung otomatis dari word count MDX

---

### 4.6 Blog Post Template (`/blog/[slug]`)

**Purpose:** Delivery konten thought leadership — nilai nyata untuk pembaca.

**Target Persona:** Persona 3 & 4  
**Funnel Stage:** Engagement → Loyalty

**Section Breakdown:**

| # | Section | Komponen | Content |
|---|---|---|---|
| 1 | **Post Header** | Header component | Judul, tanggal, reading time, tag pills, author chip |
| 2 | **MDX Content** | `MDXComponents` | Artikel itu sendiri |
| 3 | **Author Card** | `AuthorCard` | Foto Alif, bio 2 kalimat, LinkedIn + GitHub link |
| 4 | **Newsletter CTA** | Inline block | "Dapat artikel ini berguna? Subscribe untuk konten serupa." |
| 5 | **Share Buttons** | Social share | LinkedIn, Twitter/X, WhatsApp (paling relevan untuk audiens Indonesia) |
| 6 | **Related Posts** | `BlogCard` ×2 | Berdasarkan tag yang sama |

**Frontmatter MDX post:**
```mdx
---
title: string
slug: string
publishedAt: string          ← ISO date: "2026-05-20"
updatedAt?: string
excerpt: string              ← maks 160 karakter (untuk SEO meta description)
tags: string[]
category: string
featured: boolean
---
```

**Acceptance Criteria:**
- [ ] H1 hanya muncul satu kali (tidak duplikat antara frontmatter title dan konten MDX)
- [ ] Code blocks punya syntax highlighting (Shiki atau Rehype Pretty Code)
- [ ] Semua gambar dalam artikel punya alt text
- [ ] WhatsApp share link format: `https://wa.me/?text=[encoded title + url]`
- [ ] Artikel tidak ada dalam MDX → 404 page, bukan crash

---

### 4.7 IMS Landing (`/ims`)

**Purpose:** Full marketing page untuk SaaS IMS — convert visitor menjadi waitlist lead atau demo request.

**Target Persona:** Persona 2 (Bu Sari — SME owner) — primary  
**Funnel Stage:** Interest → Action

**Above the Fold:**
- Headline: "Sistem PM/CM untuk Pabrik Indonesia. Tanpa IT Department."
- Sub-headline: "IMS membantu tim maintenance Anda dokumentasikan kerusakan, jadwalkan perawatan, dan analisis akar masalah — dalam satu platform."
- CTA Primer: "Daftar Waitlist Gratis" (anchor ke form)
- CTA Sekunder: "Minta Demo" (anchor ke demo form)
- Status badge: "🚧 Coming Soon — Join Waitlist"

**Section Breakdown:**

| # | Section | Komponen | Content |
|---|---|---|---|
| 1 | **Hero** | `HeroSection` | Headline + sub + 2 CTA + status badge |
| 2 | **Problem Statement** | 3-card grid | Pain: (1) DH tidak terdokumentasi, (2) PM schedule di Excel/WhatsApp, (3) RCA tidak konsisten |
| 3 | **Solution — 3 Modul** | `FeatureGrid` | DHL (Defect Handling Log), PM Dashboard, RCA Builder. Per modul: ikon + nama + 3 bullet fitur |
| 4 | **How It Works** | 3-step flow | Step 1: Catat kerusakan → Step 2: Otomasi jadwal PM → Step 3: Analisis RCA terstruktur |
| 5 | **Pricing Table** | `PricingTable` | 3 tier: Freemium / Rp 1.5M / Rp 5M (lihat detail Section 7) |
| 6 | **Social Proof** | Placeholder cards | 2–3 slot testimonial kosong dengan label "Early adopter testimonial coming soon" |
| 7 | **Waitlist Form** | `IMSWaitlistForm` | Email + Nama + Role + Ukuran perusahaan + Industri (lihat detail Section 7) |
| 8 | **Demo Request Form** | `DemoRequestForm` | Nama + Email + Perusahaan + Problem statement + Urgency level |
| 9 | **FAQ** | `FAQAccordion` | 5 pertanyaan (lihat Section 7) |
| 10 | **Final CTA** | CTA block | "Belum siap? Follow kami di LinkedIn untuk update." |

**CTA Hierarchy:**
- Primary: "Daftar Waitlist Gratis" (di hero + setelah pricing)
- Secondary: "Minta Demo" (di hero + setelah modul section)
- Tertiary: LinkedIn follow

---

### 4.8 Contact (`/contact`)

**Purpose:** Titik kontak langsung — untuk hiring inquiry, kolaborasi, dan feedback IMS.

**Target Persona:** Persona 1 (hiring), Persona 2 (IMS inquiry)  
**Funnel Stage:** Decision

**Section Breakdown:**

| # | Section | Komponen | Content |
|---|---|---|---|
| 1 | **Header** | H1 + intro | "Mari Berkolaborasi — Saya terbuka untuk diskusi karier, kolaborasi teknis, dan feedback IMS." |
| 2 | **Contact Info** | Info cards | Email: (konfirmasi dengan user) \| WhatsApp: (konfirmasi) \| LinkedIn: linkedin.com/in/alifnurvian |
| 3 | **Contact Form** | `ContactForm` | Nama + Email + Subjek + Pesan + Honeypot field tersembunyi |
| 4 | **Response Time** | Info box | "Saya biasanya merespons dalam 1–2 hari kerja." |

**Acceptance Criteria:**
- [ ] Honeypot field `name="website"` ter-hidden via CSS (bukan `display:none` — pakai `position: absolute; opacity: 0`)
- [ ] Form submit POST ke `/api/contact` → simpan ke Supabase `contact_messages`
- [ ] Success state: pesan konfirmasi inline (bukan redirect)
- [ ] Error state: pesan error per field (React Hook Form + Zod)
- [ ] WhatsApp link format: `https://wa.me/62[nomor]?text=[encoded pesan awal]`

---

### 4.9 Now (`/now`)

**Purpose:** Personal transparency page — apa yang sedang Alif kerjakan sekarang. Baik untuk SEO long-tail dan membangun koneksi personal dengan pembaca.

**Target Persona:** Persona 3 & 4 (community building)  
**Funnel Stage:** Loyalty

**Section Breakdown:**

| # | Section | Content |
|---|---|---|
| 1 | **Header** | "Sekarang — Update terakhir: [tanggal]" |
| 2 | **Sedang Dibangun** | IMS + halaman ini |
| 3 | **Sedang Dipelajari** | Next.js, Supabase, FMECA advanced techniques |
| 4 | **Sedang Dibaca** | Buku/artikel terkini |
| 5 | **Fokus Karier** | Posisi yang sedang dilamar (opsional tingkat detail) |

> **Konsep "Now page":** Derek Sivers. Referensi: nownownow.com

**Acceptance Criteria:**
- [ ] Tanggal update jelas terlihat
- [ ] Konten bisa diedit via MDX file biasa (bukan hardcoded)

---

## Section 5 — Component Library

### 5.1 Layout Components

#### `Header`
```tsx
// Props
interface HeaderProps {
  transparent?: boolean  // untuk hero section overlay
}

// Variants: default (sticky, bg white/blur), transparent (di atas hero)
// Nav items: Projects | Blog | IMS | Contact
// CTA button: "Waitlist IMS" (primary, visible di tablet+)
// Mobile: hamburger menu → slide-in drawer
// Breakpoint hamburger: <768px
```

#### `Footer`
```tsx
// Props: none
// Content:
// - "Designed & Built by Alif Nurvian" (wajib, non-negotiable)
// - Link ke GitHub repo: github.com/alifnurvian212/alifnurvian-portfolio
// - Nav links: Projects | Blog | IMS | Privacy
// - Sosial: LinkedIn | GitHub
// - Copyright: "© [year] Alif Nurvian"
```

#### `MobileMenu`
```tsx
interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}
// Slide-in dari kanan, overlay backdrop
// Sama dengan nav desktop + CTA button full-width
```

#### `ThemeProvider`
```tsx
// Tidak ada dark mode di V1 — komponen ini placeholder untuk future
// Cukup wrap children, tidak ada toggle
```

---

### 5.2 Content Components

#### `ProjectCard`
```tsx
interface ProjectCardProps {
  title: string
  slug: string
  highlight: string           // satu kalimat
  stack: string[]             // maks 3 yang ditampilkan
  category: ProjectCategory
  status: ProjectStatus
  featured?: boolean          // variant lebih besar
}
// Variants: default (standard grid), featured (wider, lebih detail)
// Hover: border-primary + slight shadow elevation
// Click: navigate ke /projects/[slug]
```

#### `BlogCard`
```tsx
interface BlogCardProps {
  title: string
  slug: string
  excerpt: string
  publishedAt: string
  readingTime: number         // dalam menit
  tags: string[]
  category: string
  featured?: boolean          // variant besar untuk featured post
}
```

#### `TechBadge`
```tsx
interface TechBadgeProps {
  name: string
  variant?: 'default' | 'muted' | 'primary'
}
// Background: surface-alt, text: text-secondary
// Border radius: 2px (sesuai design system)
```

#### `Timeline`
```tsx
interface TimelineProps {
  items: TimelineItem[]
}
interface TimelineItem {
  date: string
  title: string
  company?: string
  description: string
  tags?: string[]
}
// Vertical timeline dengan dot connector
// Mobile: single column, dot di kiri
```

#### `ExperienceItem`
```tsx
interface ExperienceItemProps {
  role: string
  company: string
  period: string
  location: string
  highlights: string[]
}
```

#### `MDXComponents`
```tsx
// Override default HTML elements untuk styling konsisten:
// h2, h3, h4: dengan anchor link
// pre/code: syntax highlighted (Shiki)
// table: full-width, responsive scroll wrapper
// img: next/image wrapper dengan alt required
// blockquote: styled callout box
// a: external link opens in new tab + rel="noopener noreferrer"
```

---

### 5.3 Conversion Components

#### `CTAButton`
```tsx
interface CTAButtonProps {
  children: React.ReactNode
  variant: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string              // jika link
  onClick?: () => void       // jika button
  external?: boolean         // buka tab baru
  disabled?: boolean
}
// primary: bg-primary, text-white
// secondary: bg-surface-alt, text-text-primary
// outline: border-primary, text-primary, bg-transparent
// ghost: text-primary, no border, no bg
```

#### `NewsletterForm`
```tsx
// Props: variant ('inline' | 'full')
// Fields: email (required)
// Validation: Zod email schema
// Submit: POST /api/newsletter
// States: idle | loading | success | error
// Honeypot: hidden field "website"
```

#### `ContactForm`
```tsx
// Fields: name, email, subject, message, honeypot (hidden)
// Validation: semua required, email format, message min 10 chars
// Submit: POST /api/contact
// States: idle | loading | success | error
```

#### `IMSWaitlistForm`
```tsx
// Fields:
//   email: string (required)
//   name: string (required)
//   role: string (required) — select: Owner/Manager/Engineer/Other
//   company_size: string — select: <10/10-50/50-200/>200 karyawan
//   industry: string — select: Food & Beverage/Pharmaceutical/Automotive/Textile/Other
//   honeypot: hidden
// Submit: POST /api/ims-waitlist
// Success: redirect ke thank-you state + show next-step CTAs
```

#### `DemoRequestForm`
```tsx
// Fields:
//   name: string (required)
//   email: string (required)
//   company_name: string (required)
//   problem_statement: string (required, min 50 chars)
//   urgency: select — Exploring/3 bulan/1 bulan/ASAP
//   honeypot: hidden
// Submit: POST /api/demo-request
```

---

### 5.4 Marketing Components

#### `HeroSection`
```tsx
interface HeroSectionProps {
  headline: string
  subheadline: string
  primaryCTA: CTAConfig
  secondaryCTA?: CTAConfig
  badge?: string             // status badge text
  children?: React.ReactNode // additional content (form, stats, dll)
}
```

#### `FeatureGrid`
```tsx
interface FeatureGridProps {
  features: Feature[]
  columns?: 2 | 3
}
interface Feature {
  icon: LucideIcon
  title: string
  description: string
  bullets?: string[]
}
```

#### `PricingTable`
```tsx
interface PricingTableProps {
  tiers: PricingTier[]
  highlightIndex?: number    // tier yang di-highlight (index)
}
interface PricingTier {
  name: string
  price: string              // "Gratis" | "Rp 1.500.000"
  period?: string            // "/ bulan"
  description: string
  features: PricingFeature[]
  cta: CTAConfig
  highlighted?: boolean
}
```

#### `FAQAccordion`
```tsx
interface FAQAccordionProps {
  items: FAQItem[]
}
interface FAQItem {
  question: string
  answer: string             // bisa mengandung HTML/markdown basic
}
```

#### `TestimonialCard`
```tsx
interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  company: string
  avatar?: string
  placeholder?: boolean      // jika true, tampilkan "placeholder" styling
}
```

---

### 5.5 Utility Components

#### `SEOHead`
```tsx
// Diimplementasi via Next.js Metadata API (bukan komponen manual)
// Di setiap page.tsx:
export const metadata: Metadata = {
  title: string,
  description: string,        // maks 160 karakter
  openGraph: {
    title, description, images, type, url
  },
  twitter: {
    card: 'summary_large_image',
    title, description, images
  }
}
// OG image dinamis: via @vercel/og di /api/og/route.tsx
```

#### `StructuredData`
```tsx
// JSON-LD schemas yang diperlukan:
// - Person (halaman About + Homepage)
// - Article (setiap blog post)
// - SoftwareApplication (halaman /ims)
// - WebSite (root)
// Implementasi: <script type="application/ld+json"> di head setiap halaman
```

---

## Section 6 — Content Strategy

### Topic Pillars (5 Pillar)

| Pillar | Topik | Audiens Utama | Format |
|---|---|---|---|
| **P1: TPM/AM** | Autonomous Maintenance, Kaizen, OEE, 5S | Persona 3 (peer engineer) | Tutorial, Case Study |
| **P2: Reliability Engineering** | RCM, FMECA, RPN scoring, failure mode analysis | Persona 3, Persona 1 | Deep-dive, Tool Review |
| **P3: Industrial Tooling** | VFD, PLC, sensor, packaging machinery | Persona 3, Persona 4 | Tutorial, Explainer |
| **P4: Career Growth** | D3→S1 pathway, sertifikasi, leveling, salary negotiation | Persona 3, Persona 4 | Opinion, Guide |
| **P5: Software for Maintenance** | Build tools, Google Apps Script, no-code automation, database | Persona 3, Persona 4 | Tutorial, Case Study |

### Editorial Calendar Template

**Frekuensi:** 2 artikel per bulan (realistis dengan jadwal day job)

| Bulan | Artikel 1 | Artikel 2 |
|---|---|---|
| M+1 (launch) | *Seed article 1* | *Seed article 2* |
| M+2 | Pillar 1 | Pillar 5 |
| M+3 | Pillar 2 | *Seed article 3* |
| M+4 | Pillar 3 | Pillar 4 |
| M+5 | Pillar 1 (deep-dive) | Pillar 2 (tool review) |
| M+6 | Pillar 5 | Pillar 3 |

**Tip:** Siapkan **topic bank** di Notion (minimum 10 topik) sebelum launch, sehingga tidak pernah blank page saat jadwal nulis tiba.

### Content Types

| Tipe | Deskripsi | Estimasi Panjang | Contoh |
|---|---|---|---|
| **Case Study** | Problem → Solution → Result dengan data nyata | 1500–2500 kata | DHL System story |
| **Tutorial** | Step-by-step implementasi dengan kode/contoh konkret | 1000–2000 kata | Cara build FMECA table di Excel |
| **Deep Dive** | Analisis mendalam satu topik/konsep | 2000–3500 kata | Panduan lengkap RPN scoring |
| **Opinion Piece** | Pendapat dengan evidence-base, bukan rant | 800–1200 kata | Kenapa engineer harus bisa coding |
| **Tool Review** | Evaluasi tools dengan criteria objektif | 1000–1500 kata | Review: Limble vs UpKeep untuk SME Indonesia |

### Authorship Voice Guidelines

- **Analitis dan directive:** "Gunakan X, bukan Y, karena Z." Bukan "Anda bisa mempertimbangkan..."
- **Evidence-based:** Setiap klaim teknis harus ada data, pengalaman nyata, atau referensi
- **Structured:** Tabel, bullet list, dan sub-heading lebih diutamakan daripada paragraf panjang
- **No fluff:** Hapus semua kalimat yang tidak menambah informasi baru
- **Konteks Indonesia:** Selalu ground ke realitas industri lokal (harga, regulasi, ketersediaan spare part)

### 3 Seed Articles (Wajib Ada di Launch)

**Artikel 1: TPM/Reliability**
- **Judul:** "Mengenal FMECA: Panduan Praktis Risk Priority Number untuk Maintenance Engineer Indonesia"
- **Kategori:** Reliability Engineering (Pillar 2)
- **Outline:**
  1. Apa itu FMECA dan kapan harus dipakai
  2. Komponen RPN: Severity, Occurrence, Detection (skala + contoh nyata)
  3. Cara build FMECA table (template Excel disertakan)
  4. Studi kasus: FMECA untuk mesin VFFS packaging
  5. Langkah selanjutnya: Dari FMECA ke maintenance strategy
- **Target:** 1800 kata, tabel RPN, 1 contoh FMECA table lengkap

**Artikel 2: Case Study**
- **Judul:** "Dari Excel ke Database: Bagaimana Saya Membangun DHL System untuk 1,392 Equipment"
- **Kategori:** Software for Maintenance (Pillar 5)
- **Outline:**
  1. Problem: Defect log di WhatsApp dan Excel, tidak bisa diquery
  2. Keputusan: Google Apps Script + Sheets sebagai MVP
  3. Challenge teknis: Race condition di multi-user, solusi LockService
  4. Equipment hierarchy: Cara struktur 1,392 item
  5. Hasil: Sebelum vs sesudah dalam angka
  6. Lessons: Kapan pakai GAS vs proper database
- **Target:** 2000 kata, code snippet LockService, 1 diagram arsitektur

**Artikel 3: Career/Opinion**
- **Judul:** "Mengapa Maintenance Engineer Harus Bisa Coding (Dan Bagaimana Mulainya)"
- **Kategori:** Career Growth (Pillar 4)
- **Outline:**
  1. Problem: Engineer lapangan yang hanya rely pada vendor software
  2. Kasus: Tools yang saya build karena tidak ada yang bisa (atau terlalu mahal)
  3. Argumen: 10x multiplier — automation + data analysis + credibility
  4. Mulai dari mana: Google Apps Script sebagai on-ramp
  5. Roadmap: GAS → JavaScript → Python → framework pilihan
  6. Resources berbahasa Indonesia yang bisa dipakai sekarang
- **Target:** 1200 kata, opinionated, banyak contoh konkret

---

## Section 7 — IMS Landing Page Detail

### Value Proposition (Jobs-to-be-Done Framework)

| Job | Pain (Before IMS) | Gain (After IMS) |
|---|---|---|
| **Dokumentasi kerusakan** | Engineer tulis di WhatsApp, tidak terstruktur, tidak bisa dicari | Form terstandar, history per-equipment, searchable |
| **Jadwal PM** | Excel + reminder manual, sering missed | Dashboard PM otomatis, notifikasi sebelum due date |
| **Analisis RCA** | Why-why di whiteboard, hilang setelah meeting | Builder digital, terdokumentasi, bisa di-export |
| **Reporting ke manajemen** | Buat ulang setiap bulan dari multiple sumber | Dashboard real-time, laporan 1-click |

### 3 Modul IMS

**Modul 1: DHL (Defect Handling Log)**
- Catat kerusakan mesin dengan form terstandar
- Hierarchy equipment: Pabrik → Line → Mesin → Komponen
- Status tracking: Open → In Progress → Closed
- History log per equipment
- Export PDF untuk laporan

**Modul 2: PM Dashboard**
- Setup jadwal PM per equipment (harian/mingguan/bulanan)
- Status: Scheduled → Due → Overdue → Completed
- Checklist template per jenis equipment
- Kalender view + list view
- Notifikasi email sebelum due date

**Modul 3: RCA Builder**
- Template why-why analysis (5 Why)
- Tagging 4M1E (Man, Machine, Method, Material, Environment)
- Action item dengan PIC dan due date
- Status tracking action items
- Export PDF untuk dokumentasi

### Pricing Table

| Fitur | **Freemium** | **Starter — Rp 1.500.000/bln** | **Professional — Rp 5.000.000/bln** |
|---|:---:|:---:|:---:|
| Equipment (hierarki) | 50 | 500 | Unlimited |
| Pengguna | 2 | 10 | 50 |
| DHL (log/bulan) | 100 | Unlimited | Unlimited |
| PM Schedule | ✓ | ✓ | ✓ |
| RCA Builder | — | ✓ | ✓ |
| Export PDF | — | ✓ | ✓ |
| Dashboard Analytics | Basic | Standard | Advanced |
| Notifikasi Email | — | ✓ | ✓ |
| API Access | — | — | ✓ |
| Onboarding Support | — | Email | Dedicated |
| SLA Uptime | 99% | 99.5% | 99.9% |

**Tier yang di-highlight (recommended):** Starter (Rp 1.5M)

### FAQ IMS (5 Pertanyaan)

1. **Apakah IMS bisa dipakai tanpa IT department?**  
   Ya — IMS dirancang untuk dioperasikan oleh tim maintenance langsung dari browser atau HP, tanpa perlu instalasi atau konfigurasi teknis.

2. **Bagaimana keamanan data perusahaan saya?**  
   Data disimpan di Supabase (infrastruktur Postgres terenkripsi) dengan akses per-perusahaan yang terisolasi. Kami tidak menjual atau membagikan data Anda.

3. **Apakah ada kontrak jangka panjang?**  
   Tidak — berlangganan bulanan, bisa dibatalkan kapan saja.

4. **Mesin apa saja yang didukung?**  
   IMS bersifat agnostik terhadap jenis mesin — dapat digunakan untuk mesin VFFS, HFFS, conveyor, boiler, kompresor, atau equipment apa pun di pabrik Anda.

5. **Kapan IMS bisa mulai digunakan?**  
   Kami sedang dalam fase pengembangan aktif. Daftar waitlist untuk mendapat akses early bird dan notifikasi launch.

### Lead Capture Forms

**IMSWaitlistForm — Field Detail:**
```
email*        : text input, placeholder "email@perusahaan.com"
name*         : text input, placeholder "Nama Anda"
role*         : select
                options: Owner/Direktur | Manager/Supervisor | Engineer/Teknisi | Lainnya
company_size* : select
                options: <10 karyawan | 10-50 | 50-200 | >200
industry*     : select
                options: Makanan & Minuman | Farmasi | Otomotif | Tekstil | Kimia | Lainnya
website       : hidden (honeypot, tidak boleh diisi)
```

**DemoRequestForm — Field Detail:**
```
name*              : text input
email*             : text input
company_name*      : text input
problem_statement* : textarea, placeholder "Ceritakan masalah maintenance utama yang ingin Anda selesaikan...", min 50 chars
urgency*           : select
                     options: Baru eksplorasi | Dalam 3 bulan | Dalam 1 bulan | Secepatnya
website            : hidden (honeypot)
```

### Supabase Integration

**API Routes:**
- `POST /api/ims-waitlist` → insert ke `ims_waitlist`
- `POST /api/demo-request` → insert ke `demo_requests`

**Email via Resend (setelah submit):**
- Ke lead: Welcome email + "Apa yang akan datang di IMS" + link LinkedIn untuk follow update
- Ke owner (Alif): Notifikasi lead baru dengan detail form

**Thank-you State (inline, bukan redirect):**
```
✓ Terima kasih, [nama]! Kamu sudah terdaftar.
Kami akan kirim email konfirmasi ke [email].

Sambil menunggu:
→ Follow LinkedIn untuk update terbaru
→ Baca blog tentang maintenance engineering
→ Lihat proyek-proyek lain
```

---

## Section 8 — Non-Functional Requirements

| Kategori | Target | Cara Ukur |
|---|---|---|
| **LCP** | <2.5 detik | Lighthouse, PageSpeed Insights |
| **INP** | <200ms | CrUX data, Vercel Analytics |
| **CLS** | <0.1 | Lighthouse |
| **Lighthouse Score** | ≥95 (Performance, Accessibility, Best Practices, SEO) | Lighthouse CI |
| **SEO — Structured Data** | Person (About), Article (Blog), SoftwareApplication (IMS), WebSite (root) | Google Rich Results Test |
| **Accessibility** | WCAG 2.1 AA minimum | axe-core dalam test, manual keyboard nav check |
| **Keyboard Navigation** | Tab order logis, semua interaktif element accessible via keyboard | Manual QA checklist |
| **Focus Visible** | Focus ring visible di semua focusable elements | Visual QA |
| **Alt Text** | Semua `<img>` punya alt text (atau `alt=""` untuk dekoratif) | Lighthouse + manual audit |
| **Semantic HTML** | Proper heading hierarchy (h1→h2→h3), landmark roles | axe-core |
| **i18n Ready** | Bahasa Indonesia primer; komponen tidak hardcode string (pakai konstanta) | Code review |
| **Honeypot** | Semua form punya honeypot field tersembunyi | Code audit |
| **Rate Limiting** | API routes dilindungi Vercel Edge rate limit (maks 10 request/menit per IP) | Vercel config |
| **CSP Headers** | Content-Security-Policy header di semua responses | next.config.js headers() |
| **HTTPS** | Forced HTTPS via Vercel (otomatis) | Browser check |
| **Privacy** | Halaman `/privacy` ada, newsletter opt-in explicit, tidak ada cookie tracking | Manual review |
| **UU PDP 27/2022** | Explicit consent di form, data purpose dinyatakan jelas | Legal review sederhana |
| **Mobile-first** | Desain mulai dari 375px, scale up | Chrome DevTools responsive mode |
| **Breakpoints** | 640px (sm), 768px (md), 1024px (lg), 1280px (xl) | Tailwind default breakpoints |
| **Browser Support** | Chrome, Safari, Firefox, Edge — 2 versi terakhir | BrowserStack atau manual |

---

## Section 9 — Technical Architecture

### Folder Structure Lengkap

```
alifnurvian-portfolio/
│
├── app/                          ← Next.js App Router
│   ├── layout.tsx                ← Root layout (font, analytics)
│   ├── page.tsx                  ← Homepage
│   ├── globals.css               ← Base styles + Tailwind directives
│   ├── about/page.tsx
│   ├── projects/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── ims/page.tsx
│   ├── contact/page.tsx
│   ├── now/page.tsx
│   ├── privacy/page.tsx
│   └── api/
│       ├── newsletter/route.ts
│       ├── ims-waitlist/route.ts
│       ├── demo-request/route.ts
│       ├── contact/route.ts
│       └── og/route.tsx          ← Dynamic OG image via @vercel/og
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── MobileMenu.tsx
│   │   └── Navigation.tsx
│   ├── content/
│   │   ├── ProjectCard.tsx
│   │   ├── BlogCard.tsx
│   │   ├── TechBadge.tsx
│   │   ├── Timeline.tsx
│   │   ├── ExperienceItem.tsx
│   │   └── MDXComponents.tsx
│   ├── conversion/
│   │   ├── CTAButton.tsx
│   │   ├── NewsletterForm.tsx
│   │   ├── ContactForm.tsx
│   │   ├── IMSWaitlistForm.tsx
│   │   └── DemoRequestForm.tsx
│   ├── marketing/
│   │   ├── HeroSection.tsx
│   │   ├── FeatureGrid.tsx
│   │   ├── PricingTable.tsx
│   │   ├── FAQAccordion.tsx
│   │   └── TestimonialCard.tsx
│   └── utility/
│       └── StructuredData.tsx
│
├── content/                      ← MDX content (Git-versioned)
│   ├── projects/
│   │   ├── ims-integrated-maintenance-system.mdx
│   │   ├── rca-builder.mdx
│   │   ├── dhl-system.mdx
│   │   └── ... (10 total)
│   └── blog/
│       ├── mengenal-fmeca-panduan-praktis-rpn.mdx
│       ├── dari-excel-ke-database-dhl-system.mdx
│       └── mengapa-maintenance-engineer-harus-coding.mdx
│
├── lib/
│   ├── supabase.ts               ← Supabase client (browser + server)
│   ├── mdx.ts                    ← MDX parsing utilities
│   ├── resend.ts                 ← Resend email client
│   ├── validations.ts            ← Zod schemas (form validations)
│   └── utils.ts                  ← Helper functions (cn, formatDate, dll)
│
├── public/
│   ├── cv-alif-nurvian.pdf       ← CV untuk download
│   ├── og-default.png            ← Default OG image (1200×630)
│   └── images/
│       └── projects/             ← Screenshot proyek
│
├── types/
│   └── index.ts                  ← TypeScript types global
│
├── .env.example                  ← Template environment variables
├── .env.local                    ← Tidak dicommit (gitignored)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── LICENSE                       ← MIT (kode) + CC BY-NC 4.0 (konten)
├── NOTICE                        ← Atribusi authorship eksplisit
└── PRD.md                        ← File ini
```

### Environment Variables (`.env.example`)

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://[project-id].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here  # Server-only

# Resend (transactional email)
RESEND_API_KEY=re_your_api_key_here
RESEND_FROM_EMAIL=noreply@alifnurvian.dev
RESEND_OWNER_EMAIL=your_personal_email@gmail.com

# Plausible Analytics
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=alifnurvian-portfolio.vercel.app

# App
NEXT_PUBLIC_APP_URL=https://alifnurvian-portfolio.vercel.app
NEXT_PUBLIC_GITHUB_URL=https://github.com/alifnurvian212/alifnurvian-portfolio
```

### Supabase Schema — SQL DDL

```sql
-- Table 1: Newsletter Subscribers
CREATE TABLE newsletter_subscribers (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email       TEXT NOT NULL UNIQUE,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  source      TEXT DEFAULT 'website',  -- 'homepage' | 'blog' | 'ims' | 'contact'
  confirmed   BOOLEAN DEFAULT FALSE,
  unsubscribed_at TIMESTAMPTZ
);

-- Table 2: IMS Waitlist
CREATE TABLE ims_waitlist (
  id            UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL,
  role          TEXT NOT NULL,        -- 'owner' | 'manager' | 'engineer' | 'other'
  company_size  TEXT NOT NULL,        -- '<10' | '10-50' | '50-200' | '>200'
  industry      TEXT NOT NULL,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  source        TEXT DEFAULT 'ims_page'
);

-- Table 3: Demo Requests
CREATE TABLE demo_requests (
  id                 UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name               TEXT NOT NULL,
  email              TEXT NOT NULL,
  company_name       TEXT NOT NULL,
  problem_statement  TEXT NOT NULL,
  urgency            TEXT NOT NULL,   -- 'exploring' | '3months' | '1month' | 'asap'
  created_at         TIMESTAMPTZ DEFAULT NOW(),
  status             TEXT DEFAULT 'new',  -- 'new' | 'contacted' | 'demo_scheduled' | 'closed'
  notes              TEXT            -- internal notes, diisi manual
);

-- Table 4: Contact Messages
CREATE TABLE contact_messages (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  subject     TEXT NOT NULL,
  message     TEXT NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  status      TEXT DEFAULT 'unread',  -- 'unread' | 'read' | 'replied'
  replied_at  TIMESTAMPTZ
);

-- Indexes
CREATE INDEX idx_newsletter_email ON newsletter_subscribers(email);
CREATE INDEX idx_ims_waitlist_email ON ims_waitlist(email);
CREATE INDEX idx_demo_created_at ON demo_requests(created_at DESC);
CREATE INDEX idx_contact_status ON contact_messages(status);
```

### Row Level Security (RLS) Policies

```sql
-- Enable RLS pada semua tabel
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE ims_waitlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE demo_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Policy: INSERT boleh dari semua (anon key untuk form submissions)
CREATE POLICY "Allow public insert newsletter"
  ON newsletter_subscribers FOR INSERT
  TO anon WITH CHECK (true);

CREATE POLICY "Allow public insert ims_waitlist"
  ON ims_waitlist FOR INSERT
  TO anon WITH CHECK (true);

CREATE POLICY "Allow public insert demo_requests"
  ON demo_requests FOR INSERT
  TO anon WITH CHECK (true);

CREATE POLICY "Allow public insert contact_messages"
  ON contact_messages FOR INSERT
  TO anon WITH CHECK (true);

-- Policy: SELECT, UPDATE, DELETE hanya via service_role (admin/server)
-- (Tidak ada SELECT policy untuk anon — data tidak dapat dibaca publik)
-- Service role key di server-side API routes punya akses penuh secara default
```

### Data Flow Diagrams

**Form Submit Flow:**
```
User fills form (browser)
  → React Hook Form + Zod validation (client-side)
  → POST /api/[form-type] (Next.js API Route, server-side)
      → Honeypot check: jika terisi → return 200 tanpa action (silent fail)
      → Zod re-validate server-side
      → Supabase INSERT via service_role key
      → Resend: kirim email konfirmasi ke user
      → Resend: kirim notifikasi ke owner
  → Return { success: true } ke client
  → Update form state → show success message
```

**MDX Content Flow:**
```
Author menulis .mdx di content/
  → git commit & push ke GitHub
  → Vercel webhook trigger build
  → next build: `lib/mdx.ts` parse MDX files
      → gray-matter extract frontmatter
      → next-mdx-remote compile MDX
      → Static generation: generateStaticParams() untuk semua slug
  → Deploy ke Vercel CDN
  → Halaman tersedia sebagai static HTML
```

**Deployment Pipeline:**
```
git push origin main
  → GitHub Actions (opsional: lint + typecheck)
  → Vercel webhook
  → Vercel build (next build)
  → Preview URL digenerate jika branch bukan main
  → Auto-deploy ke production jika push ke main
  → Plausible analytics aktif di production domain
```

### next.config.js (Security Headers)

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://plausible.io",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https:",
              "font-src 'self'",
              "connect-src 'self' https://*.supabase.co https://api.resend.com https://plausible.io",
            ].join('; '),
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
```

### Tailwind Config (Design System Tokens)

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          base: '#EDF5FC',
          alt:  '#E4EFF9',
        },
        card: '#FFFFFF',
        primary: {
          DEFAULT: '#2471A3',
          dark:    '#1A5276',
          light:   '#AED6F1',
          subtle:  '#D6EAF8',
        },
        success:  '#1E8449',
        warning:  '#C97A08',
        danger:   '#CB4335',
        info:     '#2874A6',
        accent: {
          high:      '#E67E22',
          highlight: '#1A9E9E',
        },
        text: {
          primary:   '#1C2B38',
          secondary: '#4A6278',
          muted:     '#7D96A8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      borderRadius: {
        DEFAULT: '6px',
        card:    '12px',
        badge:   '2px',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(0 0 0 / 0.1)',  // shadow-sm max
      },
    },
  },
  plugins: [],
}

export default config
```

### Authorship Branding — Implementation Checklist

```tsx
// app/layout.tsx — Hidden HTML comment di <head>
// Diimplementasi via next/head atau metadata
// Gunakan <meta name="author" content="Alif Nurvian" />

// app/layout.tsx — Root metadata
export const metadata: Metadata = {
  authors: [{ name: 'Alif Nurvian', url: 'https://github.com/alifnurvian212' }],
  creator: 'Alif Nurvian',
  // ...
}

// components/layout/Footer.tsx
// "Designed & Built by Alif Nurvian"
// Link ke github.com/alifnurvian212/alifnurvian-portfolio

// public/index.html (generated) — hidden comment:
<!-- Built with Next.js by Alif Nurvian — https://github.com/alifnurvian212 -->
// Diimplementasi via custom Document atau metadata injection
```

---

## Section 10 — Phased Roadmap

| Phase | Durasi | Deliverables | Acceptance Criteria |
|---|---|---|---|
| **Phase 1 — Foundation** | Minggu 1–2 | Setup repo + Tailwind design system, Header/Footer, Homepage, About, Projects Index + 10 Detail pages (static content), Contact, sitemap.xml, robots.txt | 4+ halaman live di Vercel, Lighthouse ≥90, semua halaman responsive di 375px–1280px |
| **Phase 2 — Content Engine** | Minggu 3–4 | Blog setup (MDX + parsing), 3 seed articles published, BlogCard + BlogPost template, Newsletter form + Supabase integration, RSS feed | Blog functional dengan 3 post live, newsletter capture tersimpan ke Supabase, RSS valid |
| **Phase 3 — IMS Landing** | Minggu 5–6 | `/ims` page lengkap (semua section), IMSWaitlistForm + DemoRequestForm, Supabase integration untuk kedua form, Resend welcome email, Thank-you state | Lead capture end-to-end: submit → Supabase tersimpan → email terkirim, form error handling berfungsi |
| **Phase 4 — Polish & Launch** | Minggu 7 | Plausible analytics, dynamic OG images (@vercel/og), JSON-LD structured data (4 schema types), /privacy page, /now page, final QA checklist, domain pointing (opsional), public launch announcement | Lighthouse ≥95 semua kategori, semua NFR terpenuhi, Rich Results Test valid, soft launch di LinkedIn |
| **Phase 5 — Iterasi** | Ongoing | 2 artikel/bulan, optimasi berdasarkan analytics, testimonial IMS saat ada, A/B testing CTA | Min. 2 artikel/bulan, waitlist growth tracked, Core Web Vitals all green di CrUX |

---

## Section 11 — Success Metrics & KPIs

| Tujuan | Metric | Target 3 Bulan | Target 6 Bulan | Tools |
|---|---|---|---|---|
| **Showcase** | Project page views/bulan | 500 | 1.500 | Plausible |
| **Thought Leadership** | Newsletter subscribers | 50 | 200 | Supabase |
| **IMS Lead Gen** | Waitlist signups | 25 | 100 | Supabase |
| **IMS Lead Gen** | Demo requests | 5 | 20 | Supabase |
| **Career** | CV downloads | 15 | 50 | Plausible (event tracking) |
| **SEO** | Google rank "alif nurvian" | Top 5 | Top 1 | Google Search Console |
| **SEO** | Organic search traffic | 100/bulan | 500/bulan | Plausible |
| **Performance** | Core Web Vitals (CrUX) | All green | All green | PageSpeed Insights |
| **Content** | Avg. blog time on page | >2 menit | >3 menit | Plausible |

**Tracking Events di Plausible (custom events):**

```js
// Events yang perlu di-fire manual:
plausible('CV Download')
plausible('Newsletter Subscribe', { props: { source: 'homepage' } })
plausible('IMS Waitlist Signup')
plausible('Demo Request Submit')
plausible('Contact Form Submit')
```

---

## Section 12 — Out of Scope (V1)

Item berikut **tidak** dibangun di V1 — eksplisit agar tidak scope creep:

| Item | Catatan untuk V2 |
|---|---|
| E-commerce / payment | Jika IMS mulai monetisasi, pertimbangkan Stripe atau Xendit |
| Multi-author blog / CMS UI | Tetap file-based MDX; pertimbangkan Contentlayer atau Sanity di V2 |
| Native mobile app | Landing page sudah mobile-first |
| IMS product itu sendiri | Hanya landing page — produk di-develop di repo terpisah |
| Comment system di blog | V2: Giscus (GitHub Discussions-based, gratis, developer-friendly) |
| Full-text search | V2: Pagefind (static search, gratis) atau Algolia |
| Dark mode | V2 — Steel Blue Light Theme saja untuk V1 |
| Authentication / user accounts | Tidak relevan untuk V1 (pure marketing + portfolio) |
| Multilingual (EN) | Struktur i18n-ready tapi implementasi ditunda ke V2 |
| Tes otomatis (unit/e2e) | Pertimbangkan Playwright untuk critical flow di V2 |

---

## Section 13 — Open Questions & Risks

| Item | Risiko | Mitigasi |
|---|---|---|
| **Domain `alifnurvian.com`** | Low | Gunakan Vercel subdomain gratis untuk launch; cek ketersediaan `alifnurvian.dev` di Porkbun (~Rp 130.000/tahun) sebagai upgrade path |
| **Foto profesional untuk About page** | Medium | Placeholder dulu dengan background gradient + inisial; schedule sesi foto setelah Phase 4 |
| **Legal: showcase proyek KBU** | Low-Medium | Berdasarkan konfirmasi: tampilkan *konsep dan pendekatan*, bukan data internal (produksi, supplier, HR). Tidak ada screenshot internal system yang mengandung data sensitif |
| **Time commitment vs day job** | Medium | Phased approach 5–8 jam/minggu; Phase 1 adalah yang terberat (setup). Gunakan weekends sebagai sprint utama |
| **IMS belum production-ready** | Low | Landing page sengaja "Coming Soon + Waitlist" — justru membangun buzz sebelum launch |
| **Konten blog konsisten** | High | Setup topic bank di Notion (min. 10 topik) SEBELUM launch; editorial calendar template sudah disertakan di Section 6 |
| **Email + WhatsApp di Contact page** | Low | Konfirmasi nomor dan email yang ingin ditampilkan publik sebelum deploy Phase 1 |
| **Supabase free tier limits** | Low | Free tier Supabase: 500MB storage, 2GB bandwidth, 50MB database — lebih dari cukup untuk traffic V1. Monitor saat traffic meningkat di Phase 5 |

---

## Authorship Declaration

**Designed & Built by Alif Nurvian**  
Repository: [github.com/alifnurvian212/alifnurvian-portfolio](https://github.com/alifnurvian212/alifnurvian-portfolio)

Seluruh kode dalam repository ini dilisensikan di bawah **MIT License**.  
Seluruh konten blog dan tulisan dilisensikan di bawah **CC BY-NC 4.0**.  
Lihat file `LICENSE` dan `NOTICE` di root repository untuk detail lengkap.

---

*PRD ini disiapkan untuk digunakan sebagai blueprint implementasi langsung. Setiap section dirancang agar dapat di-paste ke Claude Code untuk generate kode tanpa ambiguity tambahan.*
