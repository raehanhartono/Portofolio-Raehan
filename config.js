/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — MOHAMAD RAEHAN VIGO HARTONO
 * ============================================================================
 * Sudah terhubung dengan ID Google Drive folder Anda:
 * Root: https://drive.google.com/drive/folders/1coo9s9hL7vyk9SJn1uTxdZA8jo09iMEL
 *
 * Tinggal lengkapi `APPS_SCRIPT_URL` setelah deploy `backend/Code.gs`
 * di https://script.google.com sebagai Web App.
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. API BACKEND (Google Apps Script & Google Drive)
  // --------------------------------------------------------------------------
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbxl9VsvahvERlmZK2d9ptV3QmDwxA8k93-Euyq9dJoBpGeBEvnWszdkX_aNxojs3kan/exec",

  // ID Folder Induk Google Drive (otomatis dipindai oleh Code.gs)
  GDRIVE_MEDIA_FOLDER_ID: "1coo9s9hL7vyk9SJn1uTxdZA8jo09iMEL",

  // --------------------------------------------------------------------------
  // 2. GOOGLE DRIVE LINKS (Terhubung ke File Asli di Drive Anda)
  // --------------------------------------------------------------------------
  GDRIVE_LINKS: {
    // CV PDF
    resumePdf: "1pFnxVmgKrZcg2J2HbwUZnpmu1OMt1Av2",
    // Foto Profil PNG Cutout
    portraitHero: "1rvfvEaueCQREQx9E3jUGWwuQzzSRbxH-",
    portraitAbout: "1rvfvEaueCQREQx9E3jUGWwuQzzSRbxH-",
    // Dokumentasi & Sertifikat
    certPkm: "1c6IMYygPVsIs1irvsBEzna4aofoYzGEp",
    certInternship: "1D9V6WylBvbHynbJ3H175afPxL7YAmp0A",
    certInternshipTeam: "1MHbSzvZa8cbKEjezt6GGZFubuINcjg2b",
    certHmti: "1--6Ucjgohv7wW5I19qy1cPLFBxY8Ivnr",
    certKpu: "1ytVe386XtOUqCU3JcMqpmYOzgzaEYXf4",
    certHarin: "1GPLjbXuzUacEO3QQlIZHWSHuu_Ixgx4R",
    certHarinKuliahTamu: "1JcfzWjJ4fDA_uF0VRUeyqZlxlIGC3c3c",
    certIndev: "1xyQmaNuCwqJYVnbbx-egnPhoX2lU60Tz",
    certIndevPoster: "1OxlzAUOOiXhWMuf6k0mglvi6Q_BFxe41",
    certIndevWorkshop: "135gis35QB52M9dZlSt470CQL9WPsTjUj",
    certIndevKewirausahaan: "10fH2rF3Hh-SagLZrE4comwT6g1bSI2R3",
    certComvisGmf: "1NBE1PfYJd6olpdNwGWRF0SQli2XTpdAS",
    certComvisPocari: "1s9jFD4MPH97OYOIFtqnv2F2iDDBlc82r",
    certIncare: "1xREFVQYPBChy0-MIz67TbxdC87SsHApx",
    certIndustrialTalk: "1MpkFNBCKj_2dUdwtLwnAvaVv0KO0O2mW",
    certCareerReadiness: "1YLB4zcvbCV2uHNNKLpyGcua2VMCtmS2e",
    certInnovatech: "1sqVXqRiYSPlTKeZbuPdOossaIIAdV7bV",
    certMabim1: "1gyiiFlghZWVX22gyfKKuFR9J4uIrf5JQ",
    certMabim2: "1rFH2vt_ZxTNbDFOq94vzp-GQT2Du3JbE",
    certPpdk: "1Xd1ElEWFYhOFQUemAE8lzEwuJ_lO6Lj7",
    certMubes: "17UJ2vKiatm_UBXM88-7h6VD62JQ4ptY5"
  },

  // --------------------------------------------------------------------------
  // 3. IDENTITAS & PROFIL (Dari CV Teknik Industri)
  // --------------------------------------------------------------------------
  profile: {
    brandShort: "RAEHAN",
    monogram: "R",
    fullName: "MOHAMAD RAEHAN VIGO HARTONO",
    marqueeText: "HARTONO RAEHAN • INDUSTRIAL ENGINEERING • MOHAMAD RAEHAN •",
    typewriterPhrases: [
      "Industrial Engineer. Operations Analyst.",
      "Warehouse Specialist. Process Optimizer.",
      "Problem Solver. Supply Chain Enthusiast."
    ],
    location: "Kebayoran Lama, Jakarta Selatan",
    email: "raehanhartono@gmail.com",
    phoneDisplay: "+62 822-1153-3107",
    whatsappUrl: "https://wa.me/6282211533107",
    linkedinDisplay: "linkedin.com/in/mohamad-raehan-vigo-hartono",
    linkedinUrl: "https://www.linkedin.com/in/mohamad-raehan-vigo-hartono-6116a7387/",
    githubDisplay: "github.com/raehanhartono",
    githubUrl: "https://github.com/",
    stats: [
      { label: "IPK / GPA", value: "3.59" },
      { label: "CERTIFICATES", value: "19+" },
      { label: "DAILY TX (SAP)", value: "115+" }
    ],
    bio: "Mahasiswa S1 Teknik Industri Universitas Mercu Buana (IPK 3.59/4.00) dengan pengalaman magang di Finished Goods Warehouse PT Indah Kiat Pulp & Paper Tbk. Berpengalaman dalam inventory management, stock balancing, stock deduction, data updating, warehouse documentation, dan shipment administration menggunakan SAP, Spectralink, Mill Logistic System (MLS), dan Microsoft Excel.",
    currently: [
      {
        label: "Interning",
        value: "Finished Goods Warehouse · PT Indah Kiat",
        icon: "package"
      },
      {
        label: "Studying",
        value: "S1 Teknik Industri · Mercu Buana",
        icon: "graduation"
      },
      {
        label: "Exploring",
        value: "Supply Chain & Lean Quality Systems",
        icon: "compass"
      }
    ],
    traits: [
      { title: "Problem Solver", subtitle: "Root-cause & operational troubleshooting" },
      { title: "Detail-Oriented", subtitle: "99%+ inventory & SAP data accuracy" },
      { title: "Organized", subtitle: "Structured SOP, rundown & warehouse flow" },
      { title: "Analytical", subtitle: "Minitab, SPSS, POM-QM & stock balancing" },
      { title: "Leadership", subtitle: "Ketua Tim PKM, Ketua Pelaksana KPU & HARIN" }
    ],
    initialCoffeeCount: 306
  },

  // --------------------------------------------------------------------------
  // 4. SELECTED WORK (Carousel di Home)
  // --------------------------------------------------------------------------
  selectedWork: [
    {
      id: "ikpp-warehouse",
      title: "Finished Goods Warehouse Inventory & Dispatch Control",
      subtitle: "PT Indah Kiat Pulp & Paper Tbk · Magang (Feb – Aug 2026)",
      description:
        "Mengelola stock balancing, rekonsiliasi stok, >20 pergerakan kontainer ekspor-impor/hari via MLS, >25 transaksi stock deduction & surat jalan di SAP, serta >70 inventory reversal produk defect/hari melalui Spectralink.",
      tags: ["SAP", "Spectralink", "Mill Logistic System", "Excel"],
      metrics: ["20+ Containers/day", "25+ Dispatch/day", "70+ Reversals/day"],
      mockupType: "warehouse",
      imageUrl: "1D9V6WylBvbHynbJ3H175afPxL7YAmp0A",
      driveUrlKey: "certInternship"
    },
    {
      id: "pkm-kewirausahaan",
      title: "PKM Kewirausahaan — Operational & Business Feasibility Model",
      subtitle: "Ketua Tim · Lolos Seleksi Internal Universitas Mercu Buana",
      description:
        "Memimpin tim Program Kreativitas Mahasiswa bidang Kewirausahaan dalam merancang struktur biaya produksi (HPP/BEP), alur operasional, strategi rantai pasok bahan baku, dan model bisnis tervalidasi.",
      tags: ["Operations Plan", "BEP Analysis", "Supply Chain", "Leadership"],
      metrics: ["Team Lead", "Passed Internal Selection", "End-to-End Plan"],
      mockupType: "pkm",
      imageUrl: "",
      driveUrlKey: "certPkm"
    },
    {
      id: "qc-minitab",
      title: "Statistical Quality Control & Process Capability System",
      subtitle: "Quality Control & Quality Management · Industrial Engineering",
      description:
        "Analisis kapabilitas proses (Cp/Cpk), peta kendali X-bar/R dan p-chart, diagram Pareto, serta optimasi tata letak aliran kerja untuk meminimalkan produk cacat menggunakan Minitab, SPSS, dan POM-QM.",
      tags: ["Minitab", "SPSS", "POM-QM", "AutoCAD", "Visio"],
      metrics: ["SPC Charts", "Root Cause Analysis", "Layout Optimization"],
      mockupType: "quality",
      imageUrl: "",
      driveUrlKey: "certIndevWorkshop"
    },
    {
      id: "indev-harin-ops",
      title: "Industrial Event (INDEV) & HARIN 2025 Operations Management",
      subtitle: "Ketua Pelaksana & Divisi Acara · HMTI Universitas Mercu Buana",
      description:
        "Mengorkestrasi alur logistik acara, penyusunan rundown teknis, koordinasi lintas divisi (logistik, dokumentasi, multimedia, keamanan), tata letak panggung, serta mitigasi kendala operasional real-time.",
      tags: ["Project Management", "Logistics", "Stakeholder Coordination", "SOP"],
      metrics: ["6+ Major Events", "Cross-Division Lead", "Zero Bottleneck"],
      mockupType: "events",
      imageUrl: "1vtJeP4pl7qivyysxvqL8Ud5vjj0eFrd_",
      driveUrlKey: "certHarin"
    }
  ],

  // --------------------------------------------------------------------------
  // 5. CAPABILITIES & TOOL GRID ("What I Can Do")
  // --------------------------------------------------------------------------
  toolGrid: [
    { name: "SAP ERP", abbr: "SAP", color: "#0FAAFF", category: "Enterprise System" },
    { name: "Spectralink", abbr: "SPX", color: "#38BDF8", category: "Warehouse Scanner" },
    { name: "Mill Logistic System", abbr: "MLS", color: "#6366F1", category: "Container & Dispatch" },
    { name: "Microsoft Excel", abbr: "XLS", color: "#10B981", category: "Data & Stock Balancing" },
    { name: "Minitab", abbr: "MTB", color: "#22C55E", category: "Statistical QC" },
    { name: "IBM SPSS", abbr: "SPSS", color: "#3B82F6", category: "Data Analytics" },
    { name: "POM-QM", abbr: "PQM", color: "#F59E0B", category: "Operations Research" },
    { name: "AutoCAD", abbr: "CAD", color: "#EF4444", category: "Facility Layout" },
    { name: "Microsoft Visio", abbr: "VSD", color: "#2563EB", category: "Process Flowchart" },
    { name: "Microsoft Word", abbr: "DOC", color: "#1D4ED8", category: "SOP & Documentation" },
    { name: "PowerPoint", abbr: "PPT", color: "#EA580C", category: "Executive Reporting" },
    { name: "Google Drive", abbr: "GDR", color: "#FACC15", category: "Cloud Repository" },
    { name: "Apps Script", abbr: "GAS", color: "#06B6D4", category: "Workflow Automation" },
    { name: "Supply Chain", abbr: "SCM", color: "#8B5CF6", category: "Logistics & Flow" },
    { name: "Quality Control", abbr: "QC", color: "#EC4899", category: "Defect Reduction" },
    { name: "Inventory Mgmt", abbr: "INV", color: "#14B8A6", category: "Stock Accuracy" }
  ],

  capabilities: [
    {
      number: "01",
      title: "WAREHOUSE & SUPPLY CHAIN OPERATIONS",
      description:
        "Mengelola akurasi inventori dan kelancaran distribusi gudang barang jadi melalui stock balancing, rekonsiliasi stok, pelacakan kontainer ekspor-impor, pembuatan surat jalan, hingga penanganan inventory reversal produk defect.",
      tags: [
        "SAP ERP",
        "Spectralink",
        "Mill Logistic System (MLS)",
        "Stock Balancing",
        "Stock Deduction",
        "Inventory Reversal",
        "Shipment Administration",
        "Microsoft Excel"
      ]
    },
    {
      number: "02",
      title: "INDUSTRIAL ENGINEERING & QUALITY SYSTEMS",
      description:
        "Menerapkan metodologi Teknik Industri untuk analisis pengendalian kualitas statistik, perancangan tata letak fasilitas, pemodelan riset operasi, dokumentasi proses bisnis, serta kepemimpinan operasional proyek & organisasi.",
      tags: [
        "Minitab",
        "IBM SPSS",
        "POM-QM",
        "AutoCAD",
        "Microsoft Visio",
        "Quality Control",
        "Supply Chain Management",
        "Operational Leadership"
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 6. AWARDS & RECOGNITION (Sinkron dengan Folder Sertifikat Drive)
  // --------------------------------------------------------------------------
  awards: [
    {
      title: "Ketua Tim PKM Kewirausahaan — Lolos Seleksi Internal Perguruan Tinggi",
      meta: "Universitas Mercu Buana · Sertifikat PKM",
      driveUrlKey: "certPkm"
    },
    {
      title: "Peserta Lomba Poster — Industrial Event (INDEV) 2025",
      meta: "Himpunan Mahasiswa Teknik Industri · 2025",
      driveUrlKey: "certIndevPoster"
    },
    {
      title: "Ketua Pelaksana — HARIN 2025 (Sharing Session & Kuliah Tamu)",
      meta: "Universitas Mercu Buana · Apr 2025",
      driveUrlKey: "certHarin"
    },
    {
      title: "Company Visit — GMF AeroAsia & PT Amerta Indah Otsuka (Pocari Sweat)",
      meta: "Kunjungan Industri Aviation MRO & Smart Manufacturing",
      driveUrlKey: "certComvisGmf"
    },
    {
      title: "Workshop & Seminar — INDEV 2024/2025, INCARE 2024 & Innovatech",
      meta: "Pengembangan Kompetensi Teknik Industri & Karir",
      driveUrlKey: "certIndevWorkshop"
    },
    {
      title: "Industrial Talk & Career Readiness & Future Skill",
      meta: "Fabrikasi, Konstruksi, Energi & Kesiapan Karir Industri",
      driveUrlKey: "certIndustrialTalk"
    }
  ],

  awardGalleryPhotos: [
    {
      caption: "Internship · PT Indah Kiat Pulp & Paper Tbk",
      badge: "Warehouse Ops",
      imageUrl: "1D9V6WylBvbHynbJ3H175afPxL7YAmp0A",
      accent: "#0ea5e9"
    },
    {
      caption: "Tim Staff Finished Goods Warehouse IKPP Tangerang",
      badge: "Teamwork",
      imageUrl: "1MHbSzvZa8cbKEjezt6GGZFubuINcjg2b",
      accent: "#10b981"
    },
    {
      caption: "Ketua Pelaksana · Sharing Session HARIN 2025",
      badge: "HARIN 2025",
      imageUrl: "1vtJeP4pl7qivyysxvqL8Ud5vjj0eFrd_",
      accent: "#6366f1"
    },
    {
      caption: "Ketua Pelaksana · Kuliah Tamu HARIN 2025",
      badge: "Leadership",
      imageUrl: "1Ta-B5BowiCDD4T2YlKQVgx1x0uZoeIeP",
      accent: "#f59e0b"
    },
    {
      caption: "Sambutan Ketua Pelaksana · KPU HMTI 2025",
      badge: "KPU HMTI",
      imageUrl: "1--6Ucjgohv7wW5I19qy1cPLFBxY8Ivnr",
      accent: "#ec4899"
    },
    {
      caption: "Penutupan Kepanitiaan KPU HMTI 2025",
      badge: "Organization",
      imageUrl: "1ytVe386XtOUqCU3JcMqpmYOzgzaEYXf4",
      accent: "#14b8a6"
    }
  ],

  // --------------------------------------------------------------------------
  // 7. EXPERIENCE & ORGANIZATIONS (Alternating Slideshow Rows)
  // --------------------------------------------------------------------------
  experiences: [
    {
      title: "Finished Goods Warehouse Intern",
      date: "Feb 2026 – Aug 2026",
      org: "PT. Indah Kiat Pulp & Paper Tbk — Tangerang, Banten",
      description:
        "Melaksanakan stock balancing, rekonsiliasi stok, dan pembaruan lokasi penyimpanan di SAP, Spectralink, serta Excel. Memelihara pergerakan >20 kontainer ekspor-impor/hari via Mill Logistic System (MLS), memproses >25 stock deduction & surat jalan harian di SAP, serta menangani >70 transaksi inventory reversal produk defect/hari.",
      links: [
        { label: "DOKUMENTASI WAREHOUSE", driveUrlKey: "certInternship" },
        { label: "FOTO TIM FINISHED GOODS", driveUrlKey: "certInternshipTeam" },
        { label: "FULL RESUME (PDF)", driveUrlKey: "resumePdf" }
      ],
      slides: [
        {
          title: "Finished Goods Warehouse Operations",
          detail: "PT Indah Kiat Pulp & Paper Tbk — Tangerang Mill",
          tag: "SAP · SPECTRALINK · MLS",
          imageUrl: "1D9V6WylBvbHynbJ3H175afPxL7YAmp0A"
        },
        {
          title: "Finished Goods Warehouse Team",
          detail: "Cross-functional warehouse coordination & daily dispatch",
          tag: "WAREHOUSE TEAM",
          imageUrl: "1MHbSzvZa8cbKEjezt6GGZFubuINcjg2b"
        }
      ]
    },
    {
      title: "Ketua Pelaksana — HARIN 2025 & KPU HMTI 2025",
      date: "Jan 2025 & Apr 2025",
      org: "Himpunan Mahasiswa Teknik Industri — Jakarta, Indonesia",
      description:
        "Memimpin perencanaan dan eksekusi menyeluruh proses pemilihan ketua organisasi (KPU) dan kegiatan Sharing Session & Kuliah Tamu (HARIN 2025), mencakup koordinasi divisi teknis, logistik, publikasi, moderator/pembicara, hingga penyelesaian kendala lapangan.",
      links: [
        { label: "SERTIFIKAT SHARING SESSION HARIN", driveUrlKey: "certHarin" },
        { label: "SERTIFIKAT KULIAH TAMU HARIN", driveUrlKey: "certHarinKuliahTamu" },
        { label: "DOKUMENTASI KPU HMTI", driveUrlKey: "certKpu" }
      ],
      slides: [
        {
          title: "Sambutan Ketua Pelaksana — Sharing Session 2025",
          detail: "Leading speaker coordination, logistics & event flow",
          tag: "HARIN 2025",
          imageUrl: "1vtJeP4pl7qivyysxvqL8Ud5vjj0eFrd_"
        },
        {
          title: "Sambutan Ketua Pelaksana — Kuliah Tamu 2025",
          detail: "Guest lecture operations & cross-division alignment",
          tag: "KULIAH TAMU",
          imageUrl: "1Ta-B5BowiCDD4T2YlKQVgx1x0uZoeIeP"
        },
        {
          title: "Ketua Pelaksana — KPU HMTI 2025",
          detail: "End-to-end organizational election governance",
          tag: "KPU HMTI",
          imageUrl: "1--6Ucjgohv7wW5I19qy1cPLFBxY8Ivnr"
        }
      ]
    },
    {
      title: "Divisi Acara — INDEV 2025, PPDK, Mubes & MABIM",
      date: "2024 – Aug 2025",
      org: "Jakarta & Tangerang, Indonesia",
      description:
        "Menyusun konsep dan rundown teknis, mengatur tata letak panggung dan alur peserta, mengkoordinasikan kebutuhan multimedia, logistik, konsumsi, dan keamanan, serta aktif dalam kegiatan Company Visit (GMF AeroAsia & Pocari Sweat), Workshop INDEV, dan INCARE.",
      links: [
        { label: "SERTIFIKAT SEMINAR INDEV 2025", driveUrlKey: "certIndev" },
        { label: "SERTIFIKAT LOMBA POSTER INDEV 2025", driveUrlKey: "certIndevPoster" },
        { label: "SERTIFIKAT COMVIS GMF AEROASIA", driveUrlKey: "certComvisGmf" },
        { label: "SERTIFIKAT COMVIS POCARI SWEAT", driveUrlKey: "certComvisPocari" }
      ],
      slides: [
        {
          title: "Industrial Event (INDEV) & Kepanitiaan HMTI",
          detail: "Stage layout, participant flow, poster competition & talk show",
          tag: "INDEV · HMTI",
          imageUrl: "1ytVe386XtOUqCU3JcMqpmYOzgzaEYXf4"
        },
        {
          title: "Company Visit & Industrial Training",
          detail: "GMF AeroAsia, Pocari Sweat, INCARE 2024 & Career Readiness",
          tag: "COMVIS · WORKSHOP",
          imageUrl: "1NBE1PfYJd6olpdNwGWRF0SQli2XTpdAS"
        }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 8. ARCHIVE PAGE (/work) — TECHNICAL & DIGITAL PROJECTS
  // --------------------------------------------------------------------------
  archiveTechnical: [
    {
      num: "01",
      title: "Warehouse Stock Balancing & Reconciliation Workflow",
      stack: "SAP · SPECTRALINK · MICROSOFT EXCEL",
      description:
        "Sistem rekonsiliasi stok harian dan pembaruan lokasi penyimpanan barang jadi di PT Indah Kiat Pulp & Paper Tbk untuk menjaga akurasi inventori antara fisik gudang dan sistem ERP.",
      tools: ["SAP", "Spectralink", "Excel"],
      driveUrlKey: "certInternship"
    },
    {
      num: "02",
      title: "Export-Import Container Movement Monitoring",
      stack: "MILL LOGISTIC SYSTEM (MLS) · DISPATCH",
      description:
        "Pemeliharaan dan pembaruan catatan pergerakan material lebih dari 20 kontainer ekspor-impor per hari selama periode puncak pengiriman.",
      tools: ["MLS", "SAP", "Excel"],
      driveUrlKey: "certInternshipTeam"
    },
    {
      num: "03",
      title: "SAP Stock Deduction & Surat Jalan Administration",
      stack: "SAP ERP · WAREHOUSE DISPATCH",
      description:
        "Pemrosesan lebih dari 25 transaksi pengurangan stok harian berdasarkan pesanan pelanggan/vendor sekaligus penerbitan surat jalan pengiriman barang jadi.",
      tools: ["SAP", "Word", "Excel"],
      driveUrlKey: "resumePdf"
    },
    {
      num: "04",
      title: "Defect Product Inventory Reversal Control",
      stack: "SPECTRALINK · QUALITY REVERSE LOGISTICS",
      description:
        "Penanganan lebih dari 70 transaksi inventory reversal per hari atas pengembalian produk defect ke bagian finishing beserta pembaruan pencatatan lokasi secara real-time.",
      tools: ["Spectralink", "SAP", "QC"],
      driveUrlKey: "certInternship"
    },
    {
      num: "05",
      title: "PKM Kewirausahaan — Feasibility & Operations Blueprint",
      stack: "INDUSTRIAL ENGINEERING · FINANCIAL & OPS MODEL",
      description:
        "Perancangan model bisnis, analisis kelayakan operasional, struktur HPP, dan perencanaan rantai pasok sebagai Ketua Tim PKM Kewirausahaan yang lolos seleksi internal perguruan tinggi.",
      tools: ["Excel", "Visio", "POM-QM"],
      driveUrlKey: "certPkm"
    },
    {
      num: "06",
      title: "Statistical Quality Control & Capability Study",
      stack: "MINITAB · IBM SPSS",
      description:
        "Implementasi peta kendali statistik (X-bar, R, p-chart), uji normalitas, dan analisis kapabilitas proses (Cp/Cpk) untuk mengidentifikasi variasi penyebab cacat produksi.",
      tools: ["Minitab", "SPSS", "Excel"],
      driveUrlKey: "certIndevWorkshop"
    },
    {
      num: "07",
      title: "Facility Layout & Material Flow Mapping",
      stack: "AUTOCAD · MICROSOFT VISIO",
      description:
        "Perancangan tata letak fasilitas kerja dan pemetaan aliran material/proses bisnis menggunakan AutoCAD 2D dan diagram alir terstandar di Microsoft Visio.",
      tools: ["AutoCAD", "Visio", "Word"],
      driveUrlKey: "certComvisGmf"
    },
    {
      num: "08",
      title: "Linear Programming & Supply Chain Optimization",
      stack: "POM-QM · SUPPLY CHAIN MANAGEMENT",
      description:
        "Pemodelan optimasi transportasi, alokasi kapasitas produksi, dan perencanaan persediaan EOQ/ROP untuk efisiensi biaya logistik.",
      tools: ["POM-QM", "Excel", "SCM"],
      driveUrlKey: "certComvisPocari"
    }
  ],

  archiveDigital: [
    {
      num: "01",
      title: "Google Drive Operations & Certificate Vault",
      description:
        "Repositori terstruktur berbasis Google Drive yang menyimpan CV resmi, 19+ sertifikat kegiatan, dokumentasi magang PT Indah Kiat, dan portofolio Teknik Industri.",
      driveUrlKey: "resumePdf",
      badge: "Google Drive API"
    },
    {
      num: "02",
      title: "Google Apps Script Portfolio Backend",
      description:
        "API serverless berbasis Google Apps Script & Google Sheets untuk menyimpan pesan rekruter secara real-time, mengirim notifikasi email otomatis, dan memindai folder Drive.",
      driveUrlKey: "certPkm",
      badge: "Apps Script"
    },
    {
      num: "03",
      title: "HMTI, HARIN & INDEV 2025 Event Operations Kit",
      description:
        "Dokumentasi kepemimpinan acara sebagai Ketua Pelaksana KPU & HARIN 2025 serta Divisi Acara INDEV 2025, PPDK, dan Musyawarah Besar.",
      driveUrlKey: "certHarin",
      badge: "Event Ops"
    },
    {
      num: "04",
      title: "Industrial Visits & Career Readiness Portfolio",
      description:
        "Rekam jejak pembelajaran industri melalui Company Visit GMF AeroAsia, Pocari Sweat, INCARE 2024, Innovatech, dan Seminar Career Readiness.",
      driveUrlKey: "certCareerReadiness",
      badge: "Industry Exposure"
    }
  ]
};
