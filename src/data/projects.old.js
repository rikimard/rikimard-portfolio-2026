// `images` = daftar gambar project (taruh file di public/projects/). Lebih dari 1 gambar
// otomatis jadi slider. `gradient` hanya dipakai sebagai placeholder selama `images` kosong.
// `bg` = warna latar lembut kartu, `link` = URL studi kasus (null = ikon link disembunyikan).
// `frame` = 'browser' (default, screenshot mentah dibungkus jendela browser; `address` = teks
// di address bar) atau 'device' (gambar sudah mockup perangkat transparan, tampil utuh).
// Item `images` boleh string atau { src, address } bila address bar beda tiap slide.
// `phone` = screenshot versi mobile yang ditampilkan di depan jendela desktop (opsional).
export const projects = [
  {
    id: 1,
    title: 'Design System',
    desc: 'A UI component library for internal products, helping teams build consistent interfaces faster.',
    categories: ['Design system', 'Component library'],
    bg: '#fdeef5',
    images: [
      // DUMMY — contoh untuk melihat slider, ganti dengan gambar asli
      '/projects/dummy/design-system-1.svg',
      '/projects/dummy/design-system-2.svg',
      '/projects/dummy/design-system-3.svg',
    ],
    gradient: 'linear-gradient(135deg, #E83C91, #f59ac4)',
    link: null,
    tools: ['Figma'],
    fonts: ['Inter'],
  },
  {
    id: 2,
    title: 'Vehicle Detection',
    desc: 'V-Track, a dashboard that turns vehicle detections from multiple CCTV cameras into traffic statistics that are easy to read.',
    categories: ['Dashboard design', 'Computer vision'],
    bg: '#e9eef6',
    // 2 slide; address bar ikut berganti sesuai halaman
    images: [
      { src: '/projects/vehicle-detection-1.webp', address: 'app.v-track.id/twin' },
      { src: '/projects/vehicle-detection-2.webp', address: 'app.v-track.id/statistics-summary' },
    ],
    frame: 'browser',
    gradient: 'linear-gradient(135deg, #1f2937, #6b7280)',
    link: null,
    tools: ['Figma'],
    fonts: ['Inter'],
  },
  {
    id: 3,
    title: 'Call Center AI',
    desc: 'Sigab AI takes citizen reports through a WhatsApp chatbot, then sorts them by urgency and service type on a real-time command center dashboard.',
    categories: ['Dashboard design', 'AI product'],
    bg: '#e8f7ee',
    // 1 slide: dashboard desktop + chat WhatsApp versi mobile ditumpuk di depannya
    images: ['/projects/callcenter-ai.webp'],
    phone: '/projects/whatsapp-callcenter.webp',
    frame: 'browser',
    address: 'sigab.ai/dashboard',
    gradient: 'linear-gradient(135deg, #14532d, #4d8f6a)',
    link: null,
    tools: ['Figma'],
    fonts: ['Source Sans 3'],
  },
  {
    id: 4,
    title: 'Wedding Designer Web',
    desc: 'A website for RD Dekorasi Palembang, a wedding decoration and makeup service, with a short flow that takes couples straight to WhatsApp.',
    categories: ['Web design', 'Landing page'],
    bg: '#fbf1ec',
    // 1 slide: website desktop + versi mobile ditumpuk di depannya
    images: ['/projects/wedding-designer-web.webp'],
    phone: '/projects/weeding-designer-mobile.webp',
    frame: 'browser',
    address: 'RD Dekorasi Palembang',
    gradient: 'linear-gradient(135deg, #8a5a44, #e3b8a3)',
    link: null,
    tools: ['Figma'],
    fonts: ['Cormorant Garamond', 'Montserrat'],
  },
]
