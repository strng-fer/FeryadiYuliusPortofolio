import { Github, Linkedin, Phone, Mail, MapPin, Award, FileText, Presentation } from 'lucide-react';
import { l, type L } from '@/lib/i18n-core';

export const NAV_LINKS = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Work', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Writing', href: '#publications' },
    { name: 'Certification', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = [
    { name: 'GitHub', url: 'https://github.com/strng-fer', icon: Github },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/feryadi-yulius/', icon: Linkedin },
    { name: 'WhatsApp', url: 'https://wa.me/6285174484303', icon: Phone }
];

export const ABOUT_DATA = {
    title: l("Profile", "Profil"),
    name: "Feryadi Yulius",
    subtitle: l("Data Scientist & AI Engineer", "Data Scientist & AI Engineer"),
    story: l(
        "Graduated Data Science student from Sumatera Institute of Technology (ITERA), focused on machine learning, deep learning, computer vision, natural language processing, business intelligence, and operations research. I build practical data products and explain technical ideas clearly.",
        "Lulusan Sains Data dari Institut Teknologi Sumatera (ITERA) dengan fokus pada machine learning, deep learning, computer vision, natural language processing, business intelligence, dan riset operasi. Saya membangun produk data yang praktis dan menjelaskan ide teknis dengan jelas."
    ),
    avatar: "/images/feryadi-yulius-avatar.webp",
    stats: [
        { label: l("Machine learning and deep learning", "Machine learning dan deep learning") },
        { label: l("Computer vision and NLP", "Computer vision dan NLP") },
        { label: l("Business intelligence and data visualization", "Business intelligence dan visualisasi data") },
        { label: l("Operations research and process optimization", "Riset operasi dan optimasi proses") },
    ]
};

export interface SkillItem {
    name: string;
    logo: string;
    secondaryLogo?: string;
    logos?: string[];
    category: L;
    group?: 'agentic' | 'deeplearning' | 'engineering' | 'analytics';
    description: L;
}

export const SKILLS_DATA: {
    title: L;
    description: L;
    skills: SkillItem[];
} = {
    title: l("Tools & Agentic Ecosystem", "Tools & Ekosistem Agentic"),
    description: l(
        "A specialized toolkit spanning Agentic AI IDEs, CLI autonomous agents, deep learning frameworks, and modern data platforms.",
        "Perangkat kerja yang mencakup IDE Agentic AI, agen otonom berbasis CLI, framework deep learning, dan platform data modern."
    ),
    skills: [
        {
            name: 'Antigravity & Agentic CLI',
            logo: '/logos/antigravity.svg',
            secondaryLogo: '/logos/claude.svg',
            logos: [
                '/logos/antigravity.svg',
                '/logos/claude.svg',
                '/logos/opencode.svg',
                '/logos/pi.svg',
                '/logos/9router.svg'
            ],
            category: l("Agentic IDE & CLI", "Agentic IDE & CLI"),
            group: 'agentic',
            description: l(
                "Unified autonomous developer stack: Google Antigravity IDE orchestrator paired with Claude Code, OpenCode, and Pi CLI agents, routed through 9Router.",
                "Stack developer otonom terpadu: Google Antigravity IDE sebagai orkestrator, dipasangkan dengan agen CLI Claude Code, OpenCode, dan Pi, dengan routing melalui 9Router."
            )
        },
        {
            name: 'Python',
            logo: '/logos/python.svg',
            category: l("Core Language", "Bahasa Utama"),
            group: 'engineering',
            description: l(
                "Core programming language for end-to-end data analysis, machine learning modeling, computer vision, and backend development.",
                "Bahasa pemrograman utama untuk analisis data end-to-end, pemodelan machine learning, computer vision, dan pengembangan backend."
            )
        },
        {
            name: 'PyTorch',
            logo: '/logos/pytorch.svg',
            category: l("Deep Learning", "Deep Learning"),
            group: 'deeplearning',
            description: l(
                "Leading open-source deep learning framework for constructing and training neural networks, CNNs, and computer vision pipelines.",
                "Framework deep learning open-source untuk membangun dan melatih neural network, CNN, dan pipeline computer vision."
            )
        },
        {
            name: 'Ultralytics YOLO',
            logo: '/logos/yolo.svg',
            category: l("Computer Vision", "Computer Vision"),
            group: 'deeplearning',
            description: l(
                "State-of-the-art real-time object detection and segmentation framework powering precision agriculture and infrastructure monitoring.",
                "Framework deteksi dan segmentasi objek real-time yang digunakan untuk pertanian presisi dan pemantauan infrastruktur."
            )
        },
        {
            name: 'OpenCV',
            logo: '/logos/opencv.svg',
            category: l("Computer Vision", "Computer Vision"),
            group: 'deeplearning',
            description: l(
                "Comprehensive computer vision library for image manipulation, video capture, bounding boxes, and visual preprocessing.",
                "Library computer vision untuk manipulasi gambar, pengambilan video, bounding box, dan preprocessing visual."
            )
        },
        {
            name: 'Hugging Face',
            logo: '/logos/huggingface.svg',
            category: l("AI & NLP Hub", "Hub AI & NLP"),
            group: 'deeplearning',
            description: l(
                "The AI community platform for state-of-the-art Transformer models, embeddings, datasets, and natural language pipelines.",
                "Platform komunitas AI untuk model Transformer, embedding, dataset, dan pipeline pemrosesan bahasa alami."
            )
        },
        {
            name: 'Streamlit',
            logo: '/logos/streamlit.svg',
            category: l("App Framework", "Framework Aplikasi"),
            group: 'analytics',
            description: l(
                "Fast Python web app framework to build and deploy interactive user interfaces for machine learning and data products.",
                "Framework web app Python untuk membangun dan men-deploy antarmuka interaktif bagi produk machine learning dan data."
            )
        },
        {
            name: 'Power BI',
            logo: '/logos/powerbi.svg',
            category: l("Business Intelligence", "Business Intelligence"),
            group: 'analytics',
            description: l(
                "Enterprise business intelligence platform for creating interactive executive dashboards, automated reporting, and KPI tracking.",
                "Platform business intelligence untuk membuat dashboard eksekutif interaktif, laporan otomatis, dan pelacakan KPI."
            )
        },
        {
            name: 'Docker',
            logo: '/logos/docker.svg',
            category: l("Containerization", "Kontainerisasi"),
            group: 'engineering',
            description: l(
                "Containerization platform ensuring isolated, reproducible environments and smooth deployment of AI/ML services.",
                "Platform kontainerisasi untuk lingkungan yang terisolasi dan dapat direproduksi, serta deployment layanan AI/ML yang lancar."
            )
        },
        {
            name: 'Git & GitHub',
            logo: '/logos/git.svg',
            secondaryLogo: '/logos/github.svg',
            category: l("Version Control", "Kontrol Versi"),
            group: 'engineering',
            description: l(
                "Distributed version control system and cloud platform for managing codebases, collaboration, and open-source projects.",
                "Sistem version control terdistribusi dan platform cloud untuk mengelola kode, kolaborasi, dan proyek open-source."
            )
        },
        {
            name: 'Google Colab',
            logo: '/logos/colab.svg',
            category: l("Cloud Notebook", "Notebook Cloud"),
            group: 'engineering',
            description: l(
                "Hosted Jupyter notebook service with free GPU/TPU acceleration for rapid prototyping and compute-intensive model training.",
                "Layanan Jupyter notebook berbasis cloud dengan akselerasi GPU/TPU gratis untuk prototyping cepat dan pelatihan model yang berat secara komputasi."
            )
        },
        {
            name: 'VS Code',
            logo: '/logos/vscode.svg',
            category: l("Code Editor", "Editor Kode"),
            group: 'engineering',
            description: l(
                "Primary development environment configured with Python extensions, debugging utilities, and integrated Git workflows.",
                "Lingkungan pengembangan utama yang dilengkapi ekstensi Python, alat debugging, dan alur kerja Git terintegrasi."
            )
        },
        {
            name: 'Jupyter',
            logo: '/logos/jupyter.svg',
            category: l("Data Science Notebook", "Notebook Sains Data"),
            group: 'engineering',
            description: l(
                "Interactive computational notebooks for exploratory data analysis, statistical visualization, and reproducible research.",
                "Notebook komputasi interaktif untuk analisis data eksploratif, visualisasi statistik, dan riset yang dapat direproduksi."
            )
        },
        {
            name: 'R',
            logo: '/logos/r.svg',
            category: l("Statistical Computing", "Komputasi Statistik"),
            group: 'analytics',
            description: l(
                "Statistical programming environment for rigorous hypothesis testing, econometric modeling, and publication graphics.",
                "Lingkungan pemrograman statistik untuk pengujian hipotesis yang ketat, pemodelan ekonometrika, dan grafik siap publikasi."
            )
        },
        {
            name: 'Kaggle',
            logo: '/logos/kaggle.svg',
            category: l("Data Platform", "Platform Data"),
            group: 'analytics',
            description: l(
                "Platform for predictive modeling competitions, benchmark dataset exploration, and community data science notebooks.",
                "Platform untuk kompetisi pemodelan prediktif, eksplorasi dataset benchmark, dan notebook sains data dari komunitas."
            )
        },
        {
            name: 'Notion',
            logo: '/logos/notion.svg',
            category: l("Productivity & Wiki", "Produktivitas & Wiki"),
            group: 'analytics',
            description: l(
                "Connected workspace for structuring research notes, thesis literature reviews, sprint planning, and knowledge management.",
                "Workspace terhubung untuk menyusun catatan riset, tinjauan pustaka skripsi, perencanaan sprint, dan manajemen pengetahuan."
            )
        },
    ]
};

export type ProjectCategory = 'data-science' | 'data-analytics';

export interface ProjectCategoryInfo {
    id: 'all' | ProjectCategory;
    label: L;
    badge: L;
    tagline: L;
    description: L;
}

export const PROJECT_CATEGORIES: ProjectCategoryInfo[] = [
    {
        id: 'all',
        label: l("All Projects", "Semua Proyek"),
        badge: l("All Domains", "Semua Bidang"),
        tagline: l("Complete Portfolio", "Portofolio Lengkap"),
        description: l(
            "Explore all selected work spanning computer vision, machine learning, NLP, and business intelligence.",
            "Jelajahi seluruh karya pilihan di bidang computer vision, machine learning, NLP, dan business intelligence."
        )
    },
    {
        id: 'data-science',
        label: l("Data Science & AI", "Sains Data & AI"),
        badge: l("AI / ML / DL / CV / NLP", "AI / ML / DL / CV / NLP"),
        tagline: l("AI / ML / DL · Computer Vision · NLP", "AI / ML / DL · Computer Vision · NLP"),
        description: l(
            "Deep neural networks, real-time object detection (YOLO), OCR pipelines, embeddings & multimodal LLM systems.",
            "Deep neural network, deteksi objek real-time (YOLO), pipeline OCR, embedding, dan sistem LLM multimodal."
        )
    },
    {
        id: 'data-analytics',
        label: l("Data Analytics & BI", "Analitik Data & BI"),
        badge: l("SQL · Power BI · Tableau · Stats", "SQL · Power BI · Tableau · Statistik"),
        tagline: l("SQL · Power BI · Operations Research · Analytics", "SQL · Power BI · Riset Operasi · Analitik"),
        description: l(
            "SQL KPI systems, executive dashboards, quantitative queuing models, statistical inference, and data storytelling.",
            "Sistem KPI berbasis SQL, dashboard eksekutif, model antrean kuantitatif, inferensi statistik, dan data storytelling."
        )
    }
];

export interface ProjectItem {
    title: L;
    description: L;
    image: string;
    category: ProjectCategory;
    dataAiHint?: string;
    skills: string[];
    keyFeatures: L[];
    techStack: string[];
    focus: L[];
    year: L;
    collaborators: string[];
    link?: string;
    relatedUrl1?: string;
    videoDemo?: string;
    collaboration?: L;
    collaborationLogo?: string;
}

export const SIDE_PROJECTS = {
    title: l("Side Projects", "Proyek Sampingan"),
    items: [
        {
            name: "ShareAja",
            href: "https://shareaja.my.id/",
            description: l(
                "Share text and code across devices without signing in.",
                "Kirim teks dan kode antarperangkat tanpa login."
            ),
        },
        {
            name: "ShortAja",
            href: "https://shortaja.my.id/",
            description: l(
                "Create custom short links and QR codes.",
                "Buat tautan pendek dan kode QR."
            ),
        },
    ],
};

export const PROJECTS_DATA: {
    title: L;
    description: L;
    projects: ProjectItem[];
} = {
    title: l("Selected Work", "Karya Pilihan"),
    description: l(
        "Research and applied projects across computer vision, deep learning, NLP, business intelligence, and operations research.",
        "Proyek riset dan terapan di bidang computer vision, deep learning, NLP, business intelligence, dan riset operasi."
    ),
    projects: [
        {
            title: l("Supply Chain Intelligence Copilot", "Supply Chain Intelligence Copilot"),
            category: "data-analytics",
            description: l(
                "Supply chain operations dashboard and SQL-backed copilot built for a fictional Indonesian FMCG distributor (Nusantara Distribusi Pangan, 100% synthetic demo data across 7 warehouses, 20 SKUs, 10 suppliers, and 300 shipments). Seven PostgreSQL analytics views define OTIF, fill rate, delay rate, supplier OTD and in-full, 7-day stockout risk, and inventory value once, so the dashboards, weekly PDF/Markdown/CSV reports, and LangGraph copilot report identical numbers. Copilot responses separate code-computed facts, cited SOP sections, labeled hypotheses, and data limitations, while every recommendation stays inside a four-role human approval workflow with an audit trail.",
                "Dashboard operasional rantai pasok dan copilot berbasis SQL untuk distributor FMCG fiktif di Indonesia (Nusantara Distribusi Pangan, data demo 100% sintetis dengan 7 gudang, 20 SKU, 10 pemasok, dan 300 pengiriman). Tujuh view analitik PostgreSQL mendefinisikan OTIF, fill rate, delay rate, OTD dan in-full pemasok, risiko stockout 7 hari, serta nilai persediaan di satu tempat, sehingga dashboard, laporan mingguan PDF/Markdown/CSV, dan copilot LangGraph menampilkan angka yang sama. Jawaban copilot memisahkan fakta hasil komputasi kode, kutipan bagian SOP, hipotesis berlabel, dan keterbatasan data, sementara setiap rekomendasi tetap melalui alur persetujuan manusia dengan empat peran dan audit trail."
            ),
            image: "/images/projects/supply-chain-copilot.webp",
            dataAiHint: "supply chain analytics dashboard and sql copilot",
            skills: ["PostgreSQL", "SQL Analytics", "Python", "FastAPI", "LangGraph", "Next.js", "pgvector", "RAG", "Text-to-SQL", "TypeScript", "Docker", "pytest", "Playwright"],
            keyFeatures: [
                l(
                    "Single source of KPI truth: 7 PostgreSQL analytics views compute OTIF, fill rate, delay rate, supplier OTD and in-full, stock cover, 7-day projected stock, and inventory value for every dashboard screen, report, and copilot query",
                    "Satu sumber kebenaran KPI: 7 view analitik PostgreSQL menghitung OTIF, fill rate, delay rate, OTD dan in-full pemasok, stock cover, proyeksi stok 7 hari, dan nilai persediaan untuk setiap layar dashboard, laporan, dan query copilot"
                ),
                l(
                    "Exception-first operations console: 8 app workspaces (Overview, Inventory, Logistics, Procurement, AI Copilot, Reports, Approvals, and Admin/Audit) with persistent URL filters, KPI drilldowns, and Recharts trend visualizations",
                    "Konsol operasional yang mengutamakan exception: 8 workspace aplikasi (Overview, Inventory, Logistics, Procurement, AI Copilot, Reports, Approvals, dan Admin/Audit) dengan filter URL persisten, drilldown KPI, dan visualisasi tren Recharts"
                ),
                l(
                    "Guarded Text-to-SQL and hybrid RAG: sqlglot AST validation on a read-only PostgreSQL role limited to 7 views, paired with pgvector HNSW (bge-m3 1024-d) and PostgreSQL full-text search via reciprocal-rank fusion over 5 operational SOPs",
                    "Text-to-SQL dengan pengaman dan hybrid RAG: validasi AST sqlglot pada role PostgreSQL read-only yang dibatasi ke 7 view, dipadukan dengan pgvector HNSW (bge-m3 1024-d) dan full-text search PostgreSQL melalui reciprocal-rank fusion atas 5 SOP operasional"
                ),
                l(
                    "Bounded LangGraph copilot with citation checks: deterministic keyword routing, hard caps of 10 steps and 6 tool calls, prompt-injection defense on retrieved SOP text, invalid-citation removal, causal-claim rewriting, and abstention when evidence is missing",
                    "Copilot LangGraph dengan batasan dan pengecekan sitasi: routing kata kunci yang deterministik, batas tegas 10 langkah dan 6 pemanggilan tool, pertahanan prompt injection pada teks SOP yang diambil, penghapusan sitasi tidak valid, penulisan ulang klaim kausal, dan menahan jawaban saat bukti tidak tersedia"
                ),
                l(
                    "Multi-provider LLM runtime and chat archive: local CPU Ollama (qwen2.5:3b) with data-only fallback when offline, account session history with executive summaries, and Manager/Admin settings for OpenAI, Anthropic, DeepSeek, or OpenAI-compatible APIs",
                    "Runtime LLM multi-provider dan arsip chat: Ollama lokal di CPU (qwen2.5:3b) dengan fallback khusus data saat offline, riwayat sesi per akun dengan ringkasan eksekutif, serta pengaturan Manager/Admin untuk API OpenAI, Anthropic, DeepSeek, atau API yang kompatibel dengan OpenAI"
                ),
                l(
                    "Weekly reports and four-role human approvals: one-click weekly reports exported to PDF (ReportLab), Markdown, or CSV, plus Viewer, Analyst, Manager, and Admin RBAC moving recommendation drafts through audited approval states with no external write-backs",
                    "Laporan mingguan dan persetujuan manusia dengan empat peran: laporan mingguan sekali klik yang diekspor ke PDF (ReportLab), Markdown, atau CSV, serta RBAC Viewer, Analyst, Manager, dan Admin yang membawa draf rekomendasi melalui tahapan persetujuan teraudit tanpa write-back ke sistem eksternal"
                ),
                l(
                    "Verified with automated tests on tuned synthetic data: backend pytest suite (463 passing baseline tests plus PDF, LLM settings, and session coverage), Vitest unit tests, and Playwright E2E specs over a reproducible synthetic dataset (~86.6% OTIF, ~96.7% fill rate, 13 of 140 SKU-locations at 7-day stockout risk)",
                    "Diverifikasi dengan pengujian otomatis pada data sintetis yang telah disetel: suite pytest backend (463 tes baseline lolos, ditambah cakupan PDF, pengaturan LLM, dan sesi), unit test Vitest, dan spesifikasi E2E Playwright pada dataset sintetis yang dapat direproduksi (~86.6% OTIF, ~96.7% fill rate, 13 dari 140 SKU-lokasi berisiko stockout dalam 7 hari)"
                )
            ],
            techStack: ["Next.js 16 & React 19", "TypeScript", "Tailwind CSS 4", "Recharts 3", "Python 3.12 & FastAPI", "PostgreSQL 16 & pgvector", "SQLAlchemy 2 & sqlglot", "LangGraph", "Ollama (qwen2.5:3b & bge-m3)", "ReportLab PDF", "Docker Compose", "pytest, Vitest & Playwright"],
            focus: [
                l("Supply Chain Analytics", "Analitik Rantai Pasok"),
                l("Business Intelligence & KPI Views", "Business Intelligence & View KPI"),
                l("Guarded Text-to-SQL", "Text-to-SQL dengan Pengaman"),
                l("Hybrid RAG & SOP Citations", "Hybrid RAG & Sitasi SOP"),
                l("Human-in-the-Loop AI", "AI Human-in-the-Loop"),
                l("Full-Stack Data Products", "Produk Data Full-Stack")
            ],
            year: l("2026", "2026"),
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/supply-chain-intelligence-copilot"
        },
        {
            title: l("Indonesia Regional Intelligence", "Indonesia Regional Intelligence"),
            category: "data-analytics",
            description: l(
                "Interactive Power BI dashboard and insight report on economic and social conditions across Indonesia's 38 provinces. The project combines official BPS data from 2024–2025 to compare gross regional domestic product, human development, poverty, and open unemployment.",
                "Dashboard Power BI interaktif dan laporan analisis kondisi ekonomi dan sosial di 38 provinsi Indonesia. Proyek ini menggabungkan data resmi BPS 2024–2025 untuk membandingkan PDRB, Indeks Pembangunan Manusia (IPM), kemiskinan, dan Tingkat Pengangguran Terbuka (TPT)."
            ),
            image: "/images/projects/indonesia-regional-intelligence.webp",
            dataAiHint: "indonesia regional economics power bi dashboard",
            skills: ["Power BI", "DAX", "Python", "Data Modeling", "Data Quality", "Data Visualization"],
            keyFeatures: [
                l(
                    "A Python pipeline prepares 581 observations from nine BPS tables and reconciles the results against the original publications.",
                    "Pipeline Python menyiapkan 581 observasi dari sembilan tabel BPS dan mencocokkan hasilnya dengan publikasi sumber."
                ),
                l(
                    "A star schema and 30 DAX measures support six report pages with region and period filters, province drill-through, and links to source tables.",
                    "Star schema dan 30 measure DAX mendukung enam halaman laporan dengan filter wilayah dan periode, drill-through provinsi, serta tautan ke tabel sumber."
                ),
                l(
                    "The insight report documents five cross-province findings, including how poverty rates and population counts can lead to different priorities.",
                    "Laporan analisis merangkum lima temuan antarprovinsi, termasuk bagaimana persentase dan jumlah penduduk miskin dapat menghasilkan prioritas yang berbeda."
                )
            ],
            techStack: ["Python", "Power BI", "DAX"],
            focus: [
                l("Business Intelligence", "Business Intelligence"),
                l("Regional Economic Analysis", "Analisis Ekonomi Regional"),
                l("Data Quality", "Kualitas Data")
            ],
            year: l("2026", "2026"),
            collaborators: ["Feryadi Yulius"],
            link: "https://app.powerbi.com/view?r=eyJrIjoiNTY0NGQxOGYtMzI1MC00NGZjLWE1YTAtZjc3NTUwN2IwOGIyIiwidCI6IjgyMTE5NTA1LTdmNTYtNGUxZC04NTlhLWJiZWFjODNhNzhhMCIsImMiOjEwfQ%3D%3D",
            relatedUrl1: "https://github.com/strng-fer/indonesia-regional-intelligence"
        },
        {
            title: l("MPL ID Season 18: Scraper, Dataset & Power BI Dashboard", "MPL ID Season 18: Scraper, Dataset & Dashboard Power BI"),
            category: "data-analytics",
            description: l(
                "End-to-end data pipeline for MPL Indonesia (Mobile Legends: Bang Bang Professional League). The id-mpl.com site offers no API, export, or season archive, so its public pages are scraped and turned into 21 clean, tested CSV tables (80 matches, 215 games, 2,150 box-score rows, 91 players, 133 heroes). The data is published on Kaggle (CC BY 4.0) and visualized in an interactive five-page Power BI dashboard and a 19-slide analysis report.",
                "Pipeline data end-to-end untuk MPL Indonesia (Mobile Legends: Bang Bang Professional League). Situs id-mpl.com tidak menyediakan API, export, maupun arsip musim, sehingga halaman publiknya di-scrape dan diubah menjadi 21 tabel CSV yang rapi dan teruji (80 match, 215 game, 2.150 baris box score, 91 pemain, 133 hero). Data dipublikasikan di Kaggle (CC BY 4.0) lalu divisualisasikan dalam dashboard Power BI interaktif lima halaman dan laporan analisis 19 slide."
            ),
            image: "/images/projects/mpl-season-18.webp",
            dataAiHint: "mpl esports power bi dashboard",
            skills: ["Python", "Web Scraping", "Data Engineering", "Power BI", "DAX", "Power Query", "Data Modeling", "pytest", "Data Storytelling"],
            keyFeatures: [
                l(
                    "Python scraper (mplid package): about 90 requests with a 0.4-second delay, a 6-hour HTML cache, dated snapshots, and backoff on 403/429/503",
                    "Scraper Python (paket mplid): sekitar 90 request dengan jeda 0,4 detik, cache HTML 6 jam, snapshot per tanggal, dan backoff saat 403/429/503"
                ),
                l(
                    "Server-side HTML and match-detail fragment parsing, including Indonesian number formats and win/loss labels taken from the victory/defeat classes",
                    "Parsing HTML server-side dan fragment match-detail, termasuk format angka Indonesia dan label menang/kalah dari kelas victory/defeat"
                ),
                l(
                    "Entity resolution: per-team alignment of player name spellings (exact match, then fuzzy match at ≥ 0.85 similarity) and de-duplication of matches that appear 3 times in the schedule HTML",
                    "Resolusi entitas: penyelarasan ejaan nama pemain per tim (exact match lalu fuzzy match dengan kemiripan ≥ 0,85) dan de-duplikasi match yang muncul 3 kali di HTML jadwal"
                ),
                l(
                    "Data validation: cross-check of total picks (2,150) across four tables, a data quality report, and 85 offline unit tests with HTML fixtures, run through GitHub Actions CI",
                    "Validasi data: cek silang total pick (2.150) di empat tabel, laporan kualitas data, dan 85 unit test offline dengan fixture HTML, dijalankan lewat GitHub Actions CI"
                ),
                l(
                    "21-table CSV dataset with consistent join keys, a complete data dictionary, and upsert-based updates; published on Kaggle",
                    "Dataset 21 tabel CSV dengan kunci join seragam, data dictionary lengkap, dan update bersifat upsert; dipublikasikan di Kaggle"
                ),
                l(
                    "Five-page Power BI dashboard (Overview, Teams, Heroes, Players, Matches) with a 16-table model, 18 relationships, and 47 DAX measures",
                    "Dashboard Power BI lima halaman (Overview, Teams, Heroes, Players, Matches) dengan model 16 tabel, 18 relasi, dan 47 measure DAX"
                ),
                l(
                    "Key insights: BTR won the title from 4th place in the Regular Season, Freya had 98% presence, Paquito was picked 102 times but had only a 44% win rate, and games averaged 16.6 minutes with 22.5 kills",
                    "Insight utama: BTR juara dari peringkat 4 Regular Season, presence Freya 98%, Paquito dipick 102 kali tetapi win rate hanya 44%, rata-rata game 16,6 menit dengan 22,5 kill"
                )
            ],
            techStack: ["Python >= 3.10", "Requests, BeautifulSoup & lxml", "Pandas", "pytest", "GitHub Actions", "Power BI (PBIP/PBIR)", "DAX", "Power Query", "Kaggle"],
            focus: [
                l("Data Engineering", "Data Engineering"),
                l("Web Scraping", "Web Scraping"),
                l("Business Intelligence", "Business Intelligence"),
                l("Sports & Esports Analytics", "Analitik Olahraga & Esports"),
                l("Data Quality", "Kualitas Data"),
                l("Data Visualization", "Visualisasi Data")
            ],
            year: l("2026", "2026"),
            collaborators: ["Feryadi Yulius"],
            link: "https://app.powerbi.com/view?r=eyJrIjoiZDQ2Yzk1YjAtMzFmMi00ZWJhLTlkMzEtMGQ5MTc2NDg2OWQyIiwidCI6IjgyMTE5NTA1LTdmNTYtNGUxZC04NTlhLWJiZWFjODNhNzhhMCIsImMiOjEwfQ%3D%3D",
            relatedUrl1: "https://github.com/strng-fer/MPLAnalisis"
        },
        {
            title: l("Nutrition Facts AI — Extraction & Reconstruction", "Nutrition Facts AI — Ekstraksi & Rekonstruksi"),
            category: "data-science",
            description: l(
                "An AI application that extracts Nutrition Facts information from images of food and beverage packaging. The system automatically turns raw images into structured, ready-to-use JSON data and runs locally on FastAPI, which serves both an interactive web UI and a REST API.",
                "Aplikasi AI cerdas untuk mengekstrak Informasi Nilai Gizi (Nutrition Facts) dari gambar kemasan produk makanan atau minuman. Sistem ini secara otomatis memproses gambar mentah menjadi data JSON terstruktur yang siap digunakan, berjalan secara lokal menggunakan FastAPI yang melayani antarmuka web interaktif (Web UI) sekaligus REST API."
            ),
            image: "/images/projects/nutrition-facts.webp",
            dataAiHint: "nutrition facts analyzer",
            skills: ["Python", "FastAPI", "YOLOv8", "Roboflow", "PaddleOCR", "EasyOCR", "Google Gemini Flash", "OpenCV", "Pillow"],
            keyFeatures: [
                l(
                    "Area detection: a YOLOv8 model (via Roboflow) identifies and marks the bounding box of the nutrition table on the packaging",
                    "Deteksi Area: Menggunakan model YOLOv8 (via Roboflow) untuk mengidentifikasi dan menandai bounding box tabel nutrisi pada kemasan"
                ),
                l(
                    "Image cropping & normalization: OpenCV and Pillow crop the table area automatically and apply preprocessing (grayscale, upscale, threshold) to make it easier to read",
                    "Crop & Normalisasi Citra: Menggunakan OpenCV dan Pillow untuk memotong area tabel secara otomatis dan melakukan preprocessing (grayscale, upscale, threshold) agar mudah dibaca"
                ),
                l(
                    "Text reading (OCR): PaddleOCR as the main engine and EasyOCR as a fallback to extract text characters from the image",
                    "Pembacaan Teks (OCR): Menggunakan PaddleOCR sebagai mesin utama dan EasyOCR sebagai fallback untuk mengekstrak karakter teks dari gambar"
                ),
                l(
                    "Data reconstruction (LLM): Google Gemini Flash fixes OCR typos and rearranges the results into a standardized JSON format",
                    "Rekonstruksi Data (LLM): Menggunakan Google Gemini Flash untuk memperbaiki typo hasil OCR dan menyusunnya ulang ke dalam format JSON yang terstandarisasi"
                ),
                l(
                    "Interactive web UI & REST API: runs locally on FastAPI, providing a user-friendly web interface and a REST API for system integration",
                    "Web UI Interaktif & REST API: Berjalan secara lokal menggunakan FastAPI yang menyediakan antarmuka web ramah pengguna sekaligus REST API untuk integrasi sistem"
                ),
                l(
                    "Source code & installation: complete documentation and an open repository for easy testing and self-hosted deployment",
                    "Kode Sumber & Instalasi: Dokumentasi lengkap dan repositori terbuka untuk memudahkan pengujian dan deployment mandiri"
                )
            ],
            techStack: ["Python", "FastAPI", "YOLOv8", "Roboflow", "PaddleOCR", "EasyOCR", "Google Gemini Flash", "OpenCV", "Pillow"],
            focus: [
                l("Computer Vision", "Computer Vision"),
                l("Object Detection", "Deteksi Objek"),
                l("Optical Character Recognition (OCR)", "Optical Character Recognition (OCR)"),
                l("LLM Data Reconstruction", "Rekonstruksi Data dengan LLM"),
                l("Multimodal AI", "AI Multimodal"),
                l("Information Extraction", "Ekstraksi Informasi")
            ],
            year: l("Current project", "Proyek berjalan"),
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/nutrition-facts-analyzer",
            videoDemo: "https://youtu.be/s_bRi3-MFhY"
        },
        {
            title: l("Evaluation of Faster R-CNN & YOLO for Belitung Coastal Waters", "Evaluasi Faster R-CNN & YOLO untuk Perairan Pesisir Belitung"),
            category: "data-science",
            description: l(
                "Bachelor thesis conducted in research collaboration with Badan Riset dan Inovasi Nasional (BRIN), evaluating Faster R-CNN and YOLO for object detection on coastal water imagery. The work compares accuracy and inference speed through preprocessing, augmentation, fine-tuning, and evaluation using mAP, precision, recall, and F1-score.",
                "Skripsi yang dikerjakan dalam kolaborasi riset dengan Badan Riset dan Inovasi Nasional (BRIN), mengevaluasi Faster R-CNN dan YOLO untuk deteksi objek pada citra perairan pesisir. Penelitian ini membandingkan akurasi dan kecepatan inferensi melalui preprocessing, augmentasi, fine-tuning, dan evaluasi menggunakan mAP, precision, recall, dan F1-score."
            ),
            image: "/images/projects/frcnn-vs-yolo.webp",
            dataAiHint: "coastal object detection",
            skills: ["Python", "Faster R-CNN", "YOLO", "PyTorch", "Model Evaluation"],
            keyFeatures: [
                l("Research collaboration with Badan Riset dan Inovasi Nasional (BRIN)", "Kolaborasi riset dengan Badan Riset dan Inovasi Nasional (BRIN)"),
                l("Comparative evaluation of Faster R-CNN and YOLO for coastal water imagery", "Evaluasi komparatif Faster R-CNN dan YOLO untuk citra perairan pesisir"),
                l("Preprocessing, augmentation, and model fine-tuning", "Preprocessing, augmentasi, dan fine-tuning model"),
                l("Accuracy and inference-speed comparison", "Perbandingan akurasi dan kecepatan inferensi"),
                l("Evaluation with mAP, precision, recall, and F1-score", "Evaluasi dengan mAP, precision, recall, dan F1-score"),
            ],
            techStack: ["Python", "PyTorch", "Faster R-CNN", "YOLO", "Data Augmentation"],
            focus: [
                l("Object Detection", "Deteksi Objek"),
                l("Deep Learning", "Deep Learning"),
                l("Model Evaluation", "Evaluasi Model"),
                l("Coastal Monitoring", "Pemantauan Pesisir"),
                l("BRIN Research Collaboration", "Kolaborasi Riset BRIN")
            ],
            year: l("Bachelor thesis", "Skripsi"),
            collaborators: ["Feryadi Yulius", "Ahmad Luky Ramdani, S.Kom, M.Kom", "Prof. Dr. Esa Prakasa, S.T, M.T"],
            collaboration: l("Badan Riset dan Inovasi Nasional (BRIN)", "Badan Riset dan Inovasi Nasional (BRIN)"),
            collaborationLogo: "/images/logo-brin.png",
            link: "https://repository.itera.ac.id/depan/submission/SB2610070013"
        },
        {
            title: l("AI Portfolio Architect: Autonomous Blueprint & System Generator", "AI Portfolio Architect: Generator Blueprint & Sistem Otonom"),
            category: "data-science",
            description: l(
                "An autonomous AI agent orchestration system built on CLI agents (Claude Code, OpenCode, Codex) that analyzes real job postings, maps skill gaps, pulls current references from GitHub and ArXiv, and then designs production-grade Portfolio Project Blueprints. It includes automatic Mermaid architecture diagrams, multi-stage quality review by a Staff Engineer persona (Anti-CRUD rule & Google XYZ formula), and compilation into a PDF concept document.",
                "Sistem orkestrasi AI Agent otonom berbasis CLI (Claude Code, OpenCode, Codex) yang menganalisis iklan lowongan kerja nyata, memetakan kesenjangan kompetensi (skill gaps), mengekstraksi referensi mutakhir dari GitHub dan ArXiv, lalu merancang Blueprint Proyek Portofolio berstandar produksi. Dilengkapi diagram arsitektur Mermaid otomatis, evaluasi kualitas bertingkat dengan persona Staff Engineer (Anti-CRUD rule & Google XYZ formula), serta kompilasi dokumen konseptual PDF."
            ),
            image: "/images/projects/ai-portfolio-architect.webp",
            dataAiHint: "ai portfolio architect autonomous agent blueprint generator",
            skills: ["AI Agents", "Python", "JobSpy", "Prompt Engineering", "Mermaid.js", "Puppeteer", "ArXiv API", "GitHub API", "Information Extraction", "LLM Workflows"],
            keyFeatures: [
                l(
                    "Autonomous Job Scraping & Scoring: automatic job posting collection via JobSpy (Indeed, LinkedIn, Glassdoor) and fit ranking with a Portfolio Leverage Score (Skill-Bridge 40%, Problem Clarity 30%, Reusability 30%)",
                    "Autonomous Job Scraping & Scoring: Pengikisan lowongan otomatis via JobSpy (Indeed, LinkedIn, Glassdoor) dan perangkingan kecocokan menggunakan Portfolio Leverage Score (Skill-Bridge 40%, Problem Clarity 30%, Reusability 30%)"
                ),
                l(
                    "Posting Guard (Prompt Injection Defense): an automatic security layer (posting_guard.py) that strips prompt injection attempts from job postings before the LLM processes them",
                    "Posting Guard (Prompt Injection Defense): Lapisan keamanan otomatis (posting_guard.py) yang membersihkan iklan lowongan kerja dari upaya prompt injection sebelum diproses oleh model LLM"
                ),
                l(
                    "Dual-Miner Knowledge Acquisition: automatic extraction of relevant GitHub repositories (mine_github.py) and ArXiv papers (mine_arxiv.py) with a token-efficient digest summarizer",
                    "Dual-Miner Knowledge Acquisition: Ekstraksi otomatis repositori GitHub relevan (mine_github.py) dan publikasi ilmiah ArXiv (mine_arxiv.py) dengan digest summarizer hemat token"
                ),
                l(
                    "Drafter-Reviewer Loop Architecture: an automatic review step in which a Staff Engineer persona critiques each design draft to enforce the Anti-CRUD Rule and enterprise architecture feasibility",
                    "Drafter-Reviewer Loop Architecture: Mekanisme evaluasi otomatis di mana draf rancangan dikritisi oleh persona Staff Engineer untuk memastikan kepatuhan Anti-CRUD Rule dan kelayakan arsitektur enterprise"
                ),
                l(
                    "Automated Mermaid Diagrams & PDF Compilation: generates Mermaid (.mmd) data-flow and architecture diagrams that are rendered to PNG automatically and compiled into a polished PDF document (md-to-pdf)",
                    "Automated Mermaid Diagrams & PDF Compilation: Menghasilkan diagram alur data dan arsitektur Mermaid (.mmd) yang otomatis dirender ke PNG dan dikompilasi menjadi dokumen PDF elegan (md-to-pdf)"
                ),
                l(
                    "Executable Agent Prompt Pack: generates a structured instruction bundle (05_agent_prompts.md) containing P0 context prompts and milestones ready for AI coding agents (Cursor, Claude Code, Codex) to execute",
                    "Executable Agent Prompt Pack: Menggenerasi bundle instruksi terstruktur (05_agent_prompts.md) berisi prompt konteks P0 dan milestone yang siap dieksekusi oleh AI coding agents (Cursor, Claude Code, Codex)"
                ),
                l(
                    "Token-Lean Discipline: layered summarization and strict word budgets in every Markdown module to keep compute cost and model context usage down",
                    "Token-Lean Discipline: Sistem peringkasan berlapis dan anggaran kata ketat pada setiap modul Markdown untuk efisiensi biaya komputasi dan batas konteks model"
                )
            ],
            techStack: ["Python >= 3.10", "Claude Code / OpenCode CLI", "python-jobspy", "Node.js & Puppeteer", "@mermaid-js/mermaid-cli", "md-to-pdf", "Jina Reader API", "ArXiv API", "GitHub REST API"],
            focus: [
                l("Autonomous AI Agents", "AI Agent Otonom"),
                l("LLM Architecture & Guardrails", "Arsitektur & Guardrail LLM"),
                l("Job Market Intelligence", "Analisis Pasar Kerja"),
                l("Anti-CRUD Engineering", "Rekayasa Anti-CRUD"),
                l("System Blueprint Design", "Desain Blueprint Sistem"),
                l("Automated Diagramming & Publishing", "Pembuatan Diagram & Publikasi Otomatis")
            ],
            year: l("Current project", "Proyek berjalan"),
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/ai-portfolio-architect",
            relatedUrl1: "https://github.com/strng-fer/ai-portfolio-architect/blob/main/README.id.md"
        },
        {
            title: l("NeuralLens: Interactive Machine Learning & CNN Education and Simulation Platform", "NeuralLens: Platform Edukasi & Simulasi Interaktif Machine Learning & CNN"),
            category: "data-science",
            description: l(
                "A web-based interactive education and simulation platform that visualizes concepts from Machine Learning to Deep Learning, running 100% client-side in the web browser. It bridges the gap between abstract calculus and linear algebra theory and high-level libraries (PyTorch/TensorFlow) through real-time parameter manipulation at 60 FPS, with no Python installation or backend server required.",
                "Platform edukasi dan simulasi interaktif berbasis web untuk memvisualisasikan konsep Machine Learning hingga Deep Learning secara 100% client-side di dalam peramban web. Menjembatani jurang antara teori matematika kalkulus/aljabar linier yang abstrak dan pustaka tingkat tinggi (PyTorch/TensorFlow) melalui manipulasi parameter real-time dengan kecepatan 60 FPS tanpa memerlukan instalasi Python maupun server backend."
            ),
            image: "/images/projects/neurallens.webp",
            dataAiHint: "neurallens machine learning cnn simulation",
            skills: ["Next.js", "React 19", "TypeScript", "Tailwind CSS v4", "Zustand", "KaTeX", "Framer Motion", "Machine Learning", "Deep Learning", "CNN"],
            keyFeatures: [
                l(
                    "Dual-Mode Explanation System: Intuition Mode (everyday real-world analogies) and Math Mode (formal KaTeX formulas with variables visually linked to the simulation diagram)",
                    "Sistem Penjelasan Dual-Mode: Mode Intuisi (analogi awam situasi nyata) dan Mode Matematika (formulasi KaTeX formal dengan variabel tertaut visual ke diagram simulasi)"
                ),
                l(
                    "Module 01 — Optimization & Gradient Descent: visualization of the 2D quadratic loss valley L(w) = (w - 3)² + 1, learning rate exploration (0.05 – 1.05) for convergence vs overshooting, plus Play/Pause, Step, and Reset controls",
                    "Modul 01 — Optimasi & Gradient Descent: Visualisasi kurva lembah rugi kuadratik 2D L(w) = (w - 3)² + 1, eksplorasi learning rate (0.05 – 1.05) untuk konvergensi vs overshooting, serta kontrol Play/Pause, Step, dan Reset"
                ),
                l(
                    "Module 02 — Single Neuron (Perceptron): binary weather classification (Sunny vs Rainy), weighted sum & bias simulation, dynamic activation functions (Step, Sigmoid, ReLU), and a real-time decision boundary plot",
                    "Modul 02 — Neuron Tunggal (Perceptron): Klasifikasi cuaca biner (Cerah vs Hujan), simulasi penjumlahan terbobot & bias, fungsi aktivasi dinamis (Step, Sigmoid, ReLU), dan plot garis decision boundary real-time"
                ),
                l(
                    "Module 03 — Artificial Neural Network (MLP): layered SVG topology, forward pass signal flow visualization, backpropagation, and monitoring of the decreasing Mean Squared Error (MSE)",
                    "Modul 03 — Jaringan Saraf Tiruan (MLP): Topologi SVG berlapis, visualisasi aliran sinyal forward pass, transmisi propagasi balik (backpropagation), dan pemantauan penurunan nilai galat Mean Squared Error (MSE)"
                ),
                l(
                    "Module 04 — Computer Vision & CNN: an interactive 8x8 canvas for drawing digits 1–5, 3x3 convolution kernel operations with a sliding window, a 6x6 Feature Map matrix, 3x3 Max Pooling, and a digit probability distribution",
                    "Modul 04 — Penglihatan Komputer & CNN: Kanvas interaktif 8x8 untuk menggambar digit 1–5, operasi kernel konvolusi 3x3 dengan sliding window, matriks Feature Map 6x6, Max Pooling 3x3, dan distribusi probabilitas digit"
                ),
                l(
                    "100% Client-Side Architecture: all linear algebra, gradient, activation function, and convolution logic runs purely in the browser with no server latency, exported statically via GitHub Actions",
                    "Arsitektur 100% Client-Side: Seluruh logika aljabar linier, gradien, fungsi aktivasi, dan konvolusi berjalan murni di peramban tanpa latensi server, diekspor statis via GitHub Actions"
                ),
                l(
                    "60 FPS Performance: atomic reactive state management with Zustand keeps parameter slider changes smooth without excessive component tree re-renders",
                    "Performa Tinggi 60 FPS: Pengelolaan state reaktif atomik menggunakan Zustand untuk menjamin manipulasi slider parameter mulus tanpa re-render pohon komponen berlebih"
                ),
                l(
                    "Analytical Line Clipping Algorithm: analytical handling of the perceptron decision boundary within the [0, 1] × [0, 1] coordinate space, including epsilon threshold handling",
                    "Algoritma Analytical Line Clipping: Penanganan garis pemisah keputusan perceptron pada ruang koordinat [0, 1] × [0, 1] secara analitis dengan penanganan nilai ambang batas (epsilon threshold)"
                )
            ],
            techStack: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "Zustand", "KaTeX", "Framer Motion", "Lucide React", "GitHub Pages"],
            focus: [
                l("Machine Learning", "Machine Learning"),
                l("Deep Learning", "Deep Learning"),
                l("Convolutional Neural Networks (CNN)", "Convolutional Neural Networks (CNN)"),
                l("Interactive Simulation", "Simulasi Interaktif"),
                l("Client-Side Computing", "Komputasi Client-Side"),
                l("AI Education", "Edukasi AI")
            ],
            year: l("Current project", "Proyek berjalan"),
            collaborators: ["Feryadi Yulius"],
            link: "https://strng-fer.github.io/neurallens/",
            relatedUrl1: "https://github.com/strng-fer/neurallens"
        },
        {
            title: l("Pineapple Detection & Monitoring System", "Sistem Deteksi & Pemantauan Nanas"),
            category: "data-science",
            description: l(
                "A computer vision project for detecting and monitoring pineapple plants and fruits from images and videos. The system explores object detection, confidence visualization, and a pipeline for future tracking and counting in precision agriculture.",
                "Proyek computer vision untuk mendeteksi dan memantau tanaman serta buah nanas dari gambar dan video. Sistem ini mengeksplorasi deteksi objek, visualisasi confidence, dan pipeline untuk pelacakan serta penghitungan buah dalam pertanian presisi ke depannya."
            ),
            image: "/images/projects/pineapple-detection.webp",
            dataAiHint: "pineapple detection",
            skills: ["Python", "PyTorch", "YOLO", "OpenCV", "Computer Vision"],
            keyFeatures: [
                l("Pineapple object detection using deep learning", "Deteksi objek nanas menggunakan deep learning"),
                l("Image and video inference", "Inferensi pada gambar dan video"),
                l("Bounding box visualization and confidence scores", "Visualisasi bounding box dan confidence score"),
                l("Pipeline preparation for object tracking and counting", "Persiapan pipeline untuk pelacakan dan penghitungan objek"),
                l("Computer vision exploration for precision agriculture", "Eksplorasi computer vision untuk pertanian presisi"),
            ],
            techStack: ["Python", "PyTorch", "YOLO", "OpenCV", "Computer Vision"],
            focus: [
                l("Object Detection", "Deteksi Objek"),
                l("Deep Learning", "Deep Learning"),
                l("Computer Vision", "Computer Vision"),
                l("Precision Agriculture", "Pertanian Presisi")
            ],
            year: l("Current project", "Proyek berjalan"),
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/pineappleDetection"
        },
        {
            title: l("Pothole Detection — Road Infrastructure Monitoring", "Deteksi Lubang Jalan — Pemantauan Infrastruktur Jalan"),
            category: "data-science",
            description: l(
                "A YOLOv8 computer vision model for real-time pothole detection and spatial localization to support road maintenance planning. The project achieved Precision 0.831 and mAP@50 0.774.",
                "Model computer vision YOLOv8 untuk mendeteksi lubang jalan secara real-time beserta lokalisasi spasialnya guna mendukung perencanaan pemeliharaan jalan. Proyek ini mencapai Precision 0.831 dan mAP@50 0.774."
            ),
            image: "/images/projects/pothole-detection.webp",
            dataAiHint: "pothole detection",
            skills: ["Python", "YOLOv8", "OpenCV", "Infrastructure Monitoring"],
            keyFeatures: [
                l("Real-time pothole detection with YOLOv8", "Deteksi lubang jalan secara real-time dengan YOLOv8"),
                l("Spatial localization for road infrastructure monitoring", "Lokalisasi spasial untuk pemantauan infrastruktur jalan"),
                l("Precision of 0.831 and mAP@50 of 0.774", "Precision 0.831 dan mAP@50 0.774"),
                l("Computer vision support for road maintenance planning", "Dukungan computer vision untuk perencanaan pemeliharaan jalan"),
            ],
            techStack: ["Python", "YOLOv8", "OpenCV", "Computer Vision"],
            focus: [
                l("Object Detection", "Deteksi Objek"),
                l("Deep Learning", "Deep Learning"),
                l("Infrastructure Monitoring", "Pemantauan Infrastruktur"),
                l("Model Evaluation", "Evaluasi Model")
            ],
            year: l("Current project", "Proyek berjalan"),
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/MlopsAgakPusing"
        },
        {
            title: l("Phytoplankton Classification from Belitung Coastal Waters", "Klasifikasi Fitoplankton dari Perairan Pesisir Belitung"),
            category: "data-science",
            description: l(
                "Processed 236 images across 26 phytoplankton classes, expanded the dataset to over 10,000 images using nine augmentation techniques, and evaluated 13 CNN architecture variants. The work was deployed as a website and Android app, PlanktoScan, with BRIN copyright registration.",
                "Mengolah 236 gambar dari 26 kelas fitoplankton, memperluas dataset menjadi lebih dari 10.000 gambar dengan sembilan teknik augmentasi, dan mengevaluasi 13 varian arsitektur CNN. Hasilnya di-deploy sebagai website dan aplikasi Android bernama PlanktoScan, dengan pendaftaran hak cipta melalui BRIN."
            ),
            image: "/images/projects/phytoplankton-classification.webp",
            dataAiHint: "phytoplankton classification",
            skills: ["Python", "CNN", "Android", "Web Development", "Deep Learning"],
            keyFeatures: [
                l("Classification of 26 phytoplankton classes", "Klasifikasi 26 kelas fitoplankton"),
                l("Dataset expansion from 236 images to more than 10,000 images", "Perluasan dataset dari 236 gambar menjadi lebih dari 10.000 gambar"),
                l("Evaluation of 13 CNN architecture variants", "Evaluasi 13 varian arsitektur CNN"),
                l("Web and Android deployment through PlanktoScan", "Deployment web dan Android melalui PlanktoScan"),
                l("Copyright registration with BRIN", "Pendaftaran hak cipta melalui BRIN"),
            ],
            techStack: ["Python", "CNN", "Deep Learning", "Android", "Web Development"],
            focus: [
                l("Image Classification", "Klasifikasi Gambar"),
                l("Deep Learning", "Deep Learning"),
                l("Computer Vision", "Computer Vision"),
                l("Marine Research", "Riset Kelautan")
            ],
            link: "https://github.com/strng-fer/PlanktonIdentificationApps",
            year: l("2025", "2025"),
            collaborators: ["Feryadi Yulius", "Raid Muhammad Naufal", "Ahmad Luky Ramdani, S.Kom, M.Kom", "Prof. Dr. Esa Prakasa, S.T, M.T"],
            collaboration: l("Badan Riset dan Inovasi Nasional (BRIN)", "Badan Riset dan Inovasi Nasional (BRIN)"),
            collaborationLogo: "/images/logo-brin.png",
            videoDemo: "https://www.brin.go.id/en/news/130492/supporting-marine-ecosystem-conservation-brin-develops-planktoscan-to-identify-phytoplankton"
        },
        {
            title: l("Queue System Analysis for Car Refueling Lanes", "Analisis Sistem Antrean pada Jalur Pengisian BBM Mobil"),
            category: "data-analytics",
            description: l(
                "A quantitative study of vehicle queues at gas stations near Institut Teknologi Sumatera using M/M/1 and M/M/s queuing theory. The analysis identified peak congestion at ρ = 1.14 and recommended adding one server during rush hours.",
                "Studi kuantitatif antrean kendaraan di SPBU dekat Institut Teknologi Sumatera menggunakan teori antrean M/M/1 dan M/M/s. Analisis ini menemukan puncak kepadatan pada ρ = 1.14 dan merekomendasikan penambahan satu server pada jam sibuk."
            ),
            image: "/images/projects/queue-analysis.webp",
            dataAiHint: "queue analysis",
            skills: ["Quantitative Analysis", "Queuing Theory", "Statistical Analysis", "Process Optimization"],
            keyFeatures: [
                l("Analysis of vehicle queues at gas stations near ITERA", "Analisis antrean kendaraan di SPBU dekat ITERA"),
                l("M/M/1 and M/M/s queuing model comparison", "Perbandingan model antrean M/M/1 dan M/M/s"),
                l("Identification of peak congestion at ρ = 1.14", "Identifikasi puncak kepadatan pada ρ = 1.14"),
                l("Recommendation to add one server during rush hours", "Rekomendasi penambahan satu server pada jam sibuk"),
            ],
            techStack: ["Statistical Analysis", "Queuing Theory", "Quantitative Analysis", "Process Optimization"],
            focus: [
                l("Operations Research", "Riset Operasi"),
                l("Queueing Theory", "Teori Antrean"),
                l("Process Analysis", "Analisis Proses"),
                l("Optimization", "Optimasi")
            ],
            year: l("Current project", "Proyek berjalan"),
            collaborators: ["Feryadi Yulius", "Elok Fiola"]
        },
        {
            title: l("Outfit Recommendation Chatbot using NVIDIA", "Chatbot Rekomendasi Outfit dengan NVIDIA"),
            category: "data-science",
            description: l(
                "A personalized outfit recommendation system using Retrieval-Augmented Generation with NVIDIA Llama-3.1 Nemotron Nano 8B. It uses FAISS similarity search and prompt engineering to create context-aware stylist responses.",
                "Sistem rekomendasi outfit yang dipersonalisasi menggunakan Retrieval-Augmented Generation dengan NVIDIA Llama-3.1 Nemotron Nano 8B. Sistem ini memakai similarity search FAISS dan prompt engineering untuk menghasilkan respons ala stylist yang sesuai konteks."
            ),
            image: "/images/projects/outfit-chatbot.webp",
            dataAiHint: "outfit recommendation chatbot",
            skills: ["Python", "Llama-3.1", "RAG", "FAISS", "NVIDIA API", "NLP"],
            keyFeatures: [
                l("Context-aware outfit recommendations", "Rekomendasi outfit yang sesuai konteks"),
                l("Retrieval-Augmented Generation workflow", "Alur kerja Retrieval-Augmented Generation"),
                l("FAISS similarity search for relevant fashion context", "Similarity search FAISS untuk konteks fashion yang relevan"),
                l("Prompt engineering for stylist-style responses", "Prompt engineering untuk respons bergaya stylist"),
            ],
            techStack: ["Python", "Llama-3.1 Nemotron", "RAG", "FAISS", "NVIDIA API"],
            focus: [
                l("Generative AI", "Generative AI"),
                l("Natural Language Processing", "Natural Language Processing"),
                l("Recommendation Systems", "Sistem Rekomendasi"),
                l("Semantic Search", "Semantic Search")
            ],
            year: l("Current project", "Proyek berjalan"),
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/Outfit-Receomendations"
        },
        {
            title: l("Unsupervised LinkedIn Company Profile Embedding", "Embedding Profil Perusahaan LinkedIn secara Unsupervised"),
            category: "data-science",
            description: l(
                "An LSTM autoencoder that generates text embeddings from company profiles for similarity search. The work evaluates semantic similarity through embedding analysis and PCA/t-SNE visualization.",
                "Autoencoder LSTM yang menghasilkan text embedding dari profil perusahaan untuk similarity search. Proyek ini mengevaluasi kemiripan semantik melalui analisis embedding serta visualisasi PCA/t-SNE."
            ),
            image: "/images/projects/company-embeddings.webp",
            dataAiHint: "company profile embeddings",
            skills: ["Python", "LSTM", "Autoencoder", "NLP", "Similarity Search"],
            keyFeatures: [
                l("Unsupervised learning for company profile representation", "Unsupervised learning untuk representasi profil perusahaan"),
                l("LSTM autoencoder-based text embeddings", "Text embedding berbasis autoencoder LSTM"),
                l("Similarity search across company profiles", "Similarity search antarprofil perusahaan"),
                l("PCA and t-SNE embedding visualization", "Visualisasi embedding dengan PCA dan t-SNE"),
            ],
            techStack: ["Python", "LSTM", "Autoencoder", "NLP", "PCA", "t-SNE"],
            focus: [
                l("Unsupervised Learning", "Unsupervised Learning"),
                l("NLP", "NLP"),
                l("Text Embeddings", "Text Embedding"),
                l("Similarity Search", "Similarity Search")
            ],
            year: l("Current project", "Proyek berjalan"),
            collaborators: ["Feryadi Yulius", "Mizran Yusuf Rabanni", "Diana"],
            link: "https://github.com/strng-fer/TubesDeployStreamlit",
            videoDemo: "https://youtu.be/vkkKK3qM0o0"
        },
        {
            title: l("Infographic: Exploring Rice Production in Indonesia", "Infografis: Menelusuri Produksi Padi di Indonesia"),
            category: "data-analytics",
            description: l(
                "An infographic titled “From Fields to Distribution” that uses harvest area, average grain prices, and total production data to highlight geographical inequalities in Indonesian food security. Submitted to the 2025 Gammafest IPB Statistical Visualization Competition.",
                "Infografis berjudul “From Fields to Distribution” yang memanfaatkan data luas panen, rata-rata harga gabah, dan total produksi untuk menyoroti ketimpangan geografis dalam ketahanan pangan Indonesia. Diikutsertakan dalam Kompetisi Visualisasi Statistik Gammafest IPB 2025."
            ),
            image: "/images/projects/rice-production.webp",
            dataAiHint: "rice production infographic",
            skills: ["Data Visualization", "Graphic Design", "Statistical Analysis", "Storytelling"],
            keyFeatures: [
                l("Visualization of harvest area, grain prices, and production", "Visualisasi luas panen, harga gabah, dan produksi"),
                l("Geographical comparison of Indonesian rice production", "Perbandingan geografis produksi padi Indonesia"),
                l("Data storytelling for food security insights", "Data storytelling untuk insight ketahanan pangan"),
                l("Submission to the 2025 Gammafest IPB competition", "Diikutsertakan dalam kompetisi Gammafest IPB 2025"),
            ],
            techStack: ["Data Visualization", "Statistical Analysis", "Graphic Design", "Data Storytelling"],
            focus: [
                l("Data Visualization", "Visualisasi Data"),
                l("Statistical Analysis", "Analisis Statistik"),
                l("Food Security", "Ketahanan Pangan"),
                l("Communication", "Komunikasi")
            ],
            year: l("2025", "2025"),
            collaborators: ["Feryadi Yulius", "Hermawan Manurung", "Nurul Alfajar Gumel"],
            link: "https://www.linkedin.com/in/feryadi-yulius/overlay/Project/1310830274/treasury/?profileId=ACoAADUehr0BkLX40ZplO3rssLqv8GMFPvs6JSs"
        },
        {
            title: l("Toy Store KPI Analysis with Power BI Dashboard", "Analisis KPI Toko Mainan dengan Dashboard Power BI"),
            category: "data-analytics",
            description: l(
                "A business intelligence dashboard for Maven Toys that tracks total orders, revenue, profit, product-category trends, and revenue growth for interactive management analysis.",
                "Dashboard business intelligence untuk Maven Toys yang memantau total pesanan, pendapatan, laba, tren kategori produk, dan pertumbuhan pendapatan untuk analisis manajemen secara interaktif."
            ),
            image: "/images/projects/toy-store-kpi.webp",
            dataAiHint: "toy store dashboard",
            skills: ["Power BI", "Data Analytics", "KPI Dashboarding"],
            keyFeatures: [
                l("Interactive tracking of orders, revenue, and profit", "Pemantauan interaktif pesanan, pendapatan, dan laba"),
                l("Product-category performance analysis", "Analisis performa kategori produk"),
                l("Revenue growth monitoring", "Pemantauan pertumbuhan pendapatan"),
                l("Management-ready KPI dashboard", "Dashboard KPI yang siap dipakai manajemen"),
            ],
            techStack: ["Power BI", "Data Analytics", "KPI Dashboarding"],
            focus: [
                l("Business Intelligence", "Business Intelligence"),
                l("Data Analytics", "Analitik Data"),
                l("KPI Monitoring", "Pemantauan KPI"),
                l("Data Visualization", "Visualisasi Data")
            ],
            year: l("Current project", "Proyek berjalan"),
            collaborators: ["Feryadi Yulius"]
        },
        {
            title: l("Spices Detection with Streamlit", "Deteksi Rempah dengan Streamlit"),
            category: "data-science",
            description: l(
                "An AI-powered platform that identifies 31 varieties of Indonesian spices through image analysis. The Streamlit app reaches up to 83% prediction accuracy and supports cultural and culinary education.",
                "Platform berbasis AI yang mengidentifikasi 31 jenis rempah Indonesia melalui analisis gambar. Aplikasi Streamlit ini mencapai akurasi prediksi hingga 83% dan mendukung edukasi budaya serta kuliner."
            ),
            image: "/images/projects/spices-detection.webp",
            dataAiHint: "indonesian spices",
            skills: ["Python", "Deep Learning", "Streamlit", "Computer Vision"],
            keyFeatures: [
                l("Image-based identification of 31 Indonesian spice varieties", "Identifikasi 31 jenis rempah Indonesia berbasis gambar"),
                l("Interactive Streamlit inference interface", "Antarmuka inferensi Streamlit yang interaktif"),
                l("Prediction accuracy of up to 83%", "Akurasi prediksi hingga 83%"),
                l("Application for cultural and culinary education", "Aplikasi untuk edukasi budaya dan kuliner"),
            ],
            techStack: ["Python", "Deep Learning", "Streamlit", "Computer Vision"],
            focus: [
                l("Image Classification", "Klasifikasi Gambar"),
                l("Deep Learning", "Deep Learning"),
                l("Computer Vision", "Computer Vision"),
                l("Cultural Education", "Edukasi Budaya")
            ],
            link: "https://deteksi-rempah.streamlit.app/",
            relatedUrl1: "https://github.com/strng-fer/deteksirempah",
            year: l("2024", "2024"),
            collaborators: ["Feryadi Yulius"]
        },
        {
            title: l("Know Your Batik Website with Streamlit", "Website Know Your Batik dengan Streamlit"),
            category: "data-science",
            description: l(
                "An interactive website that detects batik types from uploaded images. It applies image processing for pattern recognition and supports digital cultural preservation and public education.",
                "Website interaktif yang mendeteksi jenis batik dari gambar yang diunggah. Website ini menerapkan pengolahan citra untuk pengenalan pola serta mendukung pelestarian budaya secara digital dan edukasi publik."
            ),
            image: "/images/projects/know-your-batik.webp",
            dataAiHint: "batik pattern",
            skills: ["Python", "Deep Learning", "Streamlit", "Computer Vision"],
            keyFeatures: [
                l("Image upload and batik pattern detection", "Unggah gambar dan deteksi pola batik"),
                l("Image processing for cultural pattern recognition", "Pengolahan citra untuk pengenalan pola budaya"),
                l("Interactive Streamlit website", "Website Streamlit yang interaktif"),
                l("Digital cultural preservation and public education", "Pelestarian budaya secara digital dan edukasi publik"),
            ],
            techStack: ["Python", "Deep Learning", "Streamlit", "Computer Vision"],
            focus: [
                l("Image Classification", "Klasifikasi Gambar"),
                l("Computer Vision", "Computer Vision"),
                l("Cultural Preservation", "Pelestarian Budaya"),
                l("Public Education", "Edukasi Publik")
            ],
            link: "https://knowyourbatik.streamlit.app/",
            relatedUrl1: "https://github.com/rayths/KNOB",
            year: l("2024", "2024"),
            collaborators: ["Feryadi Yulius"]
        },
        {
            title: l("Gowalla Dataset Exploratory", "Eksplorasi Dataset Gowalla"),
            category: "data-analytics",
            description: l(
                "The Gowalla dataset provides us with the opportunity to explore the \"Social Map and Travel Ecosystem of Gowalla Users\" prior to June 1, 2011. This dataset offers a comprehensive overview of user behavior, location preferences, and social patterns on the Gowalla platform. By analyzing this data, we can map the geographic distribution of check-ins, identify peak user activity times, analyze friendship networks, and study user profiles. Interactive maps will display popular locations, such as restaurants or entertainment venues, across different regions. Heatmaps and histograms will help us identify busy check-in times. Social network analysis will reveal communities of users who frequently connect as friends and visit the same locations, highlighting the influence of social ties on check-in behavior. Finally, user profile visualizations will help identify the most active users and their favorite frequently visited locations.",
                "Dataset Gowalla memberi kesempatan untuk menelusuri \"Peta Sosial dan Ekosistem Perjalanan Pengguna Gowalla\" sebelum 1 Juni 2011. Dataset ini memberikan gambaran menyeluruh tentang perilaku pengguna, preferensi lokasi, dan pola sosial di platform Gowalla. Dengan menganalisis data ini, kita dapat memetakan sebaran geografis check-in, mengidentifikasi waktu puncak aktivitas pengguna, menganalisis jaringan pertemanan, dan mempelajari profil pengguna. Peta interaktif menampilkan lokasi populer, seperti restoran atau tempat hiburan, di berbagai wilayah. Heatmap dan histogram membantu mengidentifikasi waktu check-in yang ramai. Analisis jaringan sosial mengungkap komunitas pengguna yang sering berteman dan mengunjungi lokasi yang sama, sekaligus menunjukkan pengaruh ikatan sosial terhadap perilaku check-in. Terakhir, visualisasi profil pengguna membantu mengidentifikasi pengguna paling aktif beserta lokasi favorit yang sering mereka kunjungi."
            ),
            image: "/images/projects/gowalla-checkins.webp",
            dataAiHint: "gowalla dataset exploratory",
            skills: ["Exploratory Data Analysis", "Geospatial Analysis", "Social Network Analysis", "Data Visualization", "Python"],
            keyFeatures: [
                l("Geographic distribution mapping of check-ins and location preferences across regions", "Pemetaan sebaran geografis check-in dan preferensi lokasi di berbagai wilayah"),
                l("Temporal activity analysis using heatmaps and histograms to identify peak check-in times", "Analisis aktivitas temporal dengan heatmap dan histogram untuk mengidentifikasi waktu puncak check-in"),
                l("Social network analysis (SNA) uncovering friendship networks and community clusters", "Social network analysis (SNA) untuk mengungkap jaringan pertemanan dan klaster komunitas"),
                l("Interactive geospatial maps displaying popular venues, restaurants, and entertainment spots", "Peta geospasial interaktif yang menampilkan tempat populer, restoran, dan lokasi hiburan"),
                l("User profile visualizations identifying the most active users and favorite destinations", "Visualisasi profil pengguna untuk mengidentifikasi pengguna paling aktif dan destinasi favorit"),
            ],
            techStack: ["Python", "Geospatial Analysis", "Social Network Analysis", "Data Visualization", "Pandas", "Folium", "NetworkX"],
            focus: [
                l("Exploratory Data Analysis", "Analisis Data Eksploratif"),
                l("Geospatial Analytics", "Analitik Geospasial"),
                l("Social Network Analysis", "Social Network Analysis"),
                l("User Mobility & Behavior", "Mobilitas & Perilaku Pengguna")
            ],
            year: l("2024", "2024"),
            collaborators: ["Feryadi Yulius"],
            link: "https://drive.google.com/drive/folders/1vhED9LFEvF52u0-hflfeULJkM6nDu5xc"
        },
    ]
}

