"use client";

import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Cpu,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ActivePill, FadeSwap, Stagger, StaggerItem } from '@/components/motion';
import { l, resolveLang, type L } from '@/lib/i18n-core';
import { useLang, useT } from '@/lib/i18n';
import { handleArrowNav } from '@/lib/arrow-nav';

export interface JourneyMilestone {
  id: string;
  stageNumber: number;
  period: L;
  yearRange: L;
  title: L;
  company: L;
  location: L;
  logo: string;
  track: 'ai' | 'teaching';
  trackLabel: L;
  trackColor: string;
  status: 'active' | 'completed';
  statusLabel: L;
  summary: L;
  impactPoints: L[];
  skills: L[];
  highlight?: L;
  projectAnchor?: string;
  projectAnchorText?: L;
}

const same = (s: string) => l(s, s);
const COMPLETED = l('Completed', 'Selesai');

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'itera-math',
    stageNumber: 1,
    period: l('September 2023 – January 2025', 'September 2023 – Januari 2025'),
    yearRange: same('2023 - 2025'),
    title: l('Basic Mathematics Tutorial Assistant', 'Asisten Tutorial Matematika Dasar'),
    company: l('Sumatera Institute of Technology (ITERA)', 'Institut Teknologi Sumatera (ITERA)'),
    location: l('South Lampung, Indonesia', 'Lampung Selatan, Indonesia'),
    logo: '/images/logo-itera.png',
    track: 'teaching',
    trackLabel: l('Academic Tutoring', 'Tutorial Akademik'),
    trackColor: 'emerald',
    status: 'completed',
    statusLabel: COMPLETED,
    summary: l(
      'Taught foundational mathematics to first-year university students across two semesters with self-study modules and weekly interactive workshops. Established the core communication style for explaining complex technical concepts clearly.',
      'Mengajar matematika dasar untuk mahasiswa tahun pertama selama dua semester, dengan modul belajar mandiri dan workshop interaktif mingguan. Dari sini terbentuk gaya komunikasi saya dalam menjelaskan konsep teknis yang rumit dengan jelas.'
    ),
    impactPoints: [
      l('Taught 10 core mathematics modules to 130+ first-year undergraduates across two semesters.', 'Mengajarkan 10 modul inti matematika kepada 130+ mahasiswa tahun pertama selama dua semester.'),
      l('Designed and assigned 10+ self-study modules per semester, achieving an 85% completion rate.', 'Menyusun dan memberikan 10+ modul belajar mandiri per semester dengan tingkat penyelesaian 85%.'),
      l('Conducted interactive problem-solving workshops that earned a 4.5/5 satisfaction rating in post-semester surveys.', 'Mengadakan workshop pemecahan soal interaktif yang meraih rating kepuasan 4,5/5 pada survei akhir semester.'),
      l('Diagnosed conceptual bottlenecks in first-year students and adapted weekly session pacing accordingly.', 'Mengidentifikasi hambatan konsep pada mahasiswa tahun pertama dan menyesuaikan tempo sesi mingguan.'),
    ],
    skills: [
      l('Calculus', 'Kalkulus'),
      l('Linear Algebra', 'Aljabar Linear'),
      l('Problem Decomposition', 'Dekomposisi Masalah'),
      l('Pedagogy', 'Pedagogi'),
      l('Student Mentoring', 'Mentoring Mahasiswa'),
    ],
  },
  {
    id: 'sains-data-itera',
    stageNumber: 2,
    period: l('September 2024 – December 2025', 'September 2024 – Desember 2025'),
    yearRange: same('2024 - 2025'),
    title: l('Teaching Assistant, Statistics & Programming', 'Asisten Praktikum Statistika & Pemrograman'),
    company: same('Sains Data ITERA'),
    location: l('South Lampung, Indonesia', 'Lampung Selatan, Indonesia'),
    logo: '/images/logo-sainsdata.png',
    track: 'teaching',
    trackLabel: l('Academic TA', 'Asisten Akademik'),
    trackColor: 'emerald',
    status: 'completed',
    statusLabel: COMPLETED,
    summary: l(
      'Four consecutive semesters of teaching assistantships in the Data Science undergraduate program covering statistics, algorithmic programming, functional paradigms, and data analysis laboratory sessions.',
      'Empat semester berturut-turut menjadi asisten praktikum di program studi Sains Data, mencakup statistika, pemrograman algoritma, paradigma fungsional, dan praktikum analisis data.'
    ),
    impactPoints: [
      l('Led 10 statistical lab sessions in R covering hypothesis testing and regression modeling for 60+ students.', 'Memimpin 10 sesi praktikum statistika dengan R tentang uji hipotesis dan pemodelan regresi untuk 60+ mahasiswa.'),
      l('Delivered Python algorithm labs to 60+ students with 95% completing their final algorithmic projects.', 'Mengajar praktikum algoritma Python untuk 60+ mahasiswa; 95% di antaranya menyelesaikan proyek akhir.'),
      l('Managed 500+ pre-test records and graded assignments, midterm, and final examinations per course without loss.', 'Mengelola 500+ data pre-test serta menilai tugas, UTS, dan UAS per mata kuliah tanpa ada data yang hilang.'),
      l('Mentored student project groups solving real-world business and data problem sets.', 'Membimbing kelompok proyek mahasiswa yang mengerjakan studi kasus bisnis dan data nyata.'),
    ],
    skills: [
      same('Python'),
      same('R'),
      l('Algorithms', 'Algoritma'),
      l('Hypothesis Testing', 'Uji Hipotesis'),
      l('Statistical Modeling', 'Pemodelan Statistik'),
      l('Grading & Assessment', 'Penilaian & Evaluasi'),
    ],
  },
  {
    id: 'brin-intern',
    stageNumber: 3,
    period: l('June 2025 – August 2025', 'Juni 2025 – Agustus 2025'),
    yearRange: l('Jun - Aug 2025', 'Jun - Agu 2025'),
    title: l('Data Science Intern', 'Magang Data Science'),
    company: same('Badan Riset dan Inovasi Nasional (BRIN RI)'),
    location: l('Bandung, West Java, Indonesia', 'Bandung, Jawa Barat, Indonesia'),
    logo: '/images/logo-brin.png',
    track: 'ai',
    trackLabel: l('Marine AI Research', 'Riset AI Kelautan'),
    trackColor: 'lavender',
    status: 'completed',
    statusLabel: l('Completed Research', 'Riset Selesai'),
    summary: l(
      'Built a deep learning classifier for phytoplankton species recognition from Belitung coastal water samples, turning the model into two working prototypes (web + Android) and a co-authored scientific paper.',
      'Membangun classifier deep learning untuk mengenali spesies fitoplankton dari sampel perairan pesisir Belitung, lalu menjadikannya dua prototipe yang berjalan (web + Android) serta satu paper ilmiah bersama tim.'
    ),
    impactPoints: [
      l('Cleaned and labelled 236 microscope images spanning 26 phytoplankton classes from Belitung coastal waters.', 'Membersihkan dan melabeli 236 citra mikroskop dari 26 kelas fitoplankton perairan pesisir Belitung.'),
      l('Applied 9 augmentation techniques for oversampling, expanding the dataset past 10,000 images to eliminate class imbalance.', 'Menerapkan 9 teknik augmentasi untuk oversampling sehingga dataset bertambah hingga lebih dari 10.000 citra dan ketidakseimbangan kelas teratasi.'),
      l('Trained and benchmarked 13 CNN architecture variants including ResNet, DenseNet, EfficientNet, MobileNet, and ConvNeXt.', 'Melatih dan membandingkan 13 varian arsitektur CNN, termasuk ResNet, DenseNet, EfficientNet, MobileNet, dan ConvNeXt.'),
      l('Shipped an interactive web prototype and an Android camera app (PlanktoScan with BRIN Copyright Registration).', 'Merilis prototipe web interaktif dan aplikasi kamera Android (PlanktoScan, terdaftar hak cipta BRIN).'),
    ],
    skills: [
      same('Deep Learning'),
      l('CNN Architectures', 'Arsitektur CNN'),
      same('Computer Vision'),
      same('PyTorch'),
      l('Data Augmentation', 'Augmentasi Data'),
      l('Android App', 'Aplikasi Android'),
      l('Scientific Writing', 'Penulisan Ilmiah'),
    ],
    projectAnchor: '#projects',
    projectAnchorText: l('View PlanktoScan project', 'Lihat proyek PlanktoScan'),
  },
  {
    id: 'timedoor',
    stageNumber: 4,
    period: l('January 2026 – October 2026', 'Januari 2026 – Oktober 2026'),
    yearRange: l('Jan - Oct 2026', 'Jan - Okt 2026'),
    title: l('Programming Teacher', 'Guru Pemrograman'),
    company: same('Timedoor Academy · Bandar Lampung'),
    location: same('Kota Bandar Lampung, Lampung, Indonesia'),
    logo: '/images/timedoorlogo.jpg',
    track: 'teaching',
    trackLabel: l('Coding & AI Education', 'Edukasi Coding & AI'),
    trackColor: 'emerald',
    status: 'completed',
    statusLabel: COMPLETED,
    summary: l(
      'Taught programming to students aged 5 to 18 across game development, web development, mobile apps, IoT, and artificial intelligence. Designed tailored lessons per age group and coached students from first code line to deployed projects.',
      'Mengajar pemrograman untuk siswa usia 5 sampai 18 tahun di bidang game development, web development, aplikasi mobile, IoT, dan kecerdasan buatan. Menyusun materi sesuai kelompok usia dan membimbing siswa dari baris kode pertama sampai proyek yang selesai.'
    ),
    impactPoints: [
      l('Built and delivered interactive lessons across five tracks: game development, web development, mobile apps, IoT, and AI.', 'Menyusun dan mengajarkan materi interaktif di lima jalur: game development, web development, aplikasi mobile, IoT, dan AI.'),
      l('Guided students through real projects that train problem solving, algorithmic decomposition, and logical thinking.', 'Membimbing siswa mengerjakan proyek nyata yang melatih pemecahan masalah, dekomposisi algoritma, dan berpikir logis.'),
      l('Adapted complex concepts for varying ages (from 7-year-olds to 18-year-olds), reinforcing clear mental models of fundamentals.', 'Menyederhanakan konsep rumit untuk berbagai usia (dari 7 hingga 18 tahun) agar siswa memahami dasar-dasarnya dengan jelas.'),
      l('Ran hands-on debugging sessions where students identify and resolve their own code errors instead of copying solutions.', 'Mengadakan sesi debugging langsung agar siswa menemukan dan memperbaiki error kodenya sendiri, bukan menyalin solusi.'),
    ],
    skills: [
      same('Python'),
      same('Game Development'),
      same('Web & Mobile'),
      same('IoT'),
      l('AI Curriculum', 'Kurikulum AI'),
      l('Debugging Pedagogy', 'Pengajaran Debugging'),
    ],
  },
  {
    id: 'ruangguru',
    stageNumber: 5,
    period: l('June 2026 – July 2026', 'Juni 2026 – Juli 2026'),
    yearRange: l('Jun - Jul 2026', 'Jun - Jul 2026'),
    title: same('Master Teacher'),
    company: same('Akademia by Ruangguru'),
    location: l('Greater Bandar Lampung, Indonesia', 'Bandar Lampung Raya, Indonesia'),
    logo: '/images/ruangguru.jpg',
    track: 'teaching',
    trackLabel: l('Exam Coaching', 'Bimbingan Ujian'),
    trackColor: 'emerald',
    status: 'completed',
    statusLabel: COMPLETED,
    summary: l(
      'Taught CPNS preparation for Akademia by Ruangguru, with the primary teaching load focused on Penalaran Umum inside the Tes Intelegensi Umum (TIU), mathematics, and numerical logic patterns.',
      'Mengajar persiapan CPNS untuk Akademia by Ruangguru, dengan fokus utama pada Penalaran Umum di Tes Intelegensi Umum (TIU), matematika, dan pola logika numerik.'
    ),
    impactPoints: [
      l('Delivered intensive Penalaran Umum sessions for CPNS candidates, covering verbal reasoning, numerical reasoning, and quantitative comparison.', 'Mengajar sesi intensif Penalaran Umum untuk peserta CPNS, mencakup penalaran verbal, penalaran numerik, dan perbandingan kuantitatif.'),
      l('Taught mathematics and number pattern techniques alongside reasoning material under rigorous timed conditions.', 'Mengajarkan matematika dan teknik pola bilangan bersama materi penalaran dalam kondisi waktu yang ketat.'),
      l('Ran on-site classes across a two-month teaching block in Bandar Lampung.', 'Mengajar kelas tatap muka selama dua bulan di Bandar Lampung.'),
      l('Kept the pace aligned with real exam speed, coaching candidates to optimize accuracy alongside time management.', 'Menjaga tempo sesuai kecepatan ujian sebenarnya dan melatih peserta menjaga akurasi sekaligus mengatur waktu.'),
    ],
    skills: [
      l('Verbal Reasoning', 'Penalaran Verbal'),
      l('Numerical Logic', 'Logika Numerik'),
      l('Quantitative Comparison', 'Perbandingan Kuantitatif'),
      l('Exam Strategy', 'Strategi Ujian'),
      l('Classroom Instruction', 'Pengajaran Kelas'),
    ],
  },
  {
    id: 'brin-thesis',
    stageNumber: 6,
    period: l('September 2025 – October 2026', 'September 2025 – Oktober 2026'),
    yearRange: l('Sep 2025 - Oct 2026', 'Sep 2025 - Okt 2026'),
    title: l('Data Science Thesis Student', 'Mahasiswa Skripsi Data Science'),
    company: same('Badan Riset dan Inovasi Nasional (BRIN RI)'),
    location: l('Bandung, West Java, Indonesia', 'Bandung, Jawa Barat, Indonesia'),
    logo: '/images/logo-brin.png',
    track: 'ai',
    trackLabel: l('Undergraduate Thesis', 'Skripsi'),
    trackColor: 'lavender',
    status: 'completed',
    statusLabel: l('Completed Thesis', 'Skripsi Selesai'),
    summary: l(
      'Conducted undergraduate thesis research at BRIN RI on deep learning object detection for coastal water imagery. Benchmarked Faster R-CNN against YOLO architectures to determine optimal trade-offs between precision, mAP, and real-time deployment inference latency.',
      'Melakukan riset skripsi di BRIN RI tentang deteksi objek berbasis deep learning pada citra perairan pesisir. Membandingkan Faster R-CNN dengan arsitektur YOLO untuk menemukan keseimbangan terbaik antara presisi, mAP, dan latensi inferensi real-time saat deployment.'
    ),
    impactPoints: [
      l('Designed and built comparative deep learning pipelines evaluating two-stage (Faster R-CNN) and one-stage (YOLO) detectors.', 'Merancang dan membangun pipeline deep learning untuk membandingkan detektor two-stage (Faster R-CNN) dan one-stage (YOLO).'),
      l('Evaluated Faster R-CNN backbones (ResNet-50, MobileNetV3-Large, ResNet-101) alongside YOLOv8n and YOLOv26n variants.', 'Mengevaluasi backbone Faster R-CNN (ResNet-50, MobileNetV3-Large, ResNet-101) bersama varian YOLOv8n dan YOLOv26n.'),
      l('Assessed detection trade-offs using mAP, precision, recall, and F1-score across Belitung coastal water image sets.', 'Menilai trade-off deteksi dengan mAP, precision, recall, dan F1-score pada kumpulan citra perairan pesisir Belitung.'),
      l('Delivered undergraduate thesis research bridging marine ecological surveillance with deployable computer vision models.', 'Menyelesaikan riset skripsi yang menghubungkan pemantauan ekologi laut dengan model computer vision yang siap di-deploy.'),
    ],
    skills: [
      same('Deep Learning'),
      same('Faster R-CNN'),
      same('YOLO'),
      same('PyTorch'),
      l('Model Evaluation', 'Evaluasi Model'),
      same('Computer Vision'),
      l('Thesis Research', 'Riset Skripsi'),
    ],
    projectAnchor: '#projects',
    projectAnchorText: l('View thesis project', 'Lihat proyek skripsi'),
  },
  {
    id: 'ggf',
    stageNumber: 7,
    period: l('October 2026 – Present', 'Oktober 2026 – Sekarang'),
    yearRange: l('Oct 2026 - Present', 'Okt 2026 - Sekarang'),
    title: same('AI Engineer'),
    company: same('Great Giant Foods (GGF)'),
    location: l('Central Lampung Regency, Lampung, Indonesia', 'Kabupaten Lampung Tengah, Lampung, Indonesia'),
    logo: '/images/logo-ggf.png',
    track: 'ai',
    trackLabel: l('AI & Precision Agriculture', 'AI & Pertanian Presisi'),
    trackColor: 'lavender',
    status: 'active',
    statusLabel: l('Current Role', 'Peran Saat Ini'),
    summary: l(
      'Building an end-to-end computer vision pipeline for Guava Crystal packing on the production line. Covers detection, counting, sizing, ripeness, defect, and malformation grading with YOLO and PyTorch, serving 25,000+ fruits per day at near real-time speed.',
      'Membangun pipeline computer vision end-to-end untuk pengemasan Jambu Kristal di lini produksi. Mencakup deteksi, penghitungan, pengukuran ukuran, tingkat kematangan, cacat, dan grading malformasi dengan YOLO dan PyTorch, melayani 25.000+ buah per hari dengan kecepatan mendekati real-time.'
    ),
    impactPoints: [
      l('Built an end-to-end computer vision pipeline for Guava Crystal packing: detection, counting, sizing, ripeness, defect, and malformation grading.', 'Membangun pipeline computer vision end-to-end untuk pengemasan Jambu Kristal: deteksi, penghitungan, pengukuran ukuran, kematangan, cacat, dan grading malformasi.'),
      l('Detects more than 25,000 fruits per day on the packing line.', 'Mendeteksi lebih dari 25.000 buah per hari di lini pengemasan.'),
      l('Acquired and curated more than 700 ripeness samples to train the grading model.', 'Mengumpulkan dan mengkurasi lebih dari 700 sampel kematangan untuk melatih model grading.'),
      l('Redesigned and optimized the pipeline, reducing processing delay from 30 seconds to near real time (~1 second).', 'Merancang ulang dan mengoptimalkan pipeline sehingga waktu proses turun dari 30 detik menjadi mendekati real-time (~1 detik).'),
    ],
    skills: [
      same('AI Engineering'),
      same('YOLO'),
      same('PyTorch'),
      same('Computer Vision'),
      same('OpenCV'),
      l('Precision Agriculture', 'Pertanian Presisi'),
      l('Model Optimization', 'Optimasi Model'),
    ],
    projectAnchor: '#projects',
    projectAnchorText: l('View computer vision projects', 'Lihat proyek computer vision'),
  },
];

