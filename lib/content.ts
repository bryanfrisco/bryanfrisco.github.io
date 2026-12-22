// All copy for the site, in English (default) and Indonesian.
// Every fact here comes from Bryan's CV, his repositories or what he confirmed;
// nothing is estimated. Keep both languages in the same shape.

export type Lang = 'en' | 'id';

export type Project = {
  id: string;
  title: string;
  status: string;
  summary: string;
  contribution: string[];
  stack: string[];
  links: { label: string; href: string }[];
  privateNote?: string;
  media:
    | { kind: 'shots'; items: { src: string; w: number; h: number; alt: string }[]; caption: string }
    | { kind: 'phones'; items: { src: string; w: number; h: number; alt: string }[]; caption: string }
    | { kind: 'list'; heading: string; items: string[] };
};

export type SmallProject = {
  title: string;
  kind: string;
  summary: string;
  stack: string;
  href?: string;
  image?: { src: string; w: number; h: number; alt: string };
};

const GH = 'https://github.com/bryanfrisco';

const en = {
  meta: {
    title: 'Bryan Frisco Peraira | Full-stack Developer, ERP, Backend & Mobile',
    description:
      'Bryan Frisco Peraira is a full-stack developer in Jakarta who builds Odoo ERP modules, backend services, and web and mobile apps, from the database to the screen. Open to full-time and freelance work.',
  },
  ui: {
    skip: 'Skip to content',
    nav: { work: 'Work', experience: 'Experience', about: 'About', contact: 'Contact' },
    talk: "Let's talk",
    menu: 'Menu',
    close: 'Close',
    langSwitch: 'Baca dalam Bahasa Indonesia',
    langShort: 'ID',
    top: 'Back to top',
    privateRepo: 'Private repository',
    source: 'Source',
    live: 'Live site',
  },
  hero: {
    fullName: 'Bryan Frisco Peraira, Jakarta',
    role: 'Full-stack Developer, ERP, Backend & Mobile',
    intro:
      'I build business software people use every day: Odoo modules, web and mobile apps. My helpdesk and IT asset apps run in production at PT Stargate Pasific Resources.',
    ctaWork: 'View my work',
    ctaCv: 'Get my CV',
    scroll: 'Scroll',
    status: 'Open to full-time and freelance work. Remote-friendly.',
    photoAlt: 'Black and white portrait of Bryan Frisco Peraira',
  },
  about: {
    label: 'About me',
    statement:
      'I learned full-stack development, from ERP backends to web and mobile screens, because my office needed it. Today the modules I build are used across the company, every day.',
    body:
      "I joined the Corporate IT team at PT Stargate Pasific Resources as an intern in February 2026. The company runs on Odoo, so I learned Python, OWL and PostgreSQL by solving real problems for finance, procurement and HR. That's still how I work: learn what the job needs, ship it through staging and user testing, then stay close to the people using it.",
    facts: [
      { k: 'Based in', v: 'Jakarta, Indonesia' },
      { k: 'Currently', v: 'IT Intern, Corporate IT, PT Stargate Pasific Resources' },
      { k: 'Studying', v: 'Informatics Engineering, Universitas Esa Unggul' },
      { k: 'Open to', v: 'Full-time and freelance, remote-friendly' },
    ],
  },
  work: {
    label: 'Selected work',
    title: 'Systems in production, and the projects that got me there.',
    of: 'of',
    projects: [
      {
        id: 'helpdesk',
        title: 'CITE Helpdesk',
        status: 'Odoo module, in production since December 2026',
        summary:
          "The company's IT and ERP helpdesk. It replaced the Odoo Helpdesk Enterprise app.",
        contribution: [
          'Built it from requirements to release',
          'Employee portal and three-stage approval',
          'Response targets counted in working hours',
          'Migrated old tickets, wrote the user guide',
        ],
        stack: ['Odoo 17', 'Python', 'OWL', 'PostgreSQL'],
        links: [],
        privateNote: 'Company code, not public',
        media: {
          kind: 'shots',
          items: [
            { src: '/media/work/helpdesk-portal.webp', w: 728, h: 424, alt: 'Helpdesk portal home asking what the problem is today, with ERP Odoo and IT Support request cards and response targets per priority' },
            { src: '/media/work/helpdesk-dashboard.webp', w: 1352, h: 274, alt: 'Helpdesk overview dashboard with open, overdue and solved ticket counts, SLA watch and approvals waiting' },
          ],
          caption: 'Live production screens. The portal is in Indonesian, the language its users work in.',
        },
      },
      {
        id: 'assets',
        title: 'CITE Assets',
        status: 'In production since August 2026, across the ASPIRE Stargate group',
        summary:
          'IT asset management on Android and the web: who holds each laptop, monitor or switch, with signed digital handover documents and an audit trail.',
        contribution: [
          'Designed and built the app',
          'Digital handover documents (BAST) with signatures',
          'One codebase for Android and the web',
          'Topic of my thesis',
        ],
        stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
        links: [],
        privateNote: 'Company code, not public',
        media: {
          kind: 'phones',
          items: [
            { src: '/media/work/cite-assets-home.webp', w: 402, h: 860, alt: 'CITE Assets home screen with asset counts by status and quick actions' },
            { src: '/media/work/cite-assets-bast.webp', w: 402, h: 860, alt: 'CITE Assets handover documents with signed, awaiting and draft documents' },
          ],
          caption: 'Screens shown with sample data.',
        },
      },
      {
        id: 'odoo',
        title: 'Odoo development',
        status: 'Odoo 17 at PT Stargate Pasific Resources',
        summary:
          'Finance, procurement and maintenance features the office uses every day, each one released through staging and user acceptance testing.',
        contribution: [
          'Custom modules in Python, QWeb and OWL',
          'Upgrade-safe migration scripts',
          'Day-to-day support for finance, procurement and HR',
        ],
        stack: ['Odoo 17', 'Python', 'QWeb', 'OWL', 'PostgreSQL'],
        links: [],
        privateNote: 'Company code, not public',
        media: {
          kind: 'list',
          heading: 'Shipped to production',
          items: [
            'Ore sales invoices with CIF price formulas',
            'Demurrage and despatch invoices',
            'Manual USD exchange rates',
            'Budget checks on vendor bills',
            'Outstanding purchase order dashboard',
            'Purchase requests matched to goods received',
            'Maintenance overview with breakdown KPIs',
          ],
        },
      },
      {
        id: 'parking',
        title: 'Smart Parking',
        status: 'IoT prototype, December 2026',
        summary:
          'A simulated ESP32 with four ultrasonic sensors and a servo barrier sends readings over MQTT with TLS to a FastAPI backend and a live dashboard.',
        contribution: [
          'Device simulation, backend and dashboard',
          'Live slot map over WebSockets',
          'Covered by automated tests',
        ],
        stack: ['Python', 'FastAPI', 'MQTT', 'SQLite', 'ESP32'],
        links: [{ label: 'Source', href: `${GH}/smart-parking-management` }],
        media: {
          kind: 'shots',
          items: [
            { src: '/media/work/smart-parking.webp', w: 1280, h: 1308, alt: 'Smart Parking dashboard with two of four slots free, the barrier status and operator controls' },
          ],
          caption: 'Running locally with simulated sensors.',
        },
      },
      {
        id: 'aspire',
        title: 'ASPIRE Stargate website',
        status: 'Corporate website, October 2026',
        summary:
          'A bilingual company website with content kept in data files, so pages are easy to update.',
        contribution: ['Design and build', 'English and Indonesian versions', 'Static, fast pages'],
        stack: ['Astro', 'i18n'],
        links: [
          { label: 'Live site', href: 'https://aspire-rouge-one.vercel.app' },
          { label: 'Source', href: `${GH}/aspire` },
        ],
        media: {
          kind: 'shots',
          items: [
            { src: '/media/work/aspire-website.webp', w: 1400, h: 875, alt: 'ASPIRE Stargate home page with an aerial photo of the mine area' },
          ],
          caption: 'Home page.',
        },
      },
    ] as Project[],
    contributionLabel: 'What I did',
  },
  more: {
    label: 'More projects',
    title: 'Freelance, campus and side projects.',
    hint: 'Drag or scroll sideways',
    items: [
      { title: 'Smoking and vape detection', kind: 'Team project, 2026', summary: 'Object detection for up to five cameras, AI verification of each violation and GPS-tagged alerts.', stack: 'Python, YOLO, Gemini' },
      { title: 'Stargo SuperApp', kind: 'For the office, 2026', summary: 'The employee app: attendance with GPS geofencing that still works offline, leave, reimbursement, business travel and an approval inbox, connected to Odoo through a Dart gateway.', stack: 'Flutter, Dart, Serverpod, Odoo 17' },
      { title: 'Intern attendance', kind: 'For the office, 2026', summary: 'An installable web app with GPS geofencing and monthly timesheet export.', stack: 'Next.js, TypeScript, Supabase' },
      { title: 'Bersihku', kind: 'Freelance, 2026', summary: 'Cleanliness management for SMK Hang Tuah 1: rosters, reports with PDF export and a photo gallery.', stack: 'HTML, CSS, JavaScript', href: `${GH}/bersihku` },
      { title: 'Langkah Berdaya', kind: 'Freelance, 2026', summary: 'A bilingual landing page for a community empowerment NGO.', stack: 'HTML, CSS, JavaScript', href: `${GH}/Langkah-Berdaya-Web` },
      { title: 'Complaint system', kind: 'Campus project, 2025', summary: 'Complaints with role-based access and an activity log of who changed what, and when.', stack: 'Laravel, Filament', href: `${GH}/uasksi` },
      { title: 'Music festival admin', kind: 'Campus project, 2025', summary: 'Admin panel for artists, schedules and ticket packages, with roles and activity logs.', stack: 'Laravel, Filament', href: `${GH}/pemweb-2025` },
      { title: 'Mining Operations module', kind: 'Practice project, 2026', summary: 'Built before my internship to learn Odoo: sites, equipment maintenance and shift production.', stack: 'Odoo 17, Docker', href: `${GH}/odoo-mining-operations` },
      { title: 'LAST BUS: 03:17', kind: 'Side project', summary: 'A horror game I am building in Roblox Studio.', stack: 'Roblox Studio, Luau', image: { src: '/media/work/last-bus.webp', w: 1200, h: 800, alt: 'Low-poly 3D model of an old city bus with a Terminal Terakhir destination sign' } },
    ] as SmallProject[],
  },
  experience: {
    label: 'Experience',
    title: 'My journey so far.',
    nowTitle: 'Working on now',
    now: [
      'Moving the company’s custom modules from Odoo 17 to 18',
      'Building the employee super app in Flutter, connected to Odoo',
      'Reviewing the spec for a host-to-host bank integration',
    ],
    items: [
      {
        when: 'Feb 2026 to now',
        role: 'IT Intern, Corporate Information Technology',
        org: 'PT Stargate Pasific Resources (ASPIRE Stargate), Jakarta',
        points: [
          'Build custom Odoo modules for finance, procurement, maintenance and IT service',
          'Built and launched CITE Helpdesk and CITE Assets, both in production',
          'Take each change from requirements through staging and user testing to release',
          'Support finance, procurement and HR users on Odoo every day',
        ],
      },
      {
        when: 'Apr 2026',
        role: 'Freelance Web Developer',
        org: 'Bersihku and Langkah Berdaya Indonesia',
        points: ['A school cleanliness app and a bilingual NGO landing page'],
      },
      {
        when: '2023 to 2027',
        role: 'Bachelor of Informatics Engineering',
        org: 'Universitas Esa Unggul, Jakarta. GPA 3.50 of 4.00',
        points: ['Thesis on CITE Assets, at proposal stage'],
      },
    ],
  },
  stack: {
    label: 'Tech stack',
    title: 'Tools I use to ship.',
    groups: [
      { name: 'Enterprise applications', items: ['Odoo 17 and 18', 'Odoo ORM', 'QWeb reports', 'Odoo Studio'] },
      { name: 'Backend', items: ['Python', 'FastAPI', 'Dart', 'Serverpod', 'PHP', 'Laravel', 'Filament'] },
      { name: 'Frontend', items: ['TypeScript', 'JavaScript', 'Next.js', 'Astro', 'OWL', 'HTML and CSS'] },
      { name: 'Mobile', items: ['Flutter', 'React Native', 'Expo'] },
      { name: 'Database', items: ['PostgreSQL', 'MySQL and MariaDB', 'SQLite', 'Supabase', 'Redis'] },
      { name: 'Tools and infrastructure', items: ['Docker', 'Git and GitHub', 'Linux', 'MQTT', 'Postman'] },
    ],
  },
  beyond: {
    label: 'Beyond the code',
    certTitle: 'Certificates and activities',
    certs: [
      { src: '/media/certificates/internship-stargate-2026.webp', title: 'Certificate of Competency, internship at PT Stargate Pasific Resources', year: '2026' },
      { src: '/media/certificates/leadership-training-2024.webp', title: 'Leadership Training Program, Faculty of Computer Science', year: '2024' },
      { src: '/media/certificates/ai-workshop-committee-2023.webp', title: 'Committee member, workshop on AI and Society 5.0', year: '2023' },
    ],
    award: '3rd place with the university basketball team, ESGUL FEST 2025',
    outsideTitle: 'Outside code',
    outside:
      'I play a bit of everything: padel, mini soccer, basketball, billiards, bowling and rafting. I also like cybersecurity, AI tools and making games.',
    view: 'View certificate',
  },
  contact: {
    label: 'Contact',
    title: ['Let’s build', 'something', 'meaningful.'],
    lede: 'Open to full-time and freelance work, remote-friendly. Send a message, or pass a quick bot check to get my CV, email and WhatsApp.',
    revealTitle: 'CV and direct contact',
    revealText: 'A quick check keeps bots from collecting my phone number and email.',
    cv: 'Download CV (PDF)',
    email: 'Email',
    formTitle: 'Send a message',
    name: 'Name',
    yourEmail: 'Email',
    message: 'Message',
    send: 'Send message',
    limit: 'To stop spam, each network can send up to 3 messages an hour.',
    setup: 'The contact form is being set up. Until then, reach me on GitHub.',
  },
  msg: {
    sending: 'Sending…',
    sent: "Message sent. I'll reply to the email you gave.",
    needCheck: 'Complete the bot check above the button, then send again.',
    invalid: 'Check your name, email and message (at least 10 characters), then send again.',
    tooMany: 'Your network has sent several messages already. Try again in an hour.',
    failed: "The message didn't go through. Use the email under CV and direct contact.",
    revealing: 'Loading contact details…',
    revealFailed: "Couldn't load the contact details. Refresh the page and try again.",
    checkFailed: "The bot check didn't load. Refresh the page and try again.",
  },
  footer: { rights: '© 2026 Bryan Frisco Peraira' },
};