export const EXPERIENCE_DATA = {
    title: "Experience",
    description: "Engineering and research experience in applied AI, computer vision, and data science.",
    entries: [
        {
            date: "October 2026 – Present",
            title: "AI Engineer",
            company: "Great Giant Foods (GGF)",
            logo: "/images/logo-ggf.png",
            description: "Building an end-to-end computer vision pipeline for Guava Crystal packing — detection, counting, sizing, ripeness, defect, and malformation grading — processing 25,000+ fruits per day, trained on 700+ curated ripeness samples, with processing latency cut from 30 seconds to ~1 second using YOLO and PyTorch."
        },
        {
            date: "September 2025 – October 2026",
            title: "Data Science Thesis Student",
            company: "Badan Riset dan Inovasi Nasional (BRIN RI)",
            logo: "/images/logo-brin.png",
            description: "Conducted bachelor thesis research evaluating Faster R-CNN and YOLO deep learning architectures for coastal water object detection and ecological monitoring, optimizing trade-offs between precision, mAP, and real-time inference latency."
        },
        {
            date: "June 2025 – August 2025",
            title: "Data Science Intern",
            company: "Badan Riset dan Inovasi Nasional (BRIN RI)",
            logo: "/images/logo-brin.png",
            description: "Built a deep learning classifier for phytoplankton species recognition from coastal water samples, trained 13 CNN architectures across 10,000+ augmented images, and deployed web and Android prototypes (PlanktoScan with copyright registration)."
        },
    ]
}

