// Sumber: CV Riki Mardiyanto.pdf
export const profile = {
  name: 'Riki Mardiyanto',
  role: 'Product Designer',
  location: 'Palembang, Indonesia',
  phone: '+6285896297283',
  phoneDisplay: '+62 858-9629-7283',
  email: 'rikimardiyanto@outlook.com',
  linkedin: 'https://www.linkedin.com/in/riki-mardiyanto-222b67162/',
}

// `archiveOnly` = hanya tampil di halaman Archives, tidak di halaman utama
export const experiences = [
  {
    company: 'PKIT',
    logo: '/logos/Icon%20PKIT.svg',
    role: 'Product Designer',
    period: 'Jan 2024 – Present',
    year: '2024',
    summary: 'Designed and delivered 30+ projects across sectors, from wireframe to code.',
    points: [
      'Led the design and execution of 30+ projects across sectors, including scalable SaaS products, collaborating across teams to deliver consistent, efficient, implementation-ready UI/UX solutions.',
      'Coordinated the design team to maintain design fidelity at every stage, from wireframes to final high-fidelity prototypes in Figma and Claude Code.',
      'Designed and built projects from design through code implementation using AI coding agents.',
    ],
  },
  {
    company: 'Tokenmind',
    logo: '/logos/tokenminds-logo.webp',
    role: 'Part-time UI/UX Designer',
    period: 'Sep 2023 – Feb 2024',
    year: '2023',
    summary: 'Mobile and web interfaces for international clients.',
    points: [
      'Designed user interfaces for mobile and web platforms for international clients, focusing on a consistent user experience across platforms.',
    ],
  },
  {
    company: 'Alterra Academy',
    logo: '/logos/alterra-academy-logo.jpeg',
    logoFull: true, // logo berlatar penuh: isi kotak tanpa bingkai putih
    role: 'UI/UX Designer',
    period: 'Jun 2022 – Aug 2023',
    year: '2022',
    summary: 'The Axiapp mobile app and web dashboard for XL Axiata.',
    points: [
      'Designed the UI/UX of the Axiapp mobile app (iOS/Android) and web dashboard for XL Axiata, from user research to final design.',
      'Coordinated across teams (engineering, business, marketing and project management) to make sure the results met user needs and business goals.',
    ],
  },
  {
    company: 'SCAFOL',
    logo: '/logos/scafol.webp',
    logoFull: true,
    role: 'UI/UX Designer',
    period: 'Feb 2020 – Jun 2022',
    year: '2020',
    summary: 'Multi-platform (web, mobile, desktop) wireframes, mockups, and prototypes based on user feedback and business needs.',
    archiveOnly: true,
  },
  {
    company: 'PT. Pelabuhan Indonesia II (Persero)',
    logo: '/logos/ipc.webp',
    role: 'Web Designer (Internship)',
    period: 'Aug 2017 – Sep 2017',
    year: '2017',
    summary: 'Redesigned the company profile website with Bootstrap and WordPress to improve its functionality, user experience, and visual appeal.',
    archiveOnly: true,
  },
]

export const education = {
  school: 'UIN Raden Fatah Palembang',
  logo: '/logos/uin-raden-fatah.webp',
  degree: "Bachelor's – Information Systems",
  period: '2014 – 2019',
}

export const skills = [
  {
    title: 'Design',
    items: [
      'Userflow', 'Wireframing', 'Persona', 'Information Architecture',
      'Usability Testing', 'UI Design', 'Illustration', 'Mockup', 'Prototyping',
    ],
  },
  {
    title: 'Development',
    items: [
      'HTML', 'CSS', 'JavaScript', 'React', 'Laravel (basic)', 'MySQL',
      'Supabase', 'Webflow', 'WordPress', 'MCF',
    ],
  },
  {
    title: 'Tools',
    items: [
      'Figma', 'Claude Code', 'Adobe XD', 'Adobe Illustrator', 'Wireframe.cc',
      'Notion', 'Google Docs', 'Marvel App', 'Antigravity',
    ],
  },
]

// Ditampilkan di section Skills halaman utama
export const technicalSkills = [
  'React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap',
  'Meta API Integration', 'AI coding agents (Claude Code / Gemini CLI)', 'Figma', 'Git', 'Supabase', 'Vercel',
  'Shared Hosting', 'UI Design', 'UX Design', 'UX Research', 'Wireframing',
]