const MILESTONES_BY_LANG = {
  en: resolveLang(JOURNEY_MILESTONES, 'en'),
  id: resolveLang(JOURNEY_MILESTONES, 'id'),
};

const NODE_OFFSETS = ['md:mt-2', 'md:mt-10', 'md:mt-0', 'md:mt-9', 'md:mt-3', 'md:mt-11', 'md:mt-1'];

export function ExperienceJourneyMap() {
  const { lang } = useLang();
  const t = useT();
  const tx = t.experience;
  const milestones = MILESTONES_BY_LANG[lang];

  const [activeFilter, setActiveFilter] = useState<'all' | 'ai' | 'teaching'>('all');
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>('ggf');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredMilestones = useMemo(
    () => milestones.filter((item) => activeFilter === 'all' || item.track === activeFilter),
    [milestones, activeFilter]
  );

  const selectedMilestone =
    filteredMilestones.find((m) => m.id === selectedMilestoneId) || filteredMilestones[0];
  const selectedIndexInFiltered = filteredMilestones.findIndex(
    (m) => m.id === selectedMilestone.id
  );

  useEffect(() => {
    if (!filteredMilestones.some((m) => m.id === selectedMilestoneId)) {
      if (filteredMilestones.length > 0) {
        setSelectedMilestoneId(filteredMilestones[0].id);
      }
    }
  }, [activeFilter, filteredMilestones, selectedMilestoneId]);

  const scrollToNode = (id: string) => {
    const element = document.getElementById(`journey-node-${id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  };

  const handlePrev = () => {
    if (selectedIndexInFiltered > 0) {
      const prev = filteredMilestones[selectedIndexInFiltered - 1];
      setSelectedMilestoneId(prev.id);
      scrollToNode(prev.id);
    }
  };

  const handleNext = () => {
    if (selectedIndexInFiltered < filteredMilestones.length - 1) {
      const next = filteredMilestones[selectedIndexInFiltered + 1];
      setSelectedMilestoneId(next.id);
      scrollToNode(next.id);
    }
  };

  const scrollMap = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const amount = direction === 'left' ? -280 : 280;
    scrollContainerRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const aiCount = milestones.filter((m) => m.track === 'ai').length;
  const teachingCount = milestones.filter((m) => m.track === 'teaching').length;

  return (
    <div className="w-full space-y-6">
      {/* Track filter bar */}
      <div className="rpg-window flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)] text-[var(--rpg-gold)]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-sm sm:text-base font-bold text-[var(--rpg-ink)]">
                {tx.timeline}
              </h3>
              <span className="font-code text-xs text-[var(--rpg-gold)]">
                {tx.roleOf(selectedIndexInFiltered + 1, filteredMilestones.length)}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--rpg-ink-soft)]">{tx.hint}</p>
          </div>
        </div>

        <div
          role="group"
          aria-label={tx.filterAria}
          className="flex flex-wrap items-center gap-2"
          onKeyDown={(e) => handleArrowNav(e, { selector: 'button', activate: true, loop: true })}
        >
          {[
            { id: 'all', label: tx.filterAll(milestones.length) },
            { id: 'ai', label: tx.filterAi(aiCount) },
            { id: 'teaching', label: tx.filterTeaching(teachingCount) },
          ].map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(tab.id as 'all' | 'ai' | 'teaching')}
                className={`relative min-h-[44px] sm:min-h-[34px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-transparent text-[var(--rpg-gold-ink)]'
                    : 'border-[var(--rpg-border)] bg-[var(--rpg-inset)] text-[var(--rpg-ink-soft)] hover:border-[var(--rpg-gold-border)] hover:text-[var(--rpg-gold)]'
                }`}
              >
                {isActive && <ActivePill layoutId="journey-filter" />}
                <span className="relative">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable timeline */}
      <div data-collab="exp-timeline" className="rpg-window relative overflow-hidden p-3 sm:p-4">
        {/* Atmospheric Cartography SVG Backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 260"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        >
          <path
            d="M0,210 L110,145 L210,185 L340,110 L460,175 L610,95 L740,165 L890,105 L1030,170 L1200,120 L1200,260 L0,260 Z"
            fill="var(--rpg-inset)"
          />
          <path
            d="M40,55 Q180,25 320,58 T610,48 T910,60 T1160,42"
            fill="none"
            stroke="var(--rpg-gold-border)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <circle cx="1125" cy="48" r="22" fill="none" stroke="var(--rpg-gold-border)" strokeWidth="1" />
          <path d="M1125,22 L1125,74 M1099,48 L1151,48" stroke="var(--rpg-gold-border)" strokeWidth="1" />
        </svg>

        <button
          type="button"
          onClick={() => scrollMap('left')}
          aria-label={tx.scrollLeft}
          className="absolute left-2.5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-[var(--rpg-gold-border)] bg-[var(--rpg-surface)] text-[var(--rpg-gold)] transition-colors hover:bg-[var(--rpg-gold-fill)] hover:text-[var(--rpg-gold-ink)]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => scrollMap('right')}
          aria-label={tx.scrollRight}
          className="absolute right-2.5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border border-[var(--rpg-gold-border)] bg-[var(--rpg-surface)] text-[var(--rpg-gold)] transition-colors hover:bg-[var(--rpg-gold-fill)] hover:text-[var(--rpg-gold-ink)]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        <div
          ref={scrollContainerRef}
          className="relative z-10 overflow-x-auto px-11 py-4 scroll-smooth"
          onKeyDown={(e) => handleArrowNav(e, { selector: '[data-journey-node]', activate: true })}
        >
          <div className="relative flex min-w-max items-start gap-4 sm:gap-5 px-2 pb-2">
            {/* Connecting line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 right-10 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[var(--rpg-gold-border)] opacity-50"
            />

            {filteredMilestones.map((milestone, idx) => {
              const isSelected = milestone.id === selectedMilestone.id;
              const isCurrent = milestone.status === 'active';
              const offsetClass = NODE_OFFSETS[idx % NODE_OFFSETS.length];

              return (
                <button
                  key={milestone.id}
                  id={`journey-node-${milestone.id}`}
                  type="button"
                  data-journey-node
                  tabIndex={isSelected ? 0 : -1}
                  aria-pressed={isSelected}
                  aria-label={tx.nodeAria(milestone.stageNumber, milestone.title, milestone.company)}
                  onClick={() => {
                    setSelectedMilestoneId(milestone.id);
                    scrollToNode(milestone.id);
                  }}
                  className={`relative z-10 flex w-40 shrink-0 flex-col items-center justify-between rounded-xl p-3 text-center transition-all ${offsetClass} ${
                    isSelected
                      ? 'rpg-window-gilded -translate-y-1 bg-[var(--rpg-inset)]'
                      : 'rpg-window bg-[var(--rpg-surface)] hover:border-[var(--rpg-gold-border)]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-1">
                    <span className="font-micro text-[9px] uppercase text-[var(--rpg-gold)]">
                      0{milestone.stageNumber}
                    </span>
                    {isCurrent ? (
                      <span className="rounded bg-[var(--rpg-emerald)] px-1.5 py-0.5 font-micro text-[8px] font-bold uppercase leading-none text-[var(--rpg-emerald-ink)]">
                        {tx.now}
                      </span>
                    ) : (
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[var(--rpg-emerald)]"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="my-2.5 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--rpg-gold-border)] bg-[#ffffff] p-1">
                    <Avatar className="h-9 w-9 bg-[#ffffff]">
                      <AvatarImage
                        src={milestone.logo}
                        alt={t.about.emblemAlt(milestone.company)}
                        className="object-contain"
                      />
                      <AvatarFallback className="bg-[#ffffff] font-bold text-xs text-[#241a33]">
                        {milestone.company.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  <div className="w-full space-y-1">
                    <span className="block truncate font-code text-[10px] font-medium text-[var(--rpg-ink-soft)]">
                      {milestone.yearRange}
                    </span>
                    <p
                      className={`line-clamp-2 text-xs font-semibold leading-snug ${
                        isSelected ? 'text-[var(--rpg-gold)]' : 'text-[var(--rpg-ink)]'
                      }`}
                    >
                      {milestone.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected role details */}
      <div
        data-collab="exp-details"
        className="rpg-window-gilded p-5 sm:p-6"
        onKeyDown={(e) => {
          // Left/right anywhere in the details panel steps through the roles
          if (e.altKey || e.ctrlKey || e.metaKey) return;
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            handlePrev();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            handleNext();
          }
        }}
      >
        <FadeSwap swapKey={`${selectedMilestone.id}-${lang}`} className="space-y-5">
          {/* Header Spread */}
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[var(--rpg-gold-border)] bg-[#ffffff] p-1.5">
                <Avatar className="h-11 w-11 bg-[#ffffff]">
                  <AvatarImage
                    src={selectedMilestone.logo}
                    alt={t.about.emblemAlt(selectedMilestone.company)}
                    className="object-contain"
                  />
                  <AvatarFallback className="bg-[#ffffff] font-bold text-base text-[#241a33]">
                    {selectedMilestone.company.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)] px-2 py-0.5 font-micro text-[9px] uppercase text-[var(--rpg-gold)]">
                    {tx.stage(selectedMilestone.stageNumber)}
                  </span>
                  <Badge variant={selectedMilestone.track === 'ai' ? 'lavender' : 'emerald'}>
                    {selectedMilestone.trackLabel}
                  </Badge>
                  <Badge variant={selectedMilestone.status === 'active' ? 'emerald' : 'secondary'}>
                    {selectedMilestone.statusLabel}
                  </Badge>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--rpg-ink)]">
                  {selectedMilestone.title}
                </h3>
                <p className="text-sm font-semibold text-[var(--rpg-gold)]">
                  {selectedMilestone.company}
                </p>
              </div>
            </div>

            <div className="rpg-slot flex flex-col gap-1.5 px-3.5 py-2.5 text-xs text-[var(--rpg-ink-soft)] md:items-end">
              <div className="flex items-center gap-1.5 font-code font-medium text-[var(--rpg-ink)]">
                <Calendar className="h-3.5 w-3.5 text-[var(--rpg-gold)]" aria-hidden="true" />
                <span>{selectedMilestone.period}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[var(--rpg-emerald)]" aria-hidden="true" />
                <span>{selectedMilestone.location}</span>
              </div>
            </div>
          </div>

          <div className="rpg-divider" aria-hidden="true" />

          {/* Summary + results */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h4 className="font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
                  {tx.overview}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
                  {selectedMilestone.summary}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="flex items-center gap-1.5 font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tx.skillsUsed}</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedMilestone.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h4 className="flex items-center gap-1.5 font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-emerald)]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{tx.keyResults}</span>
              </h4>
              <Stagger onMount step={0.07} className="space-y-2">
                {selectedMilestone.impactPoints.map((point, index) => (
                  <StaggerItem key={index} className="rpg-slot flex items-start gap-2.5 p-3">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[var(--rpg-gold)]"
                    />
                    <p className="text-xs sm:text-sm leading-relaxed text-[var(--rpg-ink)]">
                      {point}
                    </p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>

          <div className="rpg-divider" aria-hidden="true" />

          {/* Bottom Navigation Bar */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {selectedMilestone.projectAnchor ? (
              <a
                href={selectedMilestone.projectAnchor}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--rpg-gold)] hover:underline"
              >
                <span>{selectedMilestone.projectAnchorText}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <p className="font-code text-xs text-[var(--rpg-ink-soft)]">
                {tx.roleOf(selectedIndexInFiltered + 1, filteredMilestones.length)}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handlePrev}
                disabled={selectedIndexInFiltered === 0}
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>{tx.previous}</span>
              </Button>
              <Button
                type="button"
                variant="default"
                size="sm"
                onClick={handleNext}
                disabled={selectedIndexInFiltered === filteredMilestones.length - 1}
              >
                <span>{tx.next}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </FadeSwap>
      </div>
    </div>
  );
}