export const OTHER_EXPERIENCE_DATA = {
    title: "Other Experience",
    description: "Teaching, tutoring, and academic support roles.",
    entries: [
        {
            date: "January 2026 – October 2026",
            title: "Programming Teacher",
            company: "Timedoor Academy · Bandar Lampung",
            logo: "/images/timedoorlogo.jpg",
            description: "Taught programming to students aged 5 to 18 across game development, web development, mobile apps, IoT, and artificial intelligence, coaching students from their first line of code to completed projects."
        },
        {
            date: "June 2026 – July 2026",
            title: "Master Teacher",
            company: "Akademia by Ruangguru · Bandar Lampung",
            logo: "/images/ruangguru.jpg",
            description: "Delivered CPNS preparation sessions covering verbal reasoning (Penalaran Umum - TIU), numerical logic, and mathematics at exam speed."
        },
        {
            date: "September 2024 – December 2025",
            title: "Teaching Assistant, Statistics & Programming",
            company: "Sains Data ITERA",
            logo: "/images/logo-sainsdata.png",
            description: "Four semesters assisting in statistics, algorithms, and functional programming labs; delivered Python and R sessions for 60+ students and managed course assessments."
        },
        {
            date: "September 2023 – January 2025",
            title: "Basic Mathematics Tutorial Assistant",
            company: "Sumatera Institute of Technology (ITERA)",
            logo: "/images/logo-itera.png",
            description: "Taught foundational mathematics to 130+ first-year students across two semesters with self-study modules and interactive workshops."
        },
    ]
}

