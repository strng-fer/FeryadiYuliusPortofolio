"use client";

import React, { useState, useRef, useEffect } from 'react';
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

export interface JourneyMilestone {
  id: string;
  stageNumber: number;
  period: string;
  yearRange: string;
  title: string;
  company: string;
  location: string;
  logo: string;
  track: 'ai' | 'teaching';
  trackLabel: string;
  trackColor: string;
  status: 'active' | 'completed';
  statusLabel: string;
  summary: string;
  impactPoints: string[];
  skills: string[];
  highlight?: string;
  projectAnchor?: string;
  projectAnchorText?: string;
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'itera-math',
    stageNumber: 1,
    period: 'September 2023 – January 2025',
    yearRange: '2023 - 2025',
    title: 'Basic Mathematics Tutorial Assistant',
    company: 'Sumatera Institute of Technology (ITERA)',
    location: 'South Lampung, Indonesia',
    logo: '/images/logo-itera.png',
    track: 'teaching',
    trackLabel: 'Academic Tutoring',
    trackColor: 'emerald',
    status: 'completed',
    statusLabel: 'Completed Quest',
    summary: 'Taught foundational mathematics to first-year university students across two semesters with self-study modules and weekly interactive workshops. Established the core communication style for explaining complex technical concepts clearly.',
    impactPoints: [
      'Taught 10 core mathematics modules to 130+ first-year undergraduates across two semesters.',
      'Designed and assigned 10+ self-study modules per semester, achieving an 85% completion rate.',
      'Conducted interactive problem-solving workshops that earned a 4.5/5 satisfaction rating in post-semester surveys.',
      'Diagnosed conceptual bottlenecks in first-year students and adapted weekly session pacing accordingly.'
    ],
    skills: ['Calculus', 'Linear Algebra', 'Problem Decomposition', 'Pedagogy', 'Student Mentoring']
  },
  {
    id: 'sains-data-itera',
    stageNumber: 2,
    period: 'September 2024 – December 2025',
    yearRange: '2024 - 2025',
    title: 'Teaching Assistant, Statistics & Programming',
    company: 'Sains Data ITERA',
    location: 'South Lampung, Indonesia',
    logo: '/images/logo-sainsdata.png',
    track: 'teaching',
    trackLabel: 'Academic TA',
    trackColor: 'emerald',
    status: 'completed',
    statusLabel: 'Completed Quest',
    summary: 'Four consecutive semesters of teaching assistantships in the Data Science undergraduate program covering statistics, algorithmic programming, functional paradigms, and data analysis laboratory sessions.',
    impactPoints: [
      'Led 10 statistical lab sessions in R covering hypothesis testing and regression modeling for 60+ students.',
      'Delivered Python algorithm labs to 60+ students with 95% completing their final algorithmic projects.',
      'Managed 500+ pre-test records and graded assignments, midterm, and final examinations per course without loss.',
      'Mentored student project groups solving real-world business and data problem sets.'
    ],
    skills: ['Python', 'R', 'Algorithms', 'Hypothesis Testing', 'Statistical Modeling', 'Grading & Assessment']
  },
  {
    id: 'brin-intern',
    stageNumber: 3,
    period: 'June 2025 – August 2025',
    yearRange: 'Jun - Aug 2025',
    title: 'Data Science Intern',
    company: 'Badan Riset dan Inovasi Nasional (BRIN RI)',
    location: 'Bandung, West Java, Indonesia',
    logo: '/images/logo-brin.png',
    track: 'ai',
    trackLabel: 'Marine AI Research',
    trackColor: 'lavender',
    status: 'completed',
    statusLabel: 'Completed Research Mission',
    summary: 'Built a deep learning classifier for phytoplankton species recognition from Belitung coastal water samples, turning the model into two working prototypes (web + Android) and a co-authored scientific paper.',
    impactPoints: [
      'Cleaned and labelled 236 microscope images spanning 26 phytoplankton classes from Belitung coastal waters.',
      'Applied 9 augmentation techniques for oversampling, expanding the dataset past 10,000 images to eliminate class imbalance.',
      'Trained and benchmarked 13 CNN architecture variants including ResNet, DenseNet, EfficientNet, MobileNet, and ConvNeXt.',
      'Shipped an interactive web prototype and an Android camera app (PlanktoScan with BRIN Copyright Registration).'
    ],
    skills: ['Deep Learning', 'CNN Architectures', 'Computer Vision', 'PyTorch', 'Data Augmentation', 'Android App', 'Scientific Writing'],
    projectAnchor: '#projects',
    projectAnchorText: 'Explore PlanktoScan Quest'
  },
  {
    id: 'timedoor',
    stageNumber: 4,
    period: 'January 2026 – October 2026',
    yearRange: 'Jan - Oct 2026',
    title: 'Programming Teacher',
    company: 'Timedoor Academy · Bandar Lampung',
    location: 'Kota Bandar Lampung, Lampung, Indonesia',
    logo: '/images/timedoorlogo.jpg',
    track: 'teaching',
    trackLabel: 'Coding & AI Education',
    trackColor: 'emerald',
    status: 'completed',
    statusLabel: 'Completed Teaching Track',
    summary: 'Taught programming to students aged 5 to 18 across game development, web development, mobile apps, IoT, and artificial intelligence. Designed tailored lessons per age group and coached students from first code line to deployed projects.',
    impactPoints: [
      'Built and delivered interactive lessons across five tracks: game development, web development, mobile apps, IoT, and AI.',
      'Guided students through real projects that train problem solving, algorithmic decomposition, and logical thinking.',
      'Adapted complex concepts for varying ages (from 7-year-olds to 18-year-olds), reinforcing clear mental models of fundamentals.',
      'Ran hands-on debugging sessions where students identify and resolve their own code errors instead of copying solutions.'
    ],
    skills: ['Python', 'Game Development', 'Web & Mobile', 'IoT', 'AI Curriculum', 'Debugging Pedagogy']
  },
  {
    id: 'ruangguru',
    stageNumber: 5,
    period: 'June 2026 – July 2026',
    yearRange: 'Jun - Jul 2026',
    title: 'Master Teacher',
    company: 'Akademia by Ruangguru',
    location: 'Greater Bandar Lampung, Indonesia',
    logo: '/images/ruangguru.jpg',
    track: 'teaching',
    trackLabel: 'Exam Coaching',
    trackColor: 'emerald',
    status: 'completed',
    statusLabel: 'Completed Intensive Block',
    summary: 'Taught CPNS preparation for Akademia by Ruangguru, with the primary teaching load focused on Penalaran Umum inside the Tes Intelegensi Umum (TIU), mathematics, and numerical logic patterns.',
    impactPoints: [
      'Delivered intensive Penalaran Umum sessions for CPNS candidates, covering verbal reasoning, numerical reasoning, and quantitative comparison.',
      'Taught mathematics and number pattern techniques alongside reasoning material under rigorous timed conditions.',
      'Ran on-site classes across a two-month teaching block in Bandar Lampung.',
      'Kept the pace aligned with real exam speed, coaching candidates to optimize accuracy alongside time management.'
    ],
    skills: ['Verbal Reasoning', 'Numerical Logic', 'Quantitative Comparison', 'Exam Strategy', 'Classroom Instruction']
  },
  {
    id: 'brin-thesis',
    stageNumber: 6,
    period: 'September 2025 – October 2026',
    yearRange: 'Sep 2025 - Oct 2026',
    title: 'Data Science Thesis Student',
    company: 'Badan Riset dan Inovasi Nasional (BRIN RI)',
    location: 'Bandung, West Java, Indonesia',
    logo: '/images/logo-brin.png',
    track: 'ai',
    trackLabel: 'Undergraduate Thesis',
    trackColor: 'lavender',
    status: 'completed',
    statusLabel: 'Completed Bachelor Thesis',
    summary: 'Conducted undergraduate thesis research at BRIN RI on deep learning object detection for coastal water imagery. Benchmarked Faster R-CNN against YOLO architectures to determine optimal trade-offs between precision, mAP, and real-time deployment inference latency.',
    impactPoints: [
      'Designed and built comparative deep learning pipelines evaluating two-stage (Faster R-CNN) and one-stage (YOLO) detectors.',
      'Evaluated Faster R-CNN backbones (ResNet-50, MobileNetV3-Large, ResNet-101) alongside YOLOv8n and YOLOv26n variants.',
      'Assessed detection trade-offs using mAP, precision, recall, and F1-score across Belitung coastal water image sets.',
      'Delivered undergraduate thesis research bridging marine ecological surveillance with deployable computer vision models.'
    ],
    skills: ['Deep Learning', 'Faster R-CNN', 'YOLO', 'PyTorch', 'Model Evaluation', 'Computer Vision', 'Thesis Research'],
    projectAnchor: '#projects',
    projectAnchorText: 'Explore Bachelor Thesis Quest'
  },
  {
    id: 'ggf',
    stageNumber: 7,
    period: 'October 2026 – Present',
    yearRange: 'Oct 2026 - Present',
    title: 'AI Engineer',
    company: 'Great Giant Foods (GGF)',
    location: 'Central Lampung Regency, Lampung, Indonesia',
    logo: '/images/logo-ggf.png',
    track: 'ai',
    trackLabel: 'AI & Precision Agriculture',
    trackColor: 'lavender',
    status: 'active',
    statusLabel: 'Active Quest',
    summary: 'Building an end-to-end computer vision pipeline for Guava Crystal packing on the production line. Covers detection, counting, sizing, ripeness, defect, and malformation grading with YOLO and PyTorch, serving 25,000+ fruits per day at near real-time speed.',
    impactPoints: [
      'Built an end-to-end computer vision pipeline for Guava Crystal packing: detection, counting, sizing, ripeness, defect, and malformation grading.',
      'Detects more than 25,000 fruits per day on the packing line.',
      'Acquired and curated more than 700 ripeness samples to train the grading model.',
      'Redesigned and optimized the pipeline, reducing processing delay from 30 seconds to near real time (~1 second).'
    ],
    skills: ['AI Engineering', 'YOLO', 'PyTorch', 'Computer Vision', 'OpenCV', 'Precision Agriculture', 'Model Optimization'],
    projectAnchor: '#projects',
    projectAnchorText: 'Explore Computer Vision Quests'
  }
];

