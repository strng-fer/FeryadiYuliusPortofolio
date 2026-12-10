import { Github, Linkedin, Phone, Mail, MapPin, Award, FileText, Presentation } from 'lucide-react';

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
    title: "Profile",
    name: "Feryadi Yulius",
    subtitle: "Data Scientist & AI Engineer",
    story: "Graduated Data Science student from Sumatera Institute of Technology (ITERA), focused on machine learning, deep learning, computer vision, natural language processing, business intelligence, and operations research. I build practical data products and explain technical ideas clearly.",
    avatar: "/images/feryadi-yulius-avatar.webp",
    stats: [
        { label: "Machine learning and deep learning" },
        { label: "Computer vision and NLP" },
        { label: "Business intelligence and data visualization" },
        { label: "Operations research and process optimization" },
    ]
};

export interface SkillItem {
    name: string;
    logo: string;
    secondaryLogo?: string;
    logos?: string[];
    category: string;
    group?: 'agentic' | 'deeplearning' | 'engineering' | 'analytics';
    description: string;
}

export const SKILLS_DATA: {
    title: string;
    description: string;
    skills: SkillItem[];
} = {
    title: "Tools & Agentic Ecosystem",
    description: "A specialized toolkit spanning Agentic AI IDEs, CLI autonomous agents, deep learning frameworks, and modern data platforms.",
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
            category: 'Agentic IDE & CLI',
            group: 'agentic',
            description: "Unified autonomous developer stack: Google Antigravity IDE orchestrator paired with Claude Code, OpenCode, and Pi CLI agents, routed through 9Router."
        },
        {
            name: 'Python',
            logo: '/logos/python.svg',
            category: 'Core Language',
            group: 'engineering',
            description: "Core programming language for end-to-end data analysis, machine learning modeling, computer vision, and backend development."
        },
        {
            name: 'PyTorch',
            logo: '/logos/pytorch.svg',
            category: 'Deep Learning',
            group: 'deeplearning',
            description: "Leading open-source deep learning framework for constructing and training neural networks, CNNs, and computer vision pipelines."
        },
        {
            name: 'Ultralytics YOLO',
            logo: '/logos/yolo.svg',
            category: 'Computer Vision',
            group: 'deeplearning',
            description: "State-of-the-art real-time object detection and segmentation framework powering precision agriculture and infrastructure monitoring."
        },
        {
            name: 'OpenCV',
            logo: '/logos/opencv.svg',
            category: 'Computer Vision',
            group: 'deeplearning',
            description: "Comprehensive computer vision library for image manipulation, video capture, bounding boxes, and visual preprocessing."
        },
        {
            name: 'Hugging Face',
            logo: '/logos/huggingface.svg',
            category: 'AI & NLP Hub',
            group: 'deeplearning',
            description: "The AI community platform for state-of-the-art Transformer models, embeddings, datasets, and natural language pipelines."
        },
        {
            name: 'Streamlit',
            logo: '/logos/streamlit.svg',
            category: 'App Framework',
            group: 'analytics',
            description: "Fast Python web app framework to build and deploy interactive user interfaces for machine learning and data products."
        },
        {
            name: 'Power BI',
            logo: '/logos/powerbi.svg',
            category: 'Business Intelligence',
            group: 'analytics',
            description: "Enterprise business intelligence platform for creating interactive executive dashboards, automated reporting, and KPI tracking."
        },
        {
            name: 'Docker',
            logo: '/logos/docker.svg',
            category: 'Containerization',
            group: 'engineering',
            description: "Containerization platform ensuring isolated, reproducible environments and smooth deployment of AI/ML services."
        },
        {
            name: 'Git & GitHub',
            logo: '/logos/git.svg',
            secondaryLogo: '/logos/github.svg',
            category: 'Version Control',
            group: 'engineering',
            description: "Distributed version control system and cloud platform for managing codebases, collaboration, and open-source projects."
        },
        {
            name: 'Google Colab',
            logo: '/logos/colab.svg',
            category: 'Cloud Notebook',
            group: 'engineering',
            description: "Hosted Jupyter notebook service with free GPU/TPU acceleration for rapid prototyping and compute-intensive model training."
        },
        {
            name: 'VS Code',
            logo: '/logos/vscode.svg',
            category: 'Code Editor',
            group: 'engineering',
            description: "Primary development environment configured with Python extensions, debugging utilities, and integrated Git workflows."
        },
        {
            name: 'Jupyter',
            logo: '/logos/jupyter.svg',
            category: 'Data Science Notebook',
            group: 'engineering',
            description: "Interactive computational notebooks for exploratory data analysis, statistical visualization, and reproducible research."
        },
        {
            name: 'R',
            logo: '/logos/r.svg',
            category: 'Statistical Computing',
            group: 'analytics',
            description: "Statistical programming environment for rigorous hypothesis testing, econometric modeling, and publication graphics."
        },
        {
            name: 'Kaggle',
            logo: '/logos/kaggle.svg',
            category: 'Data Platform',
            group: 'analytics',
            description: "Platform for predictive modeling competitions, benchmark dataset exploration, and community data science notebooks."
        },
        {
            name: 'Notion',
            logo: '/logos/notion.svg',
            category: 'Productivity & Wiki',
            group: 'analytics',
            description: "Connected workspace for structuring research notes, thesis literature reviews, sprint planning, and knowledge management."
        },
    ]
};

export type ProjectCategory = 'data-science' | 'data-analytics';

export interface ProjectCategoryInfo {
    id: 'all' | ProjectCategory;
    label: string;
    badge: string;
    tagline: string;
    description: string;
}

export const PROJECT_CATEGORIES: ProjectCategoryInfo[] = [
    {
        id: 'all',
        label: 'All Projects',
        badge: 'All Domains',
        tagline: 'Complete Portfolio',
        description: 'Explore all selected work spanning computer vision, machine learning, NLP, and business intelligence.'
    },
    {
        id: 'data-science',
        label: 'Data Science & AI',
        badge: 'AI / ML / DL / CV / NLP',
        tagline: 'AI / ML / DL · Computer Vision · NLP',
        description: 'Deep neural networks, real-time object detection (YOLO), OCR pipelines, embeddings & multimodal LLM systems.'
    },
    {
        id: 'data-analytics',
        label: 'Data Analytics & BI',
        badge: 'SQL · Power BI · Tableau · Stats',
        tagline: 'SQL · Power BI · Operations Research · Analytics',
        description: 'SQL KPI systems, executive dashboards, quantitative queuing models, statistical inference, and data storytelling.'
    }
];