export const EDUCATION_DATA = {
    title: l("Education", "Pendidikan"),
    entries: [
        {
            degree: l("Data Science (CGPA: 3.52/4.00)", "Sains Data (IPK: 3.52/4.00)"),
            institution: l("Sumatera Institute of Technology", "Institut Teknologi Sumatera"),
            date: "2022 – 2026",
            logo: "/images/logo-itera.png",
        },
        {
            degree: l("Natural Science", "IPA"),
            institution: l("SMA N 1 Lubai Ulu", "SMA N 1 Lubai Ulu"),
            date: "2019 - 2022",
            logo: "/images/logo-sman1lubaiulu.png",
        }
    ]
}

export const PUBLICATIONS_DATA = {
    title: l("Research & Intellectual Property", "Riset & Kekayaan Intelektual"),
    description: l(
        "Applied work connected to data science, big data, and computational biology.",
        "Karya terapan di bidang sains data, big data, dan biologi komputasi."
    ),
    entries: [
        {
            title: l(
                "Peramalan Harga Reksa Dana di Indonesia dengan Pendekatan Linear dan Hibrida",
                "Peramalan Harga Reksa Dana di Indonesia dengan Pendekatan Linear dan Hibrida"
            ),
            journal: l("Journal SESSION: Politeknik Negeri Banyuwangi,", "Journal SESSION: Politeknik Negeri Banyuwangi,"),
            year: 2026,
            link: "https://jurnal.poliwangi.ac.id/index.php/session/article/view/434",
            icon: FileText,
            authors: ["Gymnastiar Al Khoarizmy", "Feryadi Yulius", "Elok Fiola"],
            doi: "https://doi.org/10.57203/session.v5i1.2026.28-36",
            abstract: l(
                "Following the COVID-19 pandemic, the Indonesian capital market has shown complex dynamics, driving greater interest in investment instruments such as mutual funds. Price prediction for such assets has historically relied on complex models, but their effectiveness on data with very high autocorrelation remains an open question. This study aims to evaluate the most efficient modeling approach in this context by integrating a set of fundamental and technical factors. Using regularized linear regression (ElasticNet) strengthened with lag features and Principal Component Analysis (PCA), as well as an advanced hybrid model that combines ElasticNet with Long Short-Term Memory (LSTM) to model the residuals, the study evaluates the effectiveness of both approaches. The results show that a single linear model achieves very high prediction accuracy (R2 > 0.96), driven mainly by the strong autocorrelation signal. Furthermore, adding an LSTM model to capture non-linear patterns in the residuals did not yield a statistically significant performance improvement, a finding validated by the Diebold-Mariano test. The study therefore highlights the importance of choosing a model that suits the characteristics of the data: for forecasting highly persistent time series, a simpler and interpretable linear approach proves more efficient and practical.",
                "Pasca pandemi COVID-19, pasar modal Indonesia menunjukkan dinamika yang kompleks, mendorong peningkatan minat investasi pada instrumen seperti reksa dana. Prediksi harga untuk aset semacam ini secara historis sering mengandalkan model-model yang kompleks, namun efektivitasnya pada data dengan karakteristik autokorelasi yang sangat tinggi masih menjadi pertanyaan. Penelitian ini bertujuan untuk mengevaluasi pendekatan pemodelan yang paling efisien dalam konteks tersebut dengan mengintegrasikan serangkaian faktor fundamental dan teknikal. Menggunakan teknik regresi linear regularisasi (ElasticNet) yang diperkuat dengan fitur lag danPrincipal Component Analysis (PCA), serta model hibrida canggih yang mengombinasikan ElasticNet dengan Long Short-Term Memory (LSTM) untuk memodelkan residual, studi ini mengevaluasi efektivitas dari kedua pendekatan. Hasil menunjukkan bahwa model linear tunggal mampu mencapai akurasi prediksi yang sangat tinggi (R2 > 0.96), yang didominasi oleh kuatnya sinyal autokorelasi. Lebih lanjut, penambahan model LSTM untuk menangkap pola non-linear pada residual terbukti tidak memberikan peningkatan kinerja yang signifikan secara statistik, sebuah temuan yang divalidasi oleh Uji Diebold-Mariano. Dengan demikian, studi ini menyoroti pentingnya pemilihan model yang sesuai dengan karakteristik data, di mana untuk peramalan time-series dengan persistensi tinggi, pendekatan linear yang lebih sederhana dan dapat diinterpretasikan terbukti lebih efisien dan praktis. "
            )
        },
        {
            title: l("PlanktoScan – Computer Program (BRIN)", "PlanktoScan – Program Komputer (BRIN)"),
            journal: l("Intellectual Property", "Kekayaan Intelektual"),
            year: 2025,
            link: "https://brin.go.id/news/130492/dukung-pelestarian-ekosistem-laut-brin-kembangkan-planktoscan-untuk-kenali-fitoplankton",
            icon: FileText,
            authors: ["Feryadi Yulius"],
            doi: "",
            abstract: l(
                "A computer program and Android prototype for plankton identification, developed during research activities with BRIN.",
                "Program komputer dan prototipe Android untuk identifikasi plankton, dikembangkan selama kegiatan riset bersama BRIN."
            )
        },
        {
            title: l(
                "Metode Seleksi Variabel dalam Pemodelan Regresi Linear Data Curah Hujan Provinsi Lampung",
                "Metode Seleksi Variabel dalam Pemodelan Regresi Linear Data Curah Hujan Provinsi Lampung"
            ),
            journal: l("UPN Jatim Data Science National Seminar", "Seminar Nasional Sains Data UPN Jatim"),
            year: 2024,
            link: "https://prosiding-senada.upnjatim.ac.id/index.php/senada/article/view/213",
            icon: Presentation,
            authors: ["Elok Fiola", "Feryadi Yulius", "Presilia Presilia", "Dea Mutia Risani", "Mika Alvionita", "Febri Dwi Irawati"],
            doi: "https://doi.org/10.33005/senada.v4i1.213",
            abstract: l(
                "This study aims to select the number of variables in a multiple linear regression model using the best subset, forward stepwise, and backward stepwise methods. The models were evaluated based on the highest Adjusted R2 value and the lowest Bayesian Information Criterion (BIC) value. The analysis shows that the variables selected for the multiple linear regression model are the number of rainy days, average wind speed, average air humidity, average air temperature, and average minimum air temperature. The highest adjusted R2 obtained is 67.1%, with a Bayesian Information Criterion (BIC) value of -5.715773. The best subset, forward stepwise, and backward stepwise methods were consistent in selecting the predictor variables to include.",
                "Penelitian ini dilakukan dengan tujuan untuk untuk mengseleksi jumlah variabel dalam model regresi linear berganda dengan menggunakan metode best subset, forward stepwise, dan backward stepwise. Evaluasi model dilakukan berdasarkan nilai Adjusted R2 tertinggi, nilai Bayesian Information Criterion (BIC) terendah. Hasil analisis menunjukkan bahwa seleksi jumlah variabel pada model regresi linear berganda yaitu jumlah hari hujan, rata-rata kecepatan angin, rata-rata kelembaban udara, rata-rata suhu udara, dan rata-rata suhu udara minimum. Nilai adjusted R2 tertinggi yang diperoleh adalah 67.1%, serta nilai Bayesian Information Criterion (BIC), yaitu senilai -5.715773. Ketiga metode best subset, forward stepwise, dan backward stepwise menunjukkan konsistensi dalam memilih variabel prediktor yang dimasukkan."
            )
        },
        {
            title: l(
                "Implementasi Ekosistem Hadoop untuk Analisis Segmentasi Pelanggan E-commerce di Pulau Sumatera",
                "Implementasi Ekosistem Hadoop untuk Analisis Segmentasi Pelanggan E-commerce di Pulau Sumatera"
            ),
            journal: l("UPN Jatim Data Science National Seminar", "Seminar Nasional Sains Data UPN Jatim"),
            year: 2025,
            link: "https://prosiding-senada.upnjatim.ac.id/index.php/senada/article/view/213",
            icon: Presentation,
            authors: ["Nabila Zakiyah Zahra", "Ardika Satria", "Feryadi Yulius", "Khoirul Mizan Abdullah", "Kharisa Harvanny", "Luluk Muthoharoh", "Vidia Vidia"],
            doi: "https://doi.org/10.33005/senada.v5i1.465",
            abstract: l(
                "This study develops a big data solution based on the Hadoop ecosystem for e-commerce customer segmentation analysis in the Sumatra region. A three-layer medallion architecture (bronze, silver, gold) is implemented using Sqoop for data integration, Spark SQL for transformation, and MLlib for predictive modeling. In the bronze layer, raw data is stored in Parquet format on HDFS, then processed in the silver layer through data cleaning and extraction of RFM (Recency, Frequency, Monetary Value) features. In the gold layer, the K-Means algorithm is optimized using a combination of the Elbow Method and Silhouette Score to determine the optimal number of clusters, producing four distinct customer segments. Visualizations of the segmentation results are built with Apache Superset, providing interactive dashboards for business analysis. The entire workflow is automated with Apache Oozie, supported by Apache Atlas for metadata management and by Apache Ambari and ZooKeeper integration for real-time cluster monitoring. The findings show that the system can handle the challenges of processing large-scale e-commerce data in Sumatra, while providing a solid foundation for developing more effective and measurable data-driven marketing strategies.",
                "Studi ini mengembangkan solusi big data berbasis ekosistem Hadoop untuk analisis segmentasi pelanggan e-commerce di wilayah Sumatera. Pendekatan arsitektur medallion tiga lapis (bronze, silver, gold) diimplementasikan dengan memanfaatkan teknologi Sqoop untuk integrasi data, Spark SQL untuk transformasi, dan MLlib untuk pemodelan prediktif. Pada lapisan bronze, data mentah disimpan dalam format Parquet di HDFS, kemudian diproses di lapisan silver melalui tahap pembersihan data dan ekstraksi fitur RFM (Recency, Frequency, Monetary Value). Pada lapisan gold, algoritma K-Means dioptimalkan menggunakan kombinasi Metode Elbow dan Silhouette Score untuk menentukan jumlah cluster optimal, menghasilkan empat segmen pelanggan yang berbeda. Visualisasi hasil segmentasi dikembangkan menggunakan Apache Superset, menyediakan dashboard interaktif untuk analisis bisnis. Seluruh alur kerja diotomatisasi melalui Apache Oozie, dengan dukungan Apache Atlas untuk manajemen metadata dan integrasi Apache Ambari serta ZooKeeper untuk pemantauan kluster secara real-time. Temuan penelitian membuktikan kemampuan sistem dalam mengatasi tantangan pengolahan data e-commerce skala besar di Sumatera, sekaligus menyediakan landasan yang kuat untuk pengembangan strategi pemasaran berbasis data yang lebih efektif dan terukur."
            )
        },
        {
            title: l("3rd Place – INNOVEST 2026", "Juara 3 – INNOVEST 2026"),
            journal: l("Politeknik Negeri Jember · Clash of Champions", "Politeknik Negeri Jember · Clash of Champions"),
            year: 2026,
            link: "",
            icon: Award,
            authors: ["Feryadi Yulius"],
            doi: "",
            abstract: l(
                "Third-place award at INNOVEST 2026, held at Politeknik Negeri Jember, with the theme “Clash of Champions”.",
                "Juara 3 pada INNOVEST 2026 yang diselenggarakan di Politeknik Negeri Jember dengan tema “Clash of Champions”."
            )
        },
    ]
}

