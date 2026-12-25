// Konten disalin dari project new-porto. Isi studi kasus ada di src/content/projects/<slug>.md,
// gambarnya di public/projects/<slug>/. Data project sebelumnya: projects.old.js.
//
// Urutan = urutan tampil: dari yang paling baru.
// `bg` = warna latar lembut kotak kartu, diambil dari warna khas project.
// `shots` = screenshot polos di kartu halaman utama. `device`: 'desktop' (1 gambar) atau
// 'mobile' (3 layar ponsel berjajar) atau 'android' (gambar sudah berbingkai, transparan). `banner` = gambar besar di atas halaman studi kasus.
export const projects = [
  {
    slug: 'call-center-ai',
    title: 'Call Center AI',
    caseStudyTitle: 'Designing an AI-Assisted Call Center for Public Reports',
    subtitle: 'A dashboard where an AI agent answers citizens on WhatsApp, turns real incidents into tickets, and lets operators step in whenever a human is needed.',
    category: 'Web Platform',
    client: 'B2B SaaS Product',
    year: '2026',
    role: 'Product Designer & Prototyper',
    services: 'Product Design, Design System, React, Tailwind CSS, AI Coding',
    logo: '/projects/call-center-ai/logo-headset.webp',
    logoFull: true, // logo sudah punya kotak sendiri, tanpa alas putih
    banner: '/projects/call-center-ai/banner.webp',
    shots: ['/projects/call-center-ai/inbox.webp'],
    bannerCaption: 'Figure 1: The operator dashboard and the ticket detail drawer. All names, numbers, and locations are sample data.',
    bg: '#d9d6f7',
    device: 'desktop',
  },
  {
    slug: 'costlabs',
    title: 'CostLabs',
    caseStudyTitle: 'Designing an AI Tool for Cost Estimation',
    subtitle: 'CostLabs.ai is an AI-powered dashboard that connects directly to technical documents, instantly extracting volumes and generating a Bill of Quantities (RAB). It empowers Estimators, Quantity Surveyors, and Contractors to ditch manual spreadsheets, allowing them to focus on strategic pricing and winning tenders.',
    category: 'Web Platform',
    client: 'CostLabs.ai',
    year: '2026',
    role: 'Product & UI/UX Designer',
    services: 'Pen & Paper, AI UI Generators (v0.dev), Prototyping',
    logo: '/projects/costlabs/logo.webp',
    banner: '/projects/costlabs/cover.webp',
    bannerCaption: 'Figure 1: The finished cost estimate (RAB). Project data is sample data.',
    shots: ['/projects/costlabs/rab-screen.webp'],
    bg: '#cfe0fb',
    device: 'desktop',
  },
  {
    slug: 'giwang-sumsel',
    title: 'Giwang Sumsel App',
    caseStudyTitle: 'Giwang Sumsel — UI Case Study',
    subtitle: 'Redesign of the Official Tourism App of South Sumatra Province',
    category: 'Mobile Design',
    client: 'Department of Tourism',
    year: '2024',
    role: 'UI Designer',
    services: 'UI Redesign, Heuristic Evaluation, Benchmarking',
    logo: '/projects/giwang-sumsel/logo.webp',
    banner: '/projects/giwang-sumsel/banner.webp',
    shots: ['/projects/giwang-sumsel/screen-1.webp', '/projects/giwang-sumsel/screen-2.webp', '/projects/giwang-sumsel/screen-3.webp'],
    bg: '#f5e3bd',
    device: 'mobile',
    metrics: [
      { value: '+50%', label: 'Tourist Registrations' },
      { value: '4.8★', label: 'App Store Rating' },
      { value: '100+', label: 'Mapped Heritage Spots' },
    ],
  },
  {
    slug: 'axiapp',
    title: 'Axiapp Dynamic Rewards',
    category: 'Mobile Design',
    client: 'XL Axiata',
    year: '2023',
    role: 'Lead UI/UX Designer',
    services: 'Gamification, Interaction Design, User Research',
    logo: '/projects/axiapp/logo.webp',
    banner: '/projects/axiapp/banner.webp',
    shots: ['/projects/axiapp/android-1.webp', '/projects/axiapp/android-2.webp', '/projects/axiapp/android-3.webp'],
    bg: 'radial-gradient(ellipse 75% 100% at 50% 100%, #ffffff 0%, #a3c7ff 50%, #5587d3 100%)', // sama dengan banner
    device: 'android',
  },
]