const NODE_OFFSETS = ['md:mt-2', 'md:mt-10', 'md:mt-0', 'md:mt-9', 'md:mt-3', 'md:mt-11', 'md:mt-1'];

export function ExperienceJourneyMap() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ai' | 'teaching'>('all');
  const [selectedMilestoneId, setSelectedMilestoneId] = useState<string>('ggf');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredMilestones = JOURNEY_MILESTONES.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.track === activeFilter;
  });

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

  const aiCount = JOURNEY_MILESTONES.filter((m) => m.track === 'ai').length;
  const teachingCount = JOURNEY_MILESTONES.filter((m) => m.track === 'teaching').length;

  return (
    <div className="w-full space-y-6">
      {/* Top Campaign Filter Bar */}
      <div className="rpg-window flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)] text-[var(--rpg-gold)]">
            <Compass className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-sm sm:text-base font-bold text-[var(--rpg-ink)]">
                Overworld Realm Map
              </h3>
              <span className="font-code text-xs text-[var(--rpg-gold)]">
                Realm {selectedIndexInFiltered + 1} of {filteredMilestones.length}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--rpg-ink-soft)]">
              Select any landmark pin to inspect completed missions, teaching guilds, and active engineering work.
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter career realms"
          className="flex flex-wrap items-center gap-2"
        >
          {[
            { id: 'all', label: `All Realms (${JOURNEY_MILESTONES.length})` },
            { id: 'ai', label: `AI & Research (${aiCount})` },
            { id: 'teaching', label: `Mentorship (${teachingCount})` },
          ].map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(tab.id as 'all' | 'ai' | 'teaching')}
                className={`min-h-[44px] sm:min-h-[34px] rounded-[4px] border px-3 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-[var(--rpg-gold-border)] bg-[var(--rpg-gold-fill)] text-[var(--rpg-gold-ink)]'
                    : 'border-[var(--rpg-border)] bg-[var(--rpg-inset)] text-[var(--rpg-ink-soft)] hover:border-[var(--rpg-gold-border)] hover:text-[var(--rpg-gold)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Explorable Fantasy Overworld Map Tray */}
      <div className="rpg-window relative overflow-hidden p-3 sm:p-4">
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
          aria-label="Pan world map left"
          className="absolute left-2.5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[4px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-surface)] text-[var(--rpg-gold)] transition-colors hover:bg-[var(--rpg-gold-fill)] hover:text-[var(--rpg-gold-ink)]"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => scrollMap('right')}
          aria-label="Pan world map right"
          className="absolute right-2.5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[4px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-surface)] text-[var(--rpg-gold)] transition-colors hover:bg-[var(--rpg-gold-fill)] hover:text-[var(--rpg-gold-ink)]"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

        <div
          ref={scrollContainerRef}
          className="relative z-10 overflow-x-auto px-11 py-4 scroll-smooth"
        >
          <div className="relative flex min-w-max items-start gap-4 sm:gap-5 px-2 pb-2">
            {/* Connecting Gilded Quest Route Line */}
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
                  aria-pressed={isSelected}
                  aria-label={`Realm ${milestone.stageNumber}: ${milestone.title} at ${milestone.company}`}
                  onClick={() => {
                    setSelectedMilestoneId(milestone.id);
                    scrollToNode(milestone.id);
                  }}
                  className={`relative z-10 flex w-40 shrink-0 flex-col items-center justify-between rounded-[6px] p-3 text-center transition-all ${offsetClass} ${
                    isSelected
                      ? 'rpg-window-gilded -translate-y-1 bg-[var(--rpg-inset)]'
                      : 'rpg-window bg-[var(--rpg-surface)] hover:border-[var(--rpg-gold-border)]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-1">
                    <span className="font-micro text-[9px] uppercase text-[var(--rpg-gold)]">
                      LVL 0{milestone.stageNumber}
                    </span>
                    {isCurrent ? (
                      <span className="rounded-[2px] bg-[var(--rpg-emerald)] px-1.5 py-0.5 font-micro text-[8px] font-bold uppercase leading-none text-[var(--rpg-emerald-ink)]">
                        ACTIVE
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
                        alt={`${milestone.company} emblem`}
                        className="object-contain"
                      />
                      <AvatarFallback className="bg-[#ffffff] font-bold text-xs text-[#1a2238]">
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

      {/* Selected Realm Adventure Codex Spread */}
      <div className="rpg-window-gilded p-5 sm:p-6">
        <div className="space-y-5">
          {/* Header Spread */}
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[6px] border border-[var(--rpg-gold-border)] bg-[#ffffff] p-1.5">
                <Avatar className="h-11 w-11 bg-[#ffffff]">
                  <AvatarImage
                    src={selectedMilestone.logo}
                    alt={`${selectedMilestone.company} emblem`}
                    className="object-contain"
                  />
                  <AvatarFallback className="bg-[#ffffff] font-bold text-base text-[#1a2238]">
                    {selectedMilestone.company.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-[3px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)] px-2 py-0.5 font-micro text-[9px] uppercase text-[var(--rpg-gold)]">
                    STAGE 0{selectedMilestone.stageNumber}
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

          {/* 2-Column Codex Narrative + Deliverables */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h4 className="font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
                  Adventure Chronicle
                </h4>
                <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
                  {selectedMilestone.summary}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="flex items-center gap-1.5 font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Unlocked Attributes</span>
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
                <span>Completed Objectives</span>
              </h4>
              <div className="space-y-2">
                {selectedMilestone.impactPoints.map((point, index) => (
                  <div key={index} className="rpg-slot flex items-start gap-2.5 p-3">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[var(--rpg-gold)]"
                    />
                    <p className="text-xs sm:text-sm leading-relaxed text-[var(--rpg-ink)]">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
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
                Realm {selectedIndexInFiltered + 1} of {filteredMilestones.length}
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
                <span>Previous Realm</span>
              </Button>
              <Button
                type="button"
                variant="default"
                size="sm"
                onClick={handleNext}
                disabled={selectedIndexInFiltered === filteredMilestones.length - 1}
              >
                <span>Next Realm</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