export const CERTIFICATIONS_DATA = {
    title: l("Professional Certifications", "Sertifikasi Profesional"),
    description: l("Verified credentials from DataCamp and Coursera.", "Kredensial terverifikasi dari DataCamp dan Coursera."),
    entries: [
        {
            name: "AI Engineer for Data Scientists Associate",
            issuer: "DataCamp",
            url: "https://www.datacamp.com/certificate/AEDS0018618770217",
            credentialId: "AEDS0018618770217",
            issueDate: l("October 2026", "Oktober 2026"),
            expirationDate: l("October 2028", "Oktober 2028"),
        },
        {
            name: "DeepLearning.AI TensorFlow Developer Specialization",
            issuer: "Coursera",
            url: "https://www.coursera.org/account/accomplishments/verify/PCA9F573KLLT",
            credentialId: "PCA9F573KLLT",
            issueDate: l("November 2023", "November 2023"),
            expirationDate: l("No Expiration", "Tanpa Kedaluwarsa"),
        },
        {
            name: "Convolutional Neural Networks in TensorFlow",
            issuer: "Coursera",
            url: "https://www.coursera.org/account/accomplishments/verify/LUPEMUBKQFGN",
            credentialId: "LUPEMUBKQFGN",
            issueDate: l("November 2023", "November 2023"),
            expirationDate: l("No Expiration", "Tanpa Kedaluwarsa"),
        },
        {
            name: "Natural Language Processing in TensorFlow",
            issuer: "Coursera",
            url: "https://www.coursera.org/account/accomplishments/verify/NGD73KVHVSYT",
            credentialId: "NGD73KVHVSYT",
            issueDate: l("November 2023", "November 2023"),
            expirationDate: l("No Expiration", "Tanpa Kedaluwarsa"),
        },
        {
            name: "Sequences, Time Series and Prediction",
            issuer: "Coursera",
            url: "https://www.coursera.org/account/accomplishments/verify/6P25BSUG5M63",
            credentialId: "6P25BSUG5M63",
            issueDate: l("November 2023", "November 2023"),
            expirationDate: l("No Expiration", "Tanpa Kedaluwarsa"),
        },
        {
            name: "Data Scientist Associate",
            issuer: "DataCamp",
            url: "https://www.datacamp.com/certificate/DSA0014978540656",
            credentialId: "DSA0014978540656",
            issueDate: l("October 2024", "Oktober 2024"),
            expirationDate: l("October 2026", "Oktober 2026"),
        },
        {
            name: "Python Data Associate",
            issuer: "DataCamp",
            url: "https://www.datacamp.com/certificate/PDA0015038237495",
            credentialId: "PDA0015038237495",
            issueDate: l("September 2024", "September 2024"),
            expirationDate: l("September 2026", "September 2026"),
        },
    ],
};