export type Content = typeof en;

const id: Content = {
  meta: {
    title: 'Bryan Frisco Peraira | Full-stack Developer, ERP, Backend & Mobile',
    description:
      'Bryan Frisco Peraira adalah full-stack developer di Jakarta yang membangun modul ERP Odoo, layanan backend, serta aplikasi web dan mobile, dari database sampai tampilan. Terbuka untuk kerja full-time dan freelance.',
  },
  ui: {
    skip: 'Langsung ke isi',
    nav: { work: 'Karya', experience: 'Pengalaman', about: 'Tentang', contact: 'Kontak' },
    talk: 'Hubungi saya',
    menu: 'Menu',
    close: 'Tutup',
    langSwitch: 'Read in English',
    langShort: 'EN',
    top: 'Kembali ke atas',
    privateRepo: 'Repositori privat',
    source: 'Kode',
    live: 'Situs',
  },
  hero: {
    fullName: 'Bryan Frisco Peraira, Jakarta',
    role: 'Full-stack Developer, ERP, Backend & Mobile',
    intro:
      'Saya membangun software bisnis yang dipakai setiap hari: modul Odoo, aplikasi web dan mobile. Aplikasi helpdesk dan aset TI buatan saya berjalan di produksi di PT Stargate Pasific Resources.',
    ctaWork: 'Lihat karya saya',
    ctaCv: 'Ambil CV saya',
    scroll: 'Gulir',
    status: 'Terbuka untuk kerja full-time dan freelance. Bisa remote.',
    photoAlt: 'Potret hitam-putih Bryan Frisco Peraira',
  },
  about: {
    label: 'Tentang saya',
    statement:
      'Saya belajar full-stack, dari backend ERP sampai tampilan web dan mobile, karena kantor saya membutuhkannya. Sekarang modul yang saya buat dipakai di seluruh perusahaan, setiap hari.',
    body:
      'Saya bergabung dengan tim Corporate IT PT Stargate Pasific Resources sebagai intern pada Februari 2026. Perusahaan ini berjalan di Odoo, jadi saya belajar Python, OWL, dan PostgreSQL sambil menyelesaikan masalah nyata untuk finance, procurement, dan HR. Cara kerja saya masih sama: pelajari yang dibutuhkan, rilis lewat staging dan uji pengguna, lalu tetap dekat dengan orang yang memakainya.',
    facts: [
      { k: 'Domisili', v: 'Jakarta, Indonesia' },
      { k: 'Saat ini', v: 'IT Intern, Corporate IT, PT Stargate Pasific Resources' },
      { k: 'Kuliah', v: 'Teknik Informatika, Universitas Esa Unggul' },
      { k: 'Terbuka untuk', v: 'Full-time dan freelance, bisa remote' },
    ],
  },
  work: {
    label: 'Karya pilihan',
    title: 'Sistem yang berjalan di produksi, dan proyek yang membawa saya ke sana.',
    of: 'dari',
    projects: [
      {
        id: 'helpdesk',
        title: 'CITE Helpdesk',
        status: 'Modul Odoo, berjalan di produksi sejak Desember 2026',
        summary: 'Helpdesk TI dan ERP perusahaan. Menggantikan aplikasi Odoo Helpdesk Enterprise.',
        contribution: [
          'Saya bangun dari kebutuhan sampai rilis',
          'Portal karyawan dan persetujuan tiga tahap',
          'Target respons dihitung dalam jam kerja',
          'Migrasi tiket lama dan menulis panduan pengguna',
        ],
        stack: ['Odoo 17', 'Python', 'OWL', 'PostgreSQL'],
        links: [],
        privateNote: 'Kode perusahaan, tidak publik',
        media: {
          kind: 'shots',
          items: [
            { src: '/media/work/helpdesk-portal.webp', w: 728, h: 424, alt: 'Beranda portal helpdesk yang menanyakan kendala hari ini, dengan kartu ERP Odoo dan IT Support serta target respons per prioritas' },
            { src: '/media/work/helpdesk-dashboard.webp', w: 1352, h: 274, alt: 'Dashboard ringkasan helpdesk dengan jumlah tiket terbuka, terlambat, dan selesai, pantauan SLA, dan persetujuan' },
          ],
          caption: 'Tampilan asli di produksi. Portalnya berbahasa Indonesia, bahasa kerja penggunanya.',
        },
      },
      {
        id: 'assets',
        title: 'CITE Assets',
        status: 'Berjalan di produksi sejak Agustus 2026, di seluruh grup ASPIRE Stargate',
        summary:
          'Manajemen aset TI di Android dan web: siapa memegang setiap laptop, monitor, atau switch, dengan dokumen serah terima digital bertanda tangan dan jejak audit.',
        contribution: [
          'Merancang dan membangun aplikasinya',
          'Dokumen serah terima digital (BAST) bertanda tangan',
          'Satu kode untuk Android dan web',
          'Menjadi topik skripsi saya',
        ],
        stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
        links: [],
        privateNote: 'Kode perusahaan, tidak publik',
        media: {
          kind: 'phones',
          items: [
            { src: '/media/work/cite-assets-home.webp', w: 402, h: 860, alt: 'Beranda CITE Assets dengan jumlah aset per status dan aksi cepat' },
            { src: '/media/work/cite-assets-bast.webp', w: 402, h: 860, alt: 'Daftar dokumen serah terima CITE Assets: sudah ditandatangani, menunggu, dan draf' },
          ],
          caption: 'Tampilan dengan data contoh.',
        },
      },
      {
        id: 'odoo',
        title: 'Pengembangan Odoo',
        status: 'Odoo 17 di PT Stargate Pasific Resources',
        summary:
          'Fitur finance, procurement, dan maintenance yang dipakai kantor setiap hari, semuanya dirilis lewat staging dan user acceptance testing.',
        contribution: [
          'Modul kustom dengan Python, QWeb, dan OWL',
          'Skrip migrasi yang aman saat upgrade',
          'Dukungan harian untuk finance, procurement, dan HR',
        ],
        stack: ['Odoo 17', 'Python', 'QWeb', 'OWL', 'PostgreSQL'],
        links: [],
        privateNote: 'Kode perusahaan, tidak publik',
        media: {
          kind: 'list',
          heading: 'Sudah dirilis ke produksi',
          items: [
            'Invoice penjualan bijih dengan formula harga CIF',
            'Invoice demurrage dan despatch',
            'Kurs USD manual',
            'Pengecekan budget pada vendor bill',
            'Dashboard purchase order yang belum selesai',
            'Pencocokan purchase request dengan barang diterima',
            'Ringkasan maintenance dengan KPI breakdown',
          ],
        },
      },
      {
        id: 'parking',
        title: 'Smart Parking',
        status: 'Prototipe IoT, Desember 2026',
        summary:
          'ESP32 simulasi dengan empat sensor ultrasonik dan palang servo mengirim data lewat MQTT dengan TLS ke backend FastAPI dan dashboard langsung.',
        contribution: [
          'Simulasi perangkat, backend, dan dashboard',
          'Peta slot langsung lewat WebSocket',
          'Diuji dengan test otomatis',
        ],
        stack: ['Python', 'FastAPI', 'MQTT', 'SQLite', 'ESP32'],
        links: [{ label: 'Kode', href: `${GH}/smart-parking-management` }],
        media: {
          kind: 'shots',
          items: [
            { src: '/media/work/smart-parking.webp', w: 1280, h: 1308, alt: 'Dashboard Smart Parking dengan dua dari empat slot kosong, status palang, dan kontrol operator' },
          ],
          caption: 'Berjalan lokal dengan sensor simulasi.',
        },
      },
      {
        id: 'aspire',
        title: 'Website ASPIRE Stargate',
        status: 'Website perusahaan, Oktober 2026',
        summary: 'Website perusahaan dua bahasa dengan konten di file data, sehingga halaman mudah diperbarui.',
        contribution: ['Desain dan pembuatan', 'Versi Inggris dan Indonesia', 'Halaman statis yang cepat'],
        stack: ['Astro', 'i18n'],
        links: [
          { label: 'Situs', href: 'https://aspire-rouge-one.vercel.app' },
          { label: 'Kode', href: `${GH}/aspire` },
        ],
        media: {
          kind: 'shots',
          items: [
            { src: '/media/work/aspire-website.webp', w: 1400, h: 875, alt: 'Beranda ASPIRE Stargate dengan foto udara area tambang' },
          ],
          caption: 'Halaman beranda.',
        },
      },
    ],
    contributionLabel: 'Yang saya kerjakan',
  },
  more: {
    label: 'Proyek lain',
    title: 'Freelance, kampus, dan proyek sampingan.',
    hint: 'Geser ke samping',
    items: [
      { title: 'Deteksi rokok dan vape', kind: 'Proyek tim, 2026', summary: 'Deteksi objek untuk hingga lima kamera, verifikasi AI setiap pelanggaran, dan peringatan bertanda GPS.', stack: 'Python, YOLO, Gemini' },
      { title: 'Stargo SuperApp', kind: 'Untuk kantor, 2026', summary: 'Aplikasi karyawan: absen dengan geofence GPS yang tetap jalan saat offline, cuti, reimburse, perjalanan dinas, dan kotak persetujuan, tersambung ke Odoo lewat gateway Dart.', stack: 'Flutter, Dart, Serverpod, Odoo 17' },
      { title: 'Absensi intern', kind: 'Untuk kantor, 2026', summary: 'Web app yang bisa dipasang, dengan geofencing GPS dan ekspor timesheet bulanan.', stack: 'Next.js, TypeScript, Supabase' },
      { title: 'Bersihku', kind: 'Freelance, 2026', summary: 'Manajemen kebersihan untuk SMK Hang Tuah 1: jadwal piket, laporan dengan ekspor PDF, dan galeri foto.', stack: 'HTML, CSS, JavaScript', href: `${GH}/bersihku` },
      { title: 'Langkah Berdaya', kind: 'Freelance, 2026', summary: 'Landing page dua bahasa untuk LSM pemberdayaan masyarakat.', stack: 'HTML, CSS, JavaScript', href: `${GH}/Langkah-Berdaya-Web` },
      { title: 'Sistem pengaduan', kind: 'Proyek kampus, 2025', summary: 'Pengaduan dengan hak akses per role dan log aktivitas: siapa mengubah apa, dan kapan.', stack: 'Laravel, Filament', href: `${GH}/uasksi` },
      { title: 'Admin festival musik', kind: 'Proyek kampus, 2025', summary: 'Panel admin untuk artis, jadwal, dan paket tiket, dengan role dan log aktivitas.', stack: 'Laravel, Filament', href: `${GH}/pemweb-2025` },
      { title: 'Modul Mining Operations', kind: 'Proyek latihan, 2026', summary: 'Dibuat sebelum magang untuk belajar Odoo: lokasi tambang, maintenance alat berat, dan produksi per shift.', stack: 'Odoo 17, Docker', href: `${GH}/odoo-mining-operations` },
      { title: 'LAST BUS: 03:17', kind: 'Proyek sampingan', summary: 'Game horor yang sedang saya buat di Roblox Studio.', stack: 'Roblox Studio, Luau', image: { src: '/media/work/last-bus.webp', w: 1200, h: 800, alt: 'Model 3D low-poly bus kota tua dengan papan tujuan Terminal Terakhir' } },
    ],
  },
  experience: {
    label: 'Pengalaman',
    title: 'Perjalanan saya sejauh ini.',
    nowTitle: 'Sedang dikerjakan',
    now: [
      'Memindahkan modul kustom perusahaan dari Odoo 17 ke 18',
      'Membangun super app karyawan dengan Flutter, tersambung ke Odoo',
      'Meninjau spesifikasi integrasi host-to-host dengan bank',
    ],
    items: [
      {
        when: 'Feb 2026 sampai sekarang',
        role: 'IT Intern, Corporate Information Technology',
        org: 'PT Stargate Pasific Resources (ASPIRE Stargate), Jakarta',
        points: [
          'Membangun modul Odoo kustom untuk finance, procurement, maintenance, dan layanan TI',
          'Membangun dan meluncurkan CITE Helpdesk dan CITE Assets, keduanya di produksi',
          'Membawa setiap perubahan dari kebutuhan lewat staging dan uji pengguna sampai rilis',
          'Mendukung pengguna finance, procurement, dan HR di Odoo setiap hari',
        ],
      },
      {
        when: 'Apr 2026',
        role: 'Freelance Web Developer',
        org: 'Bersihku dan Langkah Berdaya Indonesia',
        points: ['Aplikasi kebersihan sekolah dan landing page LSM dua bahasa'],
      },
      {
        when: '2023 sampai 2027',
        role: 'S1 Teknik Informatika',
        org: 'Universitas Esa Unggul, Jakarta. IPK 3,50 dari 4,00',
        points: ['Skripsi tentang CITE Assets, tahap proposal'],
      },
    ],
  },
  stack: {
    label: 'Teknologi',
    title: 'Alat yang saya pakai untuk merilis.',
    groups: [
      { name: 'Aplikasi enterprise', items: ['Odoo 17 dan 18', 'Odoo ORM', 'Laporan QWeb', 'Odoo Studio'] },
      { name: 'Backend', items: ['Python', 'FastAPI', 'Dart', 'Serverpod', 'PHP', 'Laravel', 'Filament'] },
      { name: 'Frontend', items: ['TypeScript', 'JavaScript', 'Next.js', 'Astro', 'OWL', 'HTML dan CSS'] },
      { name: 'Mobile', items: ['Flutter', 'React Native', 'Expo'] },
      { name: 'Database', items: ['PostgreSQL', 'MySQL dan MariaDB', 'SQLite', 'Supabase', 'Redis'] },
      { name: 'Tools dan infrastruktur', items: ['Docker', 'Git dan GitHub', 'Linux', 'MQTT', 'Postman'] },
    ],
  },
  beyond: {
    label: 'Di luar kode',
    certTitle: 'Sertifikat dan kegiatan',
    certs: [
      { src: '/media/certificates/internship-stargate-2026.webp', title: 'Sertifikat Kompetensi, magang di PT Stargate Pasific Resources', year: '2026' },
      { src: '/media/certificates/leadership-training-2024.webp', title: 'Latihan Kepemimpinan, Fakultas Ilmu Komputer', year: '2024' },
      { src: '/media/certificates/ai-workshop-committee-2023.webp', title: 'Panitia workshop AI dan Society 5.0', year: '2023' },
    ],
    award: 'Juara 3 bersama tim basket kampus, ESGUL FEST 2025',
    outsideTitle: 'Di luar kode',
    outside:
      'Saya main banyak olahraga: padel, mini soccer, basket, biliar, bowling, dan rafting. Saya juga suka keamanan siber, tools AI, dan membuat game.',
    view: 'Lihat sertifikat',
  },
  contact: {
    label: 'Kontak',
    title: ['Mari bangun', 'sesuatu yang', 'bermakna.'],
    lede: 'Terbuka untuk kerja full-time dan freelance, bisa remote. Kirim pesan, atau lewati cek bot singkat untuk mendapatkan CV, email, dan WhatsApp saya.',
    revealTitle: 'CV dan kontak langsung',
    revealText: 'Cek singkat ini mencegah bot mengambil nomor telepon dan email saya.',
    cv: 'Unduh CV (PDF)',
    email: 'Email',
    formTitle: 'Kirim pesan',
    name: 'Nama',
    yourEmail: 'Email',
    message: 'Pesan',
    send: 'Kirim pesan',
    limit: 'Untuk mencegah spam, setiap jaringan bisa mengirim hingga 3 pesan per jam.',
    setup: 'Form kontak sedang disiapkan. Sementara itu, hubungi saya lewat GitHub.',
  },
  msg: {
    sending: 'Mengirim…',
    sent: 'Pesan terkirim. Saya akan membalas ke email yang Anda isi.',
    needCheck: 'Selesaikan cek bot di atas tombol, lalu kirim lagi.',
    invalid: 'Periksa nama, email, dan pesan (minimal 10 karakter), lalu kirim lagi.',
    tooMany: 'Jaringan Anda sudah mengirim beberapa pesan. Coba lagi satu jam lagi.',
    failed: 'Pesan gagal terkirim. Pakai email di bagian CV dan kontak langsung.',
    revealing: 'Memuat kontak…',
    revealFailed: 'Kontak gagal dimuat. Muat ulang halaman lalu coba lagi.',
    checkFailed: 'Cek bot gagal dimuat. Muat ulang halaman lalu coba lagi.',
  },
  footer: { rights: '© 2026 Bryan Frisco Peraira' },
};

export const content: Record<Lang, Content> = { en, id };