export interface ProjectItem {
    title: string;
    description: string;
    image: string;
    category: ProjectCategory;
    dataAiHint?: string;
    skills: string[];
    keyFeatures: string[];
    techStack: string[];
    focus: string[];
    year: string;
    collaborators: string[];
    link?: string;
    relatedUrl1?: string;
    videoDemo?: string;
    collaboration?: string;
    collaborationLogo?: string;
}

export const PROJECTS_DATA: {
    title: string;
    description: string;
    projects: ProjectItem[];
} = {
    title: "Selected Work",
    description: "Research and applied projects across computer vision, deep learning, NLP, business intelligence, and operations research.",
    projects: [
        {
            title: "Supply Chain Intelligence Copilot",
            category: "data-analytics",
            description: "Supply chain operations dashboard and SQL-backed copilot built for a fictional Indonesian FMCG distributor (Nusantara Distribusi Pangan, 100% synthetic demo data across 7 warehouses, 20 SKUs, 10 suppliers, and 300 shipments). Seven PostgreSQL analytics views define OTIF, fill rate, delay rate, supplier OTD and in-full, 7-day stockout risk, and inventory value once, so the dashboards, weekly PDF/Markdown/CSV reports, and LangGraph copilot report identical numbers. Copilot responses separate code-computed facts, cited SOP sections, labeled hypotheses, and data limitations, while every recommendation stays inside a four-role human approval workflow with an audit trail.",
            image: "/images/projects/supply-chain-copilot.webp",
            dataAiHint: "supply chain analytics dashboard and sql copilot",
            skills: ["PostgreSQL", "SQL Analytics", "Python", "FastAPI", "LangGraph", "Next.js", "pgvector", "RAG", "Text-to-SQL", "TypeScript", "Docker", "pytest", "Playwright"],
            keyFeatures: [
                "Single source of KPI truth: 7 PostgreSQL analytics views compute OTIF, fill rate, delay rate, supplier OTD and in-full, stock cover, 7-day projected stock, and inventory value for every dashboard screen, report, and copilot query",
                "Exception-first operations console: 8 app workspaces (Overview, Inventory, Logistics, Procurement, AI Copilot, Reports, Approvals, and Admin/Audit) with persistent URL filters, KPI drilldowns, and Recharts trend visualizations",
                "Guarded Text-to-SQL and hybrid RAG: sqlglot AST validation on a read-only PostgreSQL role limited to 7 views, paired with pgvector HNSW (bge-m3 1024-d) and PostgreSQL full-text search via reciprocal-rank fusion over 5 operational SOPs",
                "Bounded LangGraph copilot with citation checks: deterministic keyword routing, hard caps of 10 steps and 6 tool calls, prompt-injection defense on retrieved SOP text, invalid-citation removal, causal-claim rewriting, and abstention when evidence is missing",
                "Multi-provider LLM runtime and chat archive: local CPU Ollama (qwen2.5:3b) with data-only fallback when offline, account session history with executive summaries, and Manager/Admin settings for OpenAI, Anthropic, DeepSeek, or OpenAI-compatible APIs",
                "Weekly reports and four-role human approvals: one-click weekly reports exported to PDF (ReportLab), Markdown, or CSV, plus Viewer, Analyst, Manager, and Admin RBAC moving recommendation drafts through audited approval states with no external write-backs",
                "Verified with automated tests on tuned synthetic data: backend pytest suite (463 passing baseline tests plus PDF, LLM settings, and session coverage), Vitest unit tests, and Playwright E2E specs over a reproducible synthetic dataset (~86.6% OTIF, ~96.7% fill rate, 13 of 140 SKU-locations at 7-day stockout risk)"
            ],
            techStack: ["Next.js 16 & React 19", "TypeScript", "Tailwind CSS 4", "Recharts 3", "Python 3.12 & FastAPI", "PostgreSQL 16 & pgvector", "SQLAlchemy 2 & sqlglot", "LangGraph", "Ollama (qwen2.5:3b & bge-m3)", "ReportLab PDF", "Docker Compose", "pytest, Vitest & Playwright"],
            focus: ["Supply Chain Analytics", "Business Intelligence & KPI Views", "Guarded Text-to-SQL", "Hybrid RAG & SOP Citations", "Human-in-the-Loop AI", "Full-Stack Data Products"],
            year: "2026",
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/supply-chain-intelligence-copilot"
        },
        {
            title: "MPL ID Season 18: Scraper, Dataset & Power BI Dashboard",
            category: "data-analytics",
            description: "Pipeline data end-to-end untuk MPL Indonesia (Mobile Legends: Bang Bang Professional League). Situs id-mpl.com tidak menyediakan API, export, maupun arsip musim, sehingga halaman publiknya di-scrape dan diubah menjadi 21 tabel CSV yang rapi dan teruji (80 match, 215 game, 2.150 baris box score, 91 pemain, 133 hero). Data dipublikasikan di Kaggle (CC BY 4.0) lalu divisualisasikan dalam dashboard Power BI interaktif lima halaman dan laporan analisis 19 slide.",
            image: "/images/projects/mpl-season-18.webp",
            dataAiHint: "mpl esports power bi dashboard",
            skills: ["Python", "Web Scraping", "Data Engineering", "Power BI", "DAX", "Power Query", "Data Modeling", "pytest", "Data Storytelling"],
            keyFeatures: [
                "Scraper Python (paket mplid): sekitar 90 request dengan jeda 0,4 detik, cache HTML 6 jam, snapshot per tanggal, dan backoff saat 403/429/503",
                "Parsing HTML server-side dan fragment match-detail, termasuk format angka Indonesia dan label menang/kalah dari kelas victory/defeat",
                "Resolusi entitas: penyelarasan ejaan nama pemain per tim (exact match lalu fuzzy match dengan kemiripan ≥ 0,85) dan de-duplikasi match yang muncul 3 kali di HTML jadwal",
                "Validasi data: cek silang total pick (2.150) di empat tabel, laporan kualitas data, dan 85 unit test offline dengan fixture HTML, dijalankan lewat GitHub Actions CI",
                "Dataset 21 tabel CSV dengan kunci join seragam, data dictionary lengkap, dan update bersifat upsert; dipublikasikan di Kaggle",
                "Dashboard Power BI lima halaman (Overview, Teams, Heroes, Players, Matches) dengan model 16 tabel, 18 relasi, dan 47 measure DAX",
                "Insight utama: BTR juara dari peringkat 4 Regular Season, presence Freya 98%, Paquito dipick 102 kali tetapi win rate hanya 44%, rata-rata game 16,6 menit dengan 22,5 kill"
            ],
            techStack: ["Python >= 3.10", "Requests, BeautifulSoup & lxml", "Pandas", "pytest", "GitHub Actions", "Power BI (PBIP/PBIR)", "DAX", "Power Query", "Kaggle"],
            focus: ["Data Engineering", "Web Scraping", "Business Intelligence", "Sports & Esports Analytics", "Data Quality", "Data Visualization"],
            year: "2026",
            collaborators: ["Feryadi Yulius"],
            link: "https://app.powerbi.com/view?r=eyJrIjoiZDQ2Yzk1YjAtMzFmMi00ZWJhLTlkMzEtMGQ5MTc2NDg2OWQyIiwidCI6IjgyMTE5NTA1LTdmNTYtNGUxZC04NTlhLWJiZWFjODNhNzhhMCIsImMiOjEwfQ%3D%3D",
            relatedUrl1: "https://github.com/strng-fer/MPLAnalisis"
        },
        {
            title: "Nutrition Facts AI — Extraction & Reconstruction",
            category: "data-science",
            description: "Aplikasi AI cerdas untuk mengekstrak Informasi Nilai Gizi (Nutrition Facts) dari gambar kemasan produk makanan atau minuman. Sistem ini secara otomatis memproses gambar mentah menjadi data JSON terstruktur yang siap digunakan, berjalan secara lokal menggunakan FastAPI yang melayani antarmuka web interaktif (Web UI) sekaligus REST API.",
            image: "/images/projects/nutrition-facts.webp",
            dataAiHint: "nutrition facts analyzer",
            skills: ["Python", "FastAPI", "YOLOv8", "Roboflow", "PaddleOCR", "EasyOCR", "Google Gemini Flash", "OpenCV", "Pillow"],
            keyFeatures: [
                "Deteksi Area: Menggunakan model YOLOv8 (via Roboflow) untuk mengidentifikasi dan menandai bounding box tabel nutrisi pada kemasan",
                "Crop & Normalisasi Citra: Menggunakan OpenCV dan Pillow untuk memotong area tabel secara otomatis dan melakukan preprocessing (grayscale, upscale, threshold) agar mudah dibaca",
                "Pembacaan Teks (OCR): Menggunakan PaddleOCR sebagai mesin utama dan EasyOCR sebagai fallback untuk mengekstrak karakter teks dari gambar",
                "Rekonstruksi Data (LLM): Menggunakan Google Gemini Flash untuk memperbaiki typo hasil OCR dan menyusunnya ulang ke dalam format JSON yang terstandarisasi",
                "Web UI Interaktif & REST API: Berjalan secara lokal menggunakan FastAPI yang menyediakan antarmuka web ramah pengguna sekaligus REST API untuk integrasi sistem",
                "Kode Sumber & Instalasi: Dokumentasi lengkap dan repositori terbuka untuk memudahkan pengujian dan deployment mandiri"
            ],
            techStack: ["Python", "FastAPI", "YOLOv8", "Roboflow", "PaddleOCR", "EasyOCR", "Google Gemini Flash", "OpenCV", "Pillow"],
            focus: ["Computer Vision", "Object Detection", "Optical Character Recognition (OCR)", "LLM Data Reconstruction", "Multimodal AI", "Information Extraction"],
            year: "Current project",
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/nutrition-facts-analyzer",
            videoDemo: "https://youtu.be/s_bRi3-MFhY"
        },
        {
            title: "Evaluation Faster R-CNN & YOLO for Belitung Coastal Waters",
            category: "data-science",
            description: "Bachelor thesis conducted in research collaboration with Badan Riset dan Inovasi Nasional (BRIN), evaluating Faster R-CNN and YOLO for object detection on coastal water imagery. The work compares accuracy and inference speed through preprocessing, augmentation, fine-tuning, and evaluation using mAP, precision, recall, and F1-score.",
            image: "/images/projects/frcnn-vs-yolo.webp",
            dataAiHint: "coastal object detection",
            skills: ["Python", "Faster R-CNN", "YOLO", "PyTorch", "Model Evaluation"],
            keyFeatures: [
                "Research collaboration with Badan Riset dan Inovasi Nasional (BRIN)",
                "Comparative evaluation of Faster R-CNN and YOLO for coastal water imagery",
                "Preprocessing, augmentation, and model fine-tuning",
                "Accuracy and inference-speed comparison",
                "Evaluation with mAP, precision, recall, and F1-score",
            ],
            techStack: ["Python", "PyTorch", "Faster R-CNN", "YOLO", "Data Augmentation"],
            focus: ["Object Detection", "Deep Learning", "Model Evaluation", "Coastal Monitoring", "BRIN Research Collaboration"],
            year: "Bachelor thesis",
            collaborators: ["Feryadi Yulius", "Ahmad Luky Ramdani, S.Kom, M.Kom", "Prof. Dr. Esa Prakasa, S.T, M.T"],
            collaboration: "Badan Riset dan Inovasi Nasional (BRIN)",
            collaborationLogo: "/images/logo-brin.png",
            link: "https://repository.itera.ac.id/depan/submission/SB2610070013"
        },
        {
            title: "AI Portfolio Architect: Autonomous Blueprint & System Generator",
            category: "data-science",
            description: "Sistem orkestrasi AI Agent otonom berbasis CLI (Claude Code, OpenCode, Codex) yang menganalisis iklan lowongan kerja nyata, memetakan kesenjangan kompetensi (skill gaps), mengekstraksi referensi mutakhir dari GitHub dan ArXiv, lalu merancang Blueprint Proyek Portofolio berstandar produksi. Dilengkapi diagram arsitektur Mermaid otomatis, evaluasi kualitas bertingkat dengan persona Staff Engineer (Anti-CRUD rule & Google XYZ formula), serta kompilasi dokumen konseptual PDF.",
            image: "/images/projects/ai-portfolio-architect.webp",
            dataAiHint: "ai portfolio architect autonomous agent blueprint generator",
            skills: ["AI Agents", "Python", "JobSpy", "Prompt Engineering", "Mermaid.js", "Puppeteer", "ArXiv API", "GitHub API", "Information Extraction", "LLM Workflows"],
            keyFeatures: [
                "Autonomous Job Scraping & Scoring: Pengikisan lowongan otomatis via JobSpy (Indeed, LinkedIn, Glassdoor) dan perangkingan kecocokan menggunakan Portfolio Leverage Score (Skill-Bridge 40%, Problem Clarity 30%, Reusability 30%)",
                "Posting Guard (Prompt Injection Defense): Lapisan keamanan otomatis (posting_guard.py) yang membersihkan iklan lowongan kerja dari upaya prompt injection sebelum diproses oleh model LLM",
                "Dual-Miner Knowledge Acquisition: Ekstraksi otomatis repositori GitHub relevan (mine_github.py) dan publikasi ilmiah ArXiv (mine_arxiv.py) dengan digest summarizer hemat token",
                "Drafter-Reviewer Loop Architecture: Mekanisme evaluasi otomatis di mana draf rancangan dikritisi oleh persona Staff Engineer untuk memastikan kepatuhan Anti-CRUD Rule dan kelayakan arsitektur enterprise",
                "Automated Mermaid Diagrams & PDF Compilation: Menghasilkan diagram alur data dan arsitektur Mermaid (.mmd) yang otomatis dirender ke PNG dan dikompilasi menjadi dokumen PDF elegan (md-to-pdf)",
                "Executable Agent Prompt Pack: Menggenerasi bundle instruksi terstruktur (05_agent_prompts.md) berisi prompt konteks P0 dan milestone yang siap dieksekusi oleh AI coding agents (Cursor, Claude Code, Codex)",
                "Token-Lean Discipline: Sistem peringkasan berlapis dan anggaran kata ketat pada setiap modul Markdown untuk efisiensi biaya komputasi dan batas konteks model"
            ],
            techStack: ["Python >= 3.10", "Claude Code / OpenCode CLI", "python-jobspy", "Node.js & Puppeteer", "@mermaid-js/mermaid-cli", "md-to-pdf", "Jina Reader API", "ArXiv API", "GitHub REST API"],
            focus: ["Autonomous AI Agents", "LLM Architecture & Guardrails", "Job Market Intelligence", "Anti-CRUD Engineering", "System Blueprint Design", "Automated Diagramming & Publishing"],
            year: "Current project",
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/ai-portfolio-architect",
            relatedUrl1: "https://github.com/strng-fer/ai-portfolio-architect/blob/main/README.id.md"
        },
        {
            title: "NeuralLens: Platform Edukasi & Simulasi Interaktif Machine Learning & CNN",
            category: "data-science",
            description: "Platform edukasi dan simulasi interaktif berbasis web untuk memvisualisasikan konsep Machine Learning hingga Deep Learning secara 100% client-side di dalam peramban web. Menjembatani jurang antara teori matematika kalkulus/aljabar linier yang abstrak dan pustaka tingkat tinggi (PyTorch/TensorFlow) melalui manipulasi parameter real-time dengan kecepatan 60 FPS tanpa memerlukan instalasi Python maupun server backend.",
            image: "/images/projects/neurallens.webp",
            dataAiHint: "neurallens machine learning cnn simulation",
            skills: ["Next.js", "React 19", "TypeScript", "Tailwind CSS v4", "Zustand", "KaTeX", "Framer Motion", "Machine Learning", "Deep Learning", "CNN"],
            keyFeatures: [
                "Sistem Penjelasan Dual-Mode: Mode Intuisi (analogi awam situasi nyata) dan Mode Matematika (formulasi KaTeX formal dengan variabel tertaut visual ke diagram simulasi)",
                "Modul 01 — Optimasi & Gradient Descent: Visualisasi kurva lembah rugi kuadratik 2D L(w) = (w - 3)² + 1, eksplorasi learning rate (0.05 – 1.05) untuk konvergensi vs overshooting, serta kontrol Play/Pause, Step, dan Reset",
                "Modul 02 — Neuron Tunggal (Perceptron): Klasifikasi cuaca biner (Cerah vs Hujan), simulasi penjumlahan terbobot & bias, fungsi aktivasi dinamis (Step, Sigmoid, ReLU), dan plot garis decision boundary real-time",
                "Modul 03 — Jaringan Saraf Tiruan (MLP): Topologi SVG berlapis, visualisasi aliran sinyal forward pass, transmisi propagasi balik (backpropagation), dan pemantauan penurunan nilai galat Mean Squared Error (MSE)",
                "Modul 04 — Penglihatan Komputer & CNN: Kanvas interaktif 8x8 untuk menggambar digit 1–5, operasi kernel konvolusi 3x3 dengan sliding window, matriks Feature Map 6x6, Max Pooling 3x3, dan distribusi probabilitas digit",
                "Arsitektur 100% Client-Side: Seluruh logika aljabar linier, gradien, fungsi aktivasi, dan konvolusi berjalan murni di peramban tanpa latensi server, diekspor statis via GitHub Actions",
                "Performa Tinggi 60 FPS: Pengelolaan state reaktif atomik menggunakan Zustand untuk menjamin manipulasi slider parameter mulus tanpa re-render pohon komponen berlebih",
                "Algoritma Analytical Line Clipping: Penanganan garis pemisah keputusan perceptron pada ruang koordinat [0, 1] × [0, 1] secara analitis dengan penanganan nilai ambang batas (epsilon threshold)"
            ],
            techStack: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "Zustand", "KaTeX", "Framer Motion", "Lucide React", "GitHub Pages"],
            focus: ["Machine Learning", "Deep Learning", "Convolutional Neural Networks (CNN)", "Interactive Simulation", "Client-Side Computing", "AI Education"],
            year: "Current project",
            collaborators: ["Feryadi Yulius"],
            link: "https://strng-fer.github.io/neurallens/",
            relatedUrl1: "https://github.com/strng-fer/neurallens"
        },
        {
            title: "Pineapple Detection & Monitoring System",
            category: "data-science",
            description: "A computer vision project for detecting and monitoring pineapple plants and fruits from images and videos. The system explores object detection, confidence visualization, and a pipeline for future tracking and counting in precision agriculture.",
            image: "/images/projects/pineapple-detection.webp",
            dataAiHint: "pineapple detection",
            skills: ["Python", "PyTorch", "YOLO", "OpenCV", "Computer Vision"],
            keyFeatures: [
                "Pineapple object detection using deep learning",
                "Image and video inference",
                "Bounding box visualization and confidence scores",
                "Pipeline preparation for object tracking and counting",
                "Computer vision exploration for precision agriculture",
            ],
            techStack: ["Python", "PyTorch", "YOLO", "OpenCV", "Computer Vision"],
            focus: ["Object Detection", "Deep Learning", "Computer Vision", "Precision Agriculture"],
            year: "Current project",
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/pineappleDetection"
        },
        {
            title: "Pothole Detection — Road Infrastructure Monitoring",
            category: "data-science",
            description: "A YOLOv8 computer vision model for real-time pothole detection and spatial localization to support road maintenance planning. The project achieved Precision 0.831 and mAP@50 0.774.",
            image: "/images/projects/pothole-detection.webp",
            dataAiHint: "pothole detection",
            skills: ["Python", "YOLOv8", "OpenCV", "Infrastructure Monitoring"],
            keyFeatures: [
                "Real-time pothole detection with YOLOv8",
                "Spatial localization for road infrastructure monitoring",
                "Precision of 0.831 and mAP@50 of 0.774",
                "Computer vision support for road maintenance planning",
            ],
            techStack: ["Python", "YOLOv8", "OpenCV", "Computer Vision"],
            focus: ["Object Detection", "Deep Learning", "Infrastructure Monitoring", "Model Evaluation"],
            year: "Current project",
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/MlopsAgakPusing"
        },
        {
            title: "Phytoplankton Classification from Belitung Coastal Waters",
            category: "data-science",
            description: "Processed 236 images across 26 phytoplankton classes, expanded the dataset to over 10,000 images using nine augmentation techniques, and evaluated 13 CNN architecture variants. The work was deployed as a website and Android app, PlanktoScan, with BRIN copyright registration.",
            image: "/images/projects/phytoplankton-classification.webp",
            dataAiHint: "phytoplankton classification",
            skills: ["Python", "CNN", "Android", "Web Development", "Deep Learning"],
            keyFeatures: [
                "Classification of 26 phytoplankton classes",
                "Dataset expansion from 236 images to more than 10,000 images",
                "Evaluation of 13 CNN architecture variants",
                "Web and Android deployment through PlanktoScan",
                "Copyright registration with BRIN",
            ],
            techStack: ["Python", "CNN", "Deep Learning", "Android", "Web Development"],
            focus: ["Image Classification", "Deep Learning", "Computer Vision", "Marine Research"],
            link: "https://github.com/strng-fer/PlanktonIdentificationApps",
            year: "2025",
            collaborators: ["Feryadi Yulius", "Raid Muhammad Naufal", "Ahmad Luky Ramdani, S.Kom, M.Kom", "Prof. Dr. Esa Prakasa, S.T, M.T"],
            collaboration: "Badan Riset dan Inovasi Nasional (BRIN)",
            collaborationLogo: "/images/logo-brin.png",
            videoDemo: "https://www.brin.go.id/en/news/130492/supporting-marine-ecosystem-conservation-brin-develops-planktoscan-to-identify-phytoplankton"
        },
        {
            title: "Queue System Analysis for Car Refueling Lanes",
            category: "data-analytics",
            description: "A quantitative study of vehicle queues at gas stations near Institut Teknologi Sumatera using M/M/1 and M/M/s queuing theory. The analysis identified peak congestion at ρ = 1.14 and recommended adding one server during rush hours.",
            image: "/images/projects/queue-analysis.webp",
            dataAiHint: "queue analysis",
            skills: ["Quantitative Analysis", "Queuing Theory", "Statistical Analysis", "Process Optimization"],
            keyFeatures: [
                "Analysis of vehicle queues at gas stations near ITERA",
                "M/M/1 and M/M/s queuing model comparison",
                "Identification of peak congestion at ρ = 1.14",
                "Recommendation to add one server during rush hours",
            ],
            techStack: ["Statistical Analysis", "Queuing Theory", "Quantitative Analysis", "Process Optimization"],
            focus: ["Operations Research", "Queueing Theory", "Process Analysis", "Optimization"],
            year: "Current project",
            collaborators: ["Feryadi Yulius", "Elok Fiola"]
        },
        {
            title: "Outfit Recommendation Chatbot using NVIDIA",
            category: "data-science",
            description: "A personalized outfit recommendation system using Retrieval-Augmented Generation with NVIDIA Llama-3.1 Nemotron Nano 8B. It uses FAISS similarity search and prompt engineering to create context-aware stylist responses.",
            image: "/images/projects/outfit-chatbot.webp",
            dataAiHint: "outfit recommendation chatbot",
            skills: ["Python", "Llama-3.1", "RAG", "FAISS", "NVIDIA API", "NLP"],
            keyFeatures: [
                "Context-aware outfit recommendations",
                "Retrieval-Augmented Generation workflow",
                "FAISS similarity search for relevant fashion context",
                "Prompt engineering for stylist-style responses",
            ],
            techStack: ["Python", "Llama-3.1 Nemotron", "RAG", "FAISS", "NVIDIA API"],
            focus: ["Generative AI", "Natural Language Processing", "Recommendation Systems", "Semantic Search"],
            year: "Current project",
            collaborators: ["Feryadi Yulius"],
            link: "https://github.com/strng-fer/Outfit-Receomendations"
        },
        {
            title: "Unsupervised LinkedIn Company Profile Embedding",
            category: "data-science",
            description: "An LSTM autoencoder that generates text embeddings from company profiles for similarity search. The work evaluates semantic similarity through embedding analysis and PCA/t-SNE visualization.",
            image: "/images/projects/company-embeddings.webp",
            dataAiHint: "company profile embeddings",
            skills: ["Python", "LSTM", "Autoencoder", "NLP", "Similarity Search"],
            keyFeatures: [
                "Unsupervised learning for company profile representation",
                "LSTM autoencoder-based text embeddings",
                "Similarity search across company profiles",
                "PCA and t-SNE embedding visualization",
            ],
            techStack: ["Python", "LSTM", "Autoencoder", "NLP", "PCA", "t-SNE"],
            focus: ["Unsupervised Learning", "NLP", "Text Embeddings", "Similarity Search"],
            year: "Current project",
            collaborators: ["Feryadi Yulius", "Mizran Yusuf Rabanni", "Diana"],
            link: "https://github.com/strng-fer/TubesDeployStreamlit",
            videoDemo: "https://youtu.be/vkkKK3qM0o0"
        },
        {
            title: "Infographic: Exploring Rice Production in Indonesia",
            category: "data-analytics",
            description: "An infographic titled “From Fields to Distribution” that uses harvest area, average grain prices, and total production data to highlight geographical inequalities in Indonesian food security. Submitted to the 2025 Gammafest IPB Statistical Visualization Competition.",
            image: "/images/projects/rice-production.webp",
            dataAiHint: "rice production infographic",
            skills: ["Data Visualization", "Graphic Design", "Statistical Analysis", "Storytelling"],
            keyFeatures: [
                "Visualization of harvest area, grain prices, and production",
                "Geographical comparison of Indonesian rice production",
                "Data storytelling for food security insights",
                "Submission to the 2025 Gammafest IPB competition",
            ],
            techStack: ["Data Visualization", "Statistical Analysis", "Graphic Design", "Data Storytelling"],
            focus: ["Data Visualization", "Statistical Analysis", "Food Security", "Communication"],
            year: "2025",
            collaborators: ["Feryadi Yulius", "Hermawan Manurung", "Nurul Alfajar Gumel"],
            link: "https://www.linkedin.com/in/feryadi-yulius/overlay/Project/1310830274/treasury/?profileId=ACoAADUehr0BkLX40ZplO3rssLqv8GMFPvs6JSs"
        },
        {
            title: "Toy Store KPI Analysis with Power BI Dashboard",
            category: "data-analytics",
            description: "A business intelligence dashboard for Maven Toys that tracks total orders, revenue, profit, product-category trends, and revenue growth for interactive management analysis.",
            image: "/images/projects/toy-store-kpi.webp",
            dataAiHint: "toy store dashboard",
            skills: ["Power BI", "Data Analytics", "KPI Dashboarding"],
            keyFeatures: [
                "Interactive tracking of orders, revenue, and profit",
                "Product-category performance analysis",
                "Revenue growth monitoring",
                "Management-ready KPI dashboard",
            ],
            techStack: ["Power BI", "Data Analytics", "KPI Dashboarding"],
            focus: ["Business Intelligence", "Data Analytics", "KPI Monitoring", "Data Visualization"],
            year: "Current project",
            collaborators: ["Feryadi Yulius"]
        },
        {
            title: "Spices Detection with Streamlit",
            category: "data-science",
            description: "An AI-powered platform that identifies 31 varieties of Indonesian spices through image analysis. The Streamlit app reaches up to 83% prediction accuracy and supports cultural and culinary education.",
            image: "/images/projects/spices-detection.webp",
            dataAiHint: "indonesian spices",
            skills: ["Python", "Deep Learning", "Streamlit", "Computer Vision"],
            keyFeatures: [
                "Image-based identification of 31 Indonesian spice varieties",
                "Interactive Streamlit inference interface",
                "Prediction accuracy of up to 83%",
                "Application for cultural and culinary education",
            ],
            techStack: ["Python", "Deep Learning", "Streamlit", "Computer Vision"],
            focus: ["Image Classification", "Deep Learning", "Computer Vision", "Cultural Education"],
            link: "https://deteksi-rempah.streamlit.app/",
            relatedUrl1: "https://github.com/strng-fer/deteksirempah",
            year: "2024",
            collaborators: ["Feryadi Yulius"]
        },
        {
            title: "Know Your Batik Website with Streamlit",
            category: "data-science",
            description: "An interactive website that detects batik types from uploaded images. It applies image processing for pattern recognition and supports digital cultural preservation and public education.",
            image: "/images/projects/know-your-batik.webp",
            dataAiHint: "batik pattern",
            skills: ["Python", "Deep Learning", "Streamlit", "Computer Vision"],
            keyFeatures: [
                "Image upload and batik pattern detection",
                "Image processing for cultural pattern recognition",
                "Interactive Streamlit website",
                "Digital cultural preservation and public education",
            ],
            techStack: ["Python", "Deep Learning", "Streamlit", "Computer Vision"],
            focus: ["Image Classification", "Computer Vision", "Cultural Preservation", "Public Education"],
            link: "https://knowyourbatik.streamlit.app/",
            relatedUrl1: "https://github.com/rayths/KNOB",
            year: "2024",
            collaborators: ["Feryadi Yulius"]
        },
        {
            title: "Gowalla Dataset Exploratory",
            category: "data-analytics",
            description: "The Gowalla dataset provides us with the opportunity to explore the \"Social Map and Travel Ecosystem of Gowalla Users\" prior to June 1, 2011. This dataset offers a comprehensive overview of user behavior, location preferences, and social patterns on the Gowalla platform. By analyzing this data, we can map the geographic distribution of check-ins, identify peak user activity times, analyze friendship networks, and study user profiles. Interactive maps will display popular locations, such as restaurants or entertainment venues, across different regions. Heatmaps and histograms will help us identify busy check-in times. Social network analysis will reveal communities of users who frequently connect as friends and visit the same locations, highlighting the influence of social ties on check-in behavior. Finally, user profile visualizations will help identify the most active users and their favorite frequently visited locations.",
            image: "/images/projects/gowalla-checkins.webp",
            dataAiHint: "gowalla dataset exploratory",
            skills: ["Exploratory Data Analysis", "Geospatial Analysis", "Social Network Analysis", "Data Visualization", "Python"],
            keyFeatures: [
                "Geographic distribution mapping of check-ins and location preferences across regions",
                "Temporal activity analysis using heatmaps and histograms to identify peak check-in times",
                "Social network analysis (SNA) uncovering friendship networks and community clusters",
                "Interactive geospatial maps displaying popular venues, restaurants, and entertainment spots",
                "User profile visualizations identifying the most active users and favorite destinations",
            ],
            techStack: ["Python", "Geospatial Analysis", "Social Network Analysis", "Data Visualization", "Pandas", "Folium", "NetworkX"],
            focus: ["Exploratory Data Analysis", "Geospatial Analytics", "Social Network Analysis", "User Mobility & Behavior"],
            year: "2024",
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
    title: "Education",
    entries: [
        {
            degree: "Data Science (CGPA: 3.52/4.00)",
            institution: "Sumatera Institute of Technology",
            date: "2022 – 2026",
            logo: "/images/logo-itera.png",
        },
        {
            degree: "Natural Science",
            institution: "SMA N 1 Lubai Ulu",
            date: "2019 - 2022",
            logo: "/images/logo-sman1lubaiulu.png",
        }
    ]
}

export const PUBLICATIONS_DATA = {
    title: "Research & Intellectual Property",
    description: "Applied work connected to data science, big data, and computational biology.",
    entries: [
        {
            title: "Peramalan Harga Reksa Dana di Indonesia dengan Pendekatan Linear dan Hibrida",
            journal: "Journal SESSION: Politeknik Negeri Banyuwangi,",
            year: 2026,
            link: "https://jurnal.poliwangi.ac.id/index.php/session/article/view/434",
            icon: FileText,
            authors: ["Gymnastiar Al Khoarizmy", "Feryadi Yulius", "Elok Fiola"],
            doi: "https://doi.org/10.57203/session.v5i1.2026.28-36",
            abstract: "Pasca pandemi COVID-19, pasar modal Indonesia menunjukkan dinamika yang kompleks, mendorong peningkatan minat investasi pada instrumen seperti reksa dana. Prediksi harga untuk aset semacam ini secara historis sering mengandalkan model-model yang kompleks, namun efektivitasnya pada data dengan karakteristik autokorelasi yang sangat tinggi masih menjadi pertanyaan. Penelitian ini bertujuan untuk mengevaluasi pendekatan pemodelan yang paling efisien dalam konteks tersebut dengan mengintegrasikan serangkaian faktor fundamental dan teknikal. Menggunakan teknik regresi linear regularisasi (ElasticNet) yang diperkuat dengan fitur lag danPrincipal Component Analysis (PCA), serta model hibrida canggih yang mengombinasikan ElasticNet dengan Long Short-Term Memory (LSTM) untuk memodelkan residual, studi ini mengevaluasi efektivitas dari kedua pendekatan. Hasil menunjukkan bahwa model linear tunggal mampu mencapai akurasi prediksi yang sangat tinggi (R2 > 0.96), yang didominasi oleh kuatnya sinyal autokorelasi. Lebih lanjut, penambahan model LSTM untuk menangkap pola non-linear pada residual terbukti tidak memberikan peningkatan kinerja yang signifikan secara statistik, sebuah temuan yang divalidasi oleh Uji Diebold-Mariano. Dengan demikian, studi ini menyoroti pentingnya pemilihan model yang sesuai dengan karakteristik data, di mana untuk peramalan time-series dengan persistensi tinggi, pendekatan linear yang lebih sederhana dan dapat diinterpretasikan terbukti lebih efisien dan praktis. "
        },
        {
            title: "PlanktoScan – Computer Program (BRIN)",
            journal: "Intellectual Property",
            year: 2025,
            link: "https://brin.go.id/news/130492/dukung-pelestarian-ekosistem-laut-brin-kembangkan-planktoscan-untuk-kenali-fitoplankton",
            icon: FileText,
            authors: ["Feryadi Yulius"],
            doi: "",
            abstract: "A computer program and Android prototype for plankton identification, developed during research activities with BRIN."
        },
        {
            title: "Metode Seleksi Variabel dalam Pemodelan Regresi Linear Data Curah Hujan Provinsi Lampung",
            journal: "UPN Jatim Data Science National Seminar",
            year: 2024,
            link: "https://prosiding-senada.upnjatim.ac.id/index.php/senada/article/view/213",
            icon: Presentation,
            authors: ["Elok Fiola", "Feryadi Yulius", "Presilia Presilia", "Dea Mutia Risani", "Mika Alvionita", "Febri Dwi Irawati"],
            doi: "https://doi.org/10.33005/senada.v4i1.213",
            abstract: "Penelitian ini dilakukan dengan tujuan untuk untuk mengseleksi jumlah variabel dalam model regresi linear berganda dengan menggunakan metode best subset, forward stepwise, dan backward stepwise. Evaluasi model dilakukan berdasarkan nilai Adjusted R2 tertinggi, nilai Bayesian Information Criterion (BIC) terendah. Hasil analisis menunjukkan bahwa seleksi jumlah variabel pada model regresi linear berganda yaitu jumlah hari hujan, rata-rata kecepatan angin, rata-rata kelembaban udara, rata-rata suhu udara, dan rata-rata suhu udara minimum. Nilai adjusted R2 tertinggi yang diperoleh adalah 67.1%, serta nilai Bayesian Information Criterion (BIC), yaitu senilai -5.715773. Ketiga metode best subset, forward stepwise, dan backward stepwise menunjukkan konsistensi dalam memilih variabel prediktor yang dimasukkan."
        },
        {
            title: "Implementasi Ekosistem Hadoop untuk Analisis Segmentasi Pelanggan E-commerce di Pulau Sumatera",
            journal: "UPN Jatim Data Science National Seminar",
            year: 2025,
            link: "https://prosiding-senada.upnjatim.ac.id/index.php/senada/article/view/213",
            icon: Presentation,
            authors: ["Nabila Zakiyah Zahra", "Ardika Satria", "Feryadi Yulius", "Khoirul Mizan Abdullah", "Kharisa Harvanny", "Luluk Muthoharoh", "Vidia Vidia"],
            doi: "https://doi.org/10.33005/senada.v5i1.465",
            abstract: "Studi ini mengembangkan solusi big data berbasis ekosistem Hadoop untuk analisis segmentasi pelanggan e-commerce di wilayah Sumatera. Pendekatan arsitektur medallion tiga lapis (bronze, silver, gold) diimplementasikan dengan memanfaatkan teknologi Sqoop untuk integrasi data, Spark SQL untuk transformasi, dan MLlib untuk pemodelan prediktif. Pada lapisan bronze, data mentah disimpan dalam format Parquet di HDFS, kemudian diproses di lapisan silver melalui tahap pembersihan data dan ekstraksi fitur RFM (Recency, Frequency, Monetary Value). Pada lapisan gold, algoritma K-Means dioptimalkan menggunakan kombinasi Metode Elbow dan Silhouette Score untuk menentukan jumlah cluster optimal, menghasilkan empat segmen pelanggan yang berbeda. Visualisasi hasil segmentasi dikembangkan menggunakan Apache Superset, menyediakan dashboard interaktif untuk analisis bisnis. Seluruh alur kerja diotomatisasi melalui Apache Oozie, dengan dukungan Apache Atlas untuk manajemen metadata dan integrasi Apache Ambari serta ZooKeeper untuk pemantauan kluster secara real-time. Temuan penelitian membuktikan kemampuan sistem dalam mengatasi tantangan pengolahan data e-commerce skala besar di Sumatera, sekaligus menyediakan landasan yang kuat untuk pengembangan strategi pemasaran berbasis data yang lebih efektif dan terukur."
        },
        {
            title: "Juara 3 – INNOVEST 2026",
            journal: "Politeknik Negeri Jember · Clash of Champions",
            year: 2026,
            link: "",
            icon: Award,
            authors: ["Feryadi Yulius"],
            doi: "",
            abstract: "Third-place award at INNOVEST 2026, held at Politeknik Negeri Jember, with the theme “Clash of Champions”."
        },
    ]
}

export const CERTIFICATIONS_DATA = {
    title: "Professional Certifications",
    description: "Verified credentials from DataCamp and Coursera.",
    entries: [
        {
            name: "AI Engineer for Data Scientists Associate",
            issuer: "DataCamp",
            url: "https://www.datacamp.com/certificate/AEDS0018618770217",
            credentialId: "AEDS0018618770217",
            issueDate: "October 2026",
            expirationDate: "October 2028",
        },
        {
            name: "DeepLearning.AI TensorFlow Developer Specialization",
            issuer: "Coursera",
            url: "https://www.coursera.org/account/accomplishments/verify/PCA9F573KLLT",
            credentialId: "PCA9F573KLLT",
            issueDate: "November 2023",
            expirationDate: "No Expiration",
        },
        {
            name: "Convolutional Neural Networks in TensorFlow",
            issuer: "Coursera",
            url: "https://www.coursera.org/account/accomplishments/verify/LUPEMUBKQFGN",
            credentialId: "LUPEMUBKQFGN",
            issueDate: "November 2023",
            expirationDate: "No Expiration",
        },
        {
            name: "Natural Language Processing in TensorFlow",
            issuer: "Coursera",
            url: "https://www.coursera.org/account/accomplishments/verify/NGD73KVHVSYT",
            credentialId: "NGD73KVHVSYT",
            issueDate: "November 2023",
            expirationDate: "No Expiration",
        },
        {
            name: "Sequences, Time Series and Prediction",
            issuer: "Coursera",
            url: "https://www.coursera.org/account/accomplishments/verify/6P25BSUG5M63",
            credentialId: "6P25BSUG5M63",
            issueDate: "November 2023",
            expirationDate: "No Expiration",
        },
        {
            name: "Data Scientist Associate",
            issuer: "DataCamp",
            url: "https://www.datacamp.com/certificate/DSA0014978540656",
            credentialId: "DSA0014978540656",
            issueDate: "October 2024",
            expirationDate: "October 2026",
        },
        {
            name: "Python Data Associate",
            issuer: "DataCamp",
            url: "https://www.datacamp.com/certificate/PDA0015038237495",
            credentialId: "PDA0015038237495",
            issueDate: "September 2024",
            expirationDate: "September 2026",
        },
    ],
};

export const CONTACT_DATA = {
    title: "Contact Me",
    description: "Let's connect and collaborate on exciting data science projects!",
    contacts: [
        {
            name: "WhatsApp",
            value: "+62 851-7448-4303",
            href: "https://wa.me/6285174484303",
            icon: Phone,
            description: "Send me a message on WhatsApp"
        },
        {
            name: "LinkedIn",
            value: "Feryadi Yulius",
            href: "https://www.linkedin.com/in/feryadi-yulius/",
            icon: Linkedin,
            description: "Connect with me on LinkedIn"
        },
        {
            name: "GitHub",
            value: "@strng-fer",
            href: "https://github.com/strng-fer",
            icon: Github,
            description: "Check out my repositories"
        },
        {
            name: "Email",
            value: "feryadiyulius24@gmail.com",
            href: "mailto:feryadiyulius24@gmail.com",
            icon: Mail,
            description: "Drop me an email"
        },
        {
            name: "University Email",
            value: "feryadi.122450087@student.itera.ac.id",
            href: "mailto:feryadi.122450087@student.itera.ac.id",
            icon: Mail,
            description: "Contact me through my university email"
        },
        {
            name: "Location",
            value: "Bandar Lampung, Lampung",
            href: "#",
            icon: MapPin,
            description: "Based in Lampung, Indonesia"
        }
    ]
}