export const CONTACT_DATA = {
    title: l("Contact Me", "Hubungi Saya"),
    description: l(
        "Let's connect and collaborate on exciting data science projects!",
        "Mari terhubung dan berkolaborasi dalam proyek data science yang menarik!"
    ),
    contacts: [
        {
            name: "WhatsApp",
            value: "+62 851-7448-4303",
            href: "https://wa.me/6285174484303",
            icon: Phone,
            description: l("Send me a message on WhatsApp", "Kirim pesan ke saya lewat WhatsApp")
        },
        {
            name: "LinkedIn",
            value: "Feryadi Yulius",
            href: "https://www.linkedin.com/in/feryadi-yulius/",
            icon: Linkedin,
            description: l("Connect with me on LinkedIn", "Terhubung dengan saya di LinkedIn")
        },
        {
            name: "GitHub",
            value: "@strng-fer",
            href: "https://github.com/strng-fer",
            icon: Github,
            description: l("Check out my repositories", "Lihat repositori saya")
        },
        {
            name: "Email",
            value: "feryadiyulius24@gmail.com",
            href: "mailto:feryadiyulius24@gmail.com",
            icon: Mail,
            description: l("Drop me an email", "Kirim email ke saya")
        },
        {
            name: l("University Email", "Email Kampus"),
            value: "feryadi.122450087@student.itera.ac.id",
            href: "mailto:feryadi.122450087@student.itera.ac.id",
            icon: Mail,
            description: l("Contact me through my university email", "Hubungi saya melalui email kampus")
        },
        {
            name: l("Location", "Lokasi"),
            value: "Bandar Lampung, Lampung",
            href: "#",
            icon: MapPin,
            description: l("Based in Lampung, Indonesia", "Berdomisili di Lampung, Indonesia")
        }
    ]
}
