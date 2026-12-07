"use client";

import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  ExternalLink,
  Users,
  Calendar,
  Link as LinkIcon,
  Play,
  ChevronRight,
  Download,
  Mail,
  Phone,
  Github,
  Linkedin,
  MapPin,
  Search,
  RotateCcw,
  Check,
  Copy,
  Award,
  BookOpen,
  Compass,
  X,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { SectionWrapper } from '@/components/section-wrapper';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { RpgRealmBackdrop } from '@/components/rpg-realm-backdrop';
import { ExperienceJourneyMap } from '@/components/experience-journey-map';
import { FloatingRobotButton } from '@/components/floating-robot-button';
import { RetroNotificationBadge } from '@/components/ui/retro-notification-badge';
import {
  ABOUT_DATA,
  PROJECTS_DATA,
  PROJECT_CATEGORIES,
  ProjectCategory,
  SKILLS_DATA,
  EDUCATION_DATA,
  PUBLICATIONS_DATA,
  CERTIFICATIONS_DATA,
  CONTACT_DATA,
  type SkillItem,
} from '@/lib/data';
import { useViewedItems } from '@/hooks/use-viewed-items';

type HeroTab = 'status' | 'active';
type SkillGroup = 'all' | 'agentic' | 'deeplearning' | 'engineering' | 'analytics';

const SKILL_BRANCHES: Array<{
  id: Exclude<SkillGroup, 'all'>;
  title: string;
  subtitle: string;
}> = [
  {
    id: 'agentic',
    title: 'Agentic AI & CLI Orchestration',
    subtitle: 'Multi-agent coding workflows, autonomous REPLs, and multi-LLM routing',
  },
  {
    id: 'deeplearning',
    title: 'Deep Learning & Computer Vision',
    subtitle: 'Neural architectures, object detectors, and transformer ecosystems',
  },
  {
    id: 'engineering',
    title: 'Engineering & Cloud Foundations',
    subtitle: 'Core languages, containers, version control, and reproducible notebooks',
  },
  {
    id: 'analytics',
    title: 'Analytics & Business Intelligence',
    subtitle: 'Interactive BI dashboards, statistical modeling, and data applications',
  },
];

const ATTRIBUTE_BRANCH_LABELS = ['Predictive Modeling', 'Vision & Language', 'Executive BI', 'Systems Optimization'];

function countQuestsUsingSkill(skill: SkillItem): number {
  const nameLower = skill.name.toLowerCase();
  const tokens = nameLower.includes('antigravity')
    ? ['agent', 'claude', 'opencode', 'llm', 'ai']
    : nameLower.includes('git & github')
    ? ['github', 'git']
    : nameLower.includes('yolo')
    ? ['yolo']
    : nameLower.includes('hugging face')
    ? ['rag', 'llm', 'llama', 'embedding', 'nlp', 'gemini']
    : nameLower.includes('google colab')
    ? ['python', 'deep learning', 'cnn', 'pytorch']
    : nameLower.includes('vs code') || nameLower.includes('jupyter')
    ? ['python']
    : [nameLower.replace('ultralytics ', '')];

  return PROJECTS_DATA.projects.filter((project) => {
    const text = [project.title, project.description, ...project.skills, ...project.techStack]
      .join(' ')
      .toLowerCase();
    return tokens.some((tok) => text.includes(tok));
  }).length;
}

export default function Home() {
  const { isViewed, markAsViewed, isLoaded } = useViewedItems();

  const [fxEnabled, setFxEnabled] = useState(true);
  const [heroTab, setHeroTab] = useState<HeroTab>('status');
  const [questSearch, setQuestSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedSkillBranch, setSelectedSkillBranch] = useState<SkillGroup>('all');
  const [activeSkillName, setActiveSkillName] = useState<string>(SKILLS_DATA.skills[0]?.name || '');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const savedFx = localStorage.getItem('rpg-fx');
      if (savedFx === 'off') {
        setFxEnabled(false);
      }
    } catch (e) {}

    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const toggleFx = () => {
    setFxEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('rpg-fx', next ? 'on' : 'off');
      } catch (e) {}
      return next;
    });
  };

  // Gentle pointer parallax on hero illustration without React re-renders
  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!fxEnabled || !heroRef.current) return;
    if (e.pointerType === 'touch') return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / (rect.width || 1) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / (rect.height || 1) - 0.5) * 2;
    heroRef.current.style.setProperty('--hx', `${(nx * -10).toFixed(2)}px`);
    heroRef.current.style.setProperty('--hy', `${(ny * -7).toFixed(2)}px`);
  };

  const handleHeroPointerLeave = () => {
    if (!heroRef.current) return;
    heroRef.current.style.setProperty('--hx', '0px');
    heroRef.current.style.setProperty('--hy', '0px');
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!fxEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    e.currentTarget.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('feryadiyulius24@gmail.com');
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedEmail(false), 2500);
    } catch (e) {}
  };

  const normalizedQuestSearch = questSearch.trim().toLowerCase();
  const isSearchingQuests = normalizedQuestSearch.length > 0;

  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.projects.filter((project) => {
      if (selectedCategory !== 'all' && project.category !== selectedCategory) return false;
      if (!normalizedQuestSearch) return true;
      const haystack = [
        project.title,
        project.description,
        project.year,
        ...project.skills,
        ...project.techStack,
        ...project.focus,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuestSearch);
    });
  }, [selectedCategory, normalizedQuestSearch]);

  const visibleProjects = useMemo(() => {
    if (isSearchingQuests || showAllProjects) return filteredProjects;
    return filteredProjects.slice(0, 7);
  }, [filteredProjects, isSearchingQuests, showAllProjects]);

  const featuredProject = visibleProjects[0];
  const gridProjects = visibleProjects.slice(1);

  const categoryCounts = useMemo(
    () => ({
      all: PROJECTS_DATA.projects.length,
      'data-science': PROJECTS_DATA.projects.filter((p) => p.category === 'data-science').length,
      'data-analytics': PROJECTS_DATA.projects.filter((p) => p.category === 'data-analytics').length,
    }),
    []
  );

  const currentCategoryInfo = useMemo(() => {
    return PROJECT_CATEGORIES.find((c) => c.id === selectedCategory) || PROJECT_CATEGORIES[0];
  }, [selectedCategory]);

  const filteredSkills = useMemo(() => {
    if (selectedSkillBranch === 'all') return SKILLS_DATA.skills;
    return SKILLS_DATA.skills.filter((s) => s.group === selectedSkillBranch);
  }, [selectedSkillBranch]);

  useEffect(() => {
    if (filteredSkills.length > 0 && !filteredSkills.some((s) => s.name === activeSkillName)) {
      setActiveSkillName(filteredSkills[0].name);
    }
  }, [filteredSkills, activeSkillName]);

  const activeSkill = useMemo(() => {
    return filteredSkills.find((s) => s.name === activeSkillName) || filteredSkills[0] || null;
  }, [filteredSkills, activeSkillName]);

  const activeSkillQuestCount = useMemo(() => {
    if (!activeSkill) return 0;
    return countQuestsUsingSkill(activeSkill);
  }, [activeSkill]);

  const skillBranchCounts = useMemo(
    () => ({
      all: SKILLS_DATA.skills.length,
      agentic: SKILLS_DATA.skills.filter((s) => s.group === 'agentic').length,
      deeplearning: SKILLS_DATA.skills.filter((s) => s.group === 'deeplearning').length,
      engineering: SKILLS_DATA.skills.filter((s) => s.group === 'engineering').length,
      analytics: SKILLS_DATA.skills.filter((s) => s.group === 'analytics').length,
    }),
    []
  );

  const visibleSkillBranches = useMemo(() => {
    if (selectedSkillBranch === 'all') return SKILL_BRANCHES;
    return SKILL_BRANCHES.filter((b) => b.id === selectedSkillBranch);
  }, [selectedSkillBranch]);

  return (
    <div className="relative min-h-screen text-[var(--rpg-ink)] font-body">
      <RpgRealmBackdrop enabled={fxEnabled} />

      <Header
        fxEnabled={fxEnabled}
        onToggleFx={toggleFx}
      />

      <main id="main-content" className="relative z-10">
        {/* Atmospheric Pixel Fantasy RPG Hero Title Screen */}
        <section
          id="hero"
          ref={heroRef}
          onPointerMove={handleHeroPointerMove}
          onPointerLeave={handleHeroPointerLeave}
          className="relative overflow-hidden border-b border-[var(--rpg-border)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 will-change-transform transition-transform duration-150 ease-out"
            style={{
              transform: fxEnabled
                ? 'translate3d(var(--hx, 0px), var(--hy, 0px), 0) scale(1.03)'
                : 'scale(1.02)',
            }}
          >
            <Image
              src="/images/hero-background.webp"
              alt="16-bit fantasy pixel landscape backdrop"
              fill
              priority
              className="rpg-pixel-art object-cover object-center opacity-50"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(11, 16, 32, 0.84) 0%, rgba(11, 16, 32, 0.58) 55%, rgba(11, 16, 32, 0.36) 100%)',
            }}
          />

          <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.12fr_0.88fr] lg:px-8">
            {/* Hero Intro & CTAs (fixed high-contrast light-on-dark tokens over dark scenic art) */}
            <div className="space-y-5">
              <p className="inline-flex items-center gap-2 rounded-[4px] border border-[#b89352]/70 bg-[#131b31]/90 px-3 py-1 font-micro text-[10px] uppercase tracking-wider text-[#d4ad63]">
                Class: Data Scientist &amp; AI Engineer · Bandar Lampung
              </p>

              <h1 className="rpg-title-shadow font-display text-[clamp(2.3rem,5vw,4.1rem)] font-bold leading-[1.06] tracking-wide text-[#f2eadb]">
                Feryadi Yulius
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#c5bfb2]">
                Building production computer vision, deep learning, retrieval-augmented language
                systems, and business intelligence tools, presented as an interactive adventure chronicle.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button asChild size="lg">
                  <a href="#projects">
                    <span>Enter Quest Log</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-[#b89352] bg-[#131b31]/95 text-[#f2eadb] hover:border-[#d4ad63] hover:text-[#d4ad63]"
                >
                  <a href="/CV - Feryadi Yulius.pdf" target="_blank" rel="noopener noreferrer">
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Inspect CV (PDF)</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* Interactive 2-Tab RPG Character Sheet */}
            <div className="rpg-window-gilded p-4 sm:p-5">
              <div className="flex items-center gap-3.5 border-b border-[var(--rpg-border)] pb-4">
                <div className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-[6px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)]">
                  <Image
                    src={ABOUT_DATA.avatar}
                    alt="Feryadi Yulius pixel character portrait"
                    width={80}
                    height={80}
                    priority
                    className="rpg-pixel-art h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="inline-block rounded-[3px] bg-[var(--rpg-emerald)] px-2 py-0.5 font-micro text-[9px] font-bold uppercase text-[var(--rpg-emerald-ink)]">
                    ACTIVE: AI ENGINEER @ GGF
                  </span>
                  <h2 className="font-display text-base sm:text-lg font-bold text-[var(--rpg-ink)]">
                    Character Dossier
                  </h2>
                  <p className="font-code text-xs text-[var(--rpg-ink-soft)]">
                    ITERA Data Science · CGPA 3.52/4.00
                  </p>
                </div>
              </div>

              {/* Character Sheet Tabs */}
              <div
                role="tablist"
                aria-label="Character sheet views"
                className="mt-3 grid grid-cols-2 gap-1.5"
              >
                {[
                  { id: 'status', label: 'Status' },
                  { id: 'active', label: 'Active Quest' },
                ].map((tab) => {
                  const isActive = heroTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setHeroTab(tab.id as HeroTab)}
                      className={`min-h-[44px] sm:min-h-[34px] rounded-[4px] border px-2 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'border-[var(--rpg-gold-border)] bg-[var(--rpg-gold-fill)] text-[var(--rpg-gold-ink)]'
                          : 'border-[var(--rpg-border)] bg-[var(--rpg-inset)] text-[var(--rpg-ink-soft)] hover:text-[var(--rpg-gold)]'
                      }`}
                    >
                      {isActive ? `▸ ${tab.label}` : tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content */}
              <div className="mt-3 min-h-[144px]">
                {heroTab === 'status' && (
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rpg-slot p-2.5">
                      <span className="font-micro text-[9px] uppercase text-[var(--rpg-gold)]">
                        Quests Built
                      </span>
                      <p className="mt-1 font-code text-lg font-semibold text-[var(--rpg-ink)]">
                        {PROJECTS_DATA.projects.length}
                      </p>
                    </div>
                    <div className="rpg-slot p-2.5">
                      <span className="font-micro text-[9px] uppercase text-[var(--rpg-lavender)]">
                        Research &amp; IP
                      </span>
                      <p className="mt-1 font-code text-lg font-semibold text-[var(--rpg-ink)]">
                        {PUBLICATIONS_DATA.entries.length}
                      </p>
                    </div>
                    <div className="rpg-slot p-2.5">
                      <span className="font-micro text-[9px] uppercase text-[var(--rpg-emerald)]">
                        Guild Seals
                      </span>
                      <p className="mt-1 font-code text-lg font-semibold text-[var(--rpg-ink)]">
                        {CERTIFICATIONS_DATA.entries.length}
                      </p>
                    </div>
                    <div className="rpg-slot p-2.5">
                      <span className="font-micro text-[9px] uppercase text-[var(--rpg-gold)]">
                        Tools Mastered
                      </span>
                      <p className="mt-1 font-code text-lg font-semibold text-[var(--rpg-ink)]">
                        {SKILLS_DATA.skills.length}
                      </p>
                    </div>
                  </div>
                )}

                {heroTab === 'active' && (
                  <div className="rpg-slot space-y-2 p-3 text-xs leading-relaxed">
                    <p className="font-semibold text-[var(--rpg-ink)]">
                      Great Giant Foods (GGF) · Precision Agriculture CV
                    </p>
                    <p className="text-[var(--rpg-ink-soft)]">
                      Guava Crystal packing pipeline covering detection, counting, sizing, ripeness,
                      and defect grading using YOLO &amp; PyTorch.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1 font-code text-[11px] text-[var(--rpg-emerald)]">
                      <span>25,000+ fruits/day</span>
                      <span>·</span>
                      <span>Latency 30s to ~1s</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Container */}
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Chapter I: Character & Origin */}
          <SectionWrapper
            id="about"
            eyebrow="CHAPTER I · CHARACTER & ORIGIN"
            title="Character Dossier & Academic Guilds"
            description="Background, academic foundations, and core engineering specializations."
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Left: Biography + Education */}
              <div className="space-y-5">
                <div className="rpg-window p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-[6px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)]">
                      <Image
                        src={ABOUT_DATA.avatar}
                        alt="Feryadi Yulius portrait"
                        width={96}
                        height={96}
                        className="rpg-pixel-art h-full w-full object-cover"
                      />
                    </div>
                    <div className="space-y-2">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[var(--rpg-ink)]">
                          {ABOUT_DATA.name}
                        </h3>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--rpg-gold)]">
                          {ABOUT_DATA.subtitle}
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
                        {ABOUT_DATA.story}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Academic Guilds (Education) */}
                <div id="education" className="scroll-mt-24 space-y-3">
                  <h3 className="font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
                    Academic Guilds
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {EDUCATION_DATA.entries.map((item) => (
                      <div key={item.institution} className="rpg-window flex items-center gap-3.5 p-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-[var(--rpg-gold-border)] bg-[#ffffff] p-1">
                          <Avatar className="h-10 w-10 bg-[#ffffff]">
                            <AvatarImage
                              src={item.logo}
                              alt={`${item.institution} emblem`}
                              className="object-contain"
                            />
                            <AvatarFallback className="bg-[#ffffff] font-bold text-xs text-[#1a2238]">
                              {item.institution.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        <div className="min-w-0">
                          <span className="font-code text-[11px] text-[var(--rpg-gold)]">
                            {item.date}
                          </span>
                          <h4 className="text-sm font-semibold leading-snug text-[var(--rpg-ink)]">
                            {item.degree}
                          </h4>
                          <p className="text-xs text-[var(--rpg-ink-soft)]">{item.institution}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Core Character Attributes */}
              <div className="rpg-window-gilded p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold text-[var(--rpg-ink)]">
                  Core Character Attributes
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[var(--rpg-ink-soft)]">
                  Primary engineering and analytical disciplines applied across production and research quests.
                </p>
                <div className="mt-4 space-y-3">
                  {ABOUT_DATA.stats.map((stat, idx) => (
                    <div key={stat.label} className="rpg-slot flex items-start justify-between gap-3 p-3.5">
                      <div className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-2.5 w-2.5 shrink-0 rotate-45 bg-[var(--rpg-gold)]"
                        />
                        <span className="text-sm font-medium text-[var(--rpg-ink)]">
                          {stat.label}
                        </span>
                      </div>
                      <Badge variant={idx % 2 === 0 ? 'lavender' : 'emerald'} className="shrink-0">
                        {ATTRIBUTE_BRANCH_LABELS[idx] || 'Core'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionWrapper>

          {/* Chapter II: Explorable World Map (Experience) */}
          <SectionWrapper
            id="experience"
            eyebrow="CHAPTER II · WORLD MAP"
            title="Explorable Adventure Map"
            description="Trace my progression across industrial AI engineering, BRIN coastal research, and technical mentorship."
          >
            <ExperienceJourneyMap />
          </SectionWrapper>

          {/* Chapter III: Quest Log & Inventory (Projects) */}
          <SectionWrapper
            id="projects"
            eyebrow="CHAPTER III · QUEST LOG"
            title={PROJECTS_DATA.title}
            description={PROJECTS_DATA.description}
            meta={
              <span className="rpg-slot px-3 py-1 font-code text-xs font-medium text-[var(--rpg-gold)]">
                {filteredProjects.length} Quests
              </span>
            }
          >
            <div className="space-y-6">
              {/* Filter Tabs + Inline Quest Search */}
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div
                  role="tablist"
                  aria-label="Filter quests by domain"
                  className="flex flex-wrap gap-2"
                >
                  {PROJECT_CATEGORIES.map((cat) => {
                    const isActive = selectedCategory === cat.id;
                    const count = categoryCounts[cat.id];
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setShowAllProjects(false);
                        }}
                        className={`min-h-[44px] sm:min-h-[36px] rounded-[4px] border px-3.5 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'border-[var(--rpg-gold-border)] bg-[var(--rpg-gold-fill)] text-[var(--rpg-gold-ink)]'
                            : 'border-[var(--rpg-border)] bg-[var(--rpg-surface)] text-[var(--rpg-ink-soft)] hover:border-[var(--rpg-gold-border)] hover:text-[var(--rpg-gold)]'
                        }`}
                      >
                        {cat.label} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full md:w-72">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--rpg-ink-soft)]"
                    aria-hidden="true"
                  />
                  <label htmlFor="quest-search" className="sr-only">
                    Search quests by title, skill, or tech stack
                  </label>
                  <input
                    id="quest-search"
                    type="text"
                    value={questSearch}
                    onChange={(e) => setQuestSearch(e.target.value)}
                    placeholder="Search quests, YOLO, Power BI..."
                    className="min-h-[44px] sm:min-h-[36px] w-full rounded-[4px] border border-[var(--rpg-border)] bg-[var(--rpg-surface)] pl-9 pr-9 text-xs sm:text-sm text-[var(--rpg-ink)] placeholder:text-[var(--rpg-ink-soft)]"
                  />
                  {questSearch && (
                    <button
                      type="button"
                      onClick={() => setQuestSearch('')}
                      aria-label="Clear quest search"
                      className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[4px] text-[var(--rpg-ink-soft)] hover:text-[var(--rpg-gold)]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[var(--rpg-ink-soft)]">
                <strong className="text-[var(--rpg-gold)]">{currentCategoryInfo.tagline}:</strong>{' '}
                {currentCategoryInfo.description}
              </p>

              {filteredProjects.length === 0 ? (
                <div className="rpg-window p-8 text-center">
                  <p className="font-display text-lg font-bold text-[var(--rpg-ink)]">
                    No Quests Found for &quot;{questSearch.trim()}&quot;
                  </p>
                  <p className="mt-1 text-sm text-[var(--rpg-ink-soft)]">
                    Clear your search or select All Projects to view all {PROJECTS_DATA.projects.length} quests.
                  </p>
                  <div className="mt-4">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        setQuestSearch('');
                        setSelectedCategory('all');
                      }}
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reset Quest Filter</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Featured Flagship Quest */}
                  {featuredProject && (
                    <QuestCard
                      project={featuredProject}
                      featured
                      isLoaded={isLoaded}
                      isViewed={isViewed}
                      markAsViewed={markAsViewed}
                      onPointerMove={handleCardPointerMove}
                    />
                  )}

                  {/* Remaining Quests Inventory Grid */}
                  {gridProjects.length > 0 && (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {gridProjects.map((project) => (
                        <QuestCard
                          key={`${project.category}-${project.title}`}
                          project={project}
                          featured={false}
                          isLoaded={isLoaded}
                          isViewed={isViewed}
                          markAsViewed={markAsViewed}
                          onPointerMove={handleCardPointerMove}
                        />
                      ))}
                    </div>
                  )}

                  {!isSearchingQuests && filteredProjects.length > 7 && (
                    <div className="flex justify-center pt-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowAllProjects((prev) => !prev)}
                      >
                        {showAllProjects
                          ? 'Show Featured 7 Quests'
                          : `Reveal All ${filteredProjects.length} Quests`}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </SectionWrapper>

          {/* Chapter IV: Character Skill Tree */}
          <SectionWrapper
            id="skills"
            eyebrow="CHAPTER IV · SKILL TREE"
            title={SKILLS_DATA.title}
            description={SKILLS_DATA.description}
            meta={
              <span className="rpg-slot px-3 py-1 font-code text-xs font-medium text-[var(--rpg-gold)]">
                {filteredSkills.length} Attributes
              </span>
            }
          >
            <div className="space-y-6">
              {/* Branch Selector */}
              <div role="tablist" aria-label="Filter skill tree branches" className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: `All Attributes (${skillBranchCounts.all})` },
                  { id: 'agentic', label: `Agentic AI & CLI (${skillBranchCounts.agentic})` },
                  { id: 'deeplearning', label: `Deep Learning & CV (${skillBranchCounts.deeplearning})` },
                  { id: 'engineering', label: `Engineering & Cloud (${skillBranchCounts.engineering})` },
                  { id: 'analytics', label: `Analytics & BI (${skillBranchCounts.analytics})` },
                ].map((tab) => {
                  const isActive = selectedSkillBranch === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedSkillBranch(tab.id as SkillGroup)}
                      className={`min-h-[44px] sm:min-h-[34px] rounded-[4px] border px-3 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'border-[var(--rpg-gold-border)] bg-[var(--rpg-gold-fill)] text-[var(--rpg-gold-ink)]'
                          : 'border-[var(--rpg-border)] bg-[var(--rpg-surface)] text-[var(--rpg-ink-soft)] hover:border-[var(--rpg-gold-border)] hover:text-[var(--rpg-gold)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_330px]">
                {/* Skill Tree Branches */}
                <div className="space-y-5">
                  {visibleSkillBranches.map((branch) => {
                    const branchSkills = filteredSkills.filter((s) => s.group === branch.id);
                    if (branchSkills.length === 0) return null;

                    return (
                      <div key={branch.id} className="rpg-window p-4 sm:p-5">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rpg-border)] pb-2.5">
                          <div>
                            <h3 className="font-display text-sm sm:text-base font-bold text-[var(--rpg-ink)]">
                              {branch.title}
                            </h3>
                            <p className="text-xs text-[var(--rpg-ink-soft)]">{branch.subtitle}</p>
                          </div>
                          <span className="font-code text-xs text-[var(--rpg-gold)]">
                            {branchSkills.length} node{branchSkills.length > 1 ? 's' : ''}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                          {branchSkills.map((skill) => {
                            const isSelected = activeSkill?.name === skill.name;
                            return (
                              <button
                                key={skill.name}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => setActiveSkillName(skill.name)}
                                onFocus={() => setActiveSkillName(skill.name)}
                                onPointerMove={handleCardPointerMove}
                                className={`rpg-card-sheen flex min-h-[112px] flex-col items-center justify-between rounded-[4px] border p-3 text-center transition-colors ${
                                  isSelected
                                    ? 'border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)]'
                                    : 'border-[var(--rpg-border)] bg-[var(--rpg-bg)] hover:border-[var(--rpg-gold-border)]'
                                }`}
                              >
                                <div className="flex h-12 w-full items-center justify-center rounded-[4px] bg-[#ffffff] p-1.5">
                                  {skill.logos && skill.logos.length > 0 ? (
                                    <div className="flex items-center justify-center -space-x-1.5">
                                      {skill.logos.map((logoItem, lIdx) => (
                                        <div
                                          key={lIdx}
                                          className="flex h-6 w-6 items-center justify-center rounded-[3px] border border-[#cbbda6] bg-[#ffffff] p-0.5"
                                        >
                                          <Image
                                            src={logoItem}
                                            alt={`${skill.name} icon ${lIdx + 1}`}
                                            width={20}
                                            height={20}
                                            unoptimized
                                            className="h-full w-full object-contain"
                                          />
                                        </div>
                                      ))}
                                    </div>
                                  ) : skill.secondaryLogo ? (
                                    <div className="flex items-center justify-center gap-1.5">
                                      <Image
                                        src={skill.logo}
                                        alt={skill.name}
                                        width={28}
                                        height={28}
                                        unoptimized
                                        className="h-7 w-7 object-contain"
                                      />
                                      <Image
                                        src={skill.secondaryLogo}
                                        alt={`${skill.name} secondary`}
                                        width={28}
                                        height={28}
                                        unoptimized
                                        className="h-7 w-7 object-contain"
                                      />
                                    </div>
                                  ) : (
                                    <Image
                                      src={skill.logo}
                                      alt={skill.name}
                                      width={32}
                                      height={32}
                                      unoptimized
                                      className="h-8 w-8 object-contain"
                                    />
                                  )}
                                </div>

                                <div className="mt-2 w-full space-y-0.5">
                                  <p
                                    className={`truncate text-xs font-semibold ${
                                      isSelected ? 'text-[var(--rpg-gold)]' : 'text-[var(--rpg-ink)]'
                                    }`}
                                  >
                                    {skill.name}
                                  </p>
                                  <p className="truncate text-[10px] text-[var(--rpg-ink-soft)]">
                                    {skill.category}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Sticky Attribute Codex Inspector */}
                {activeSkill && (
                  <aside
                    aria-live="polite"
                    aria-label="Attribute Codex Inspector"
                    className="rpg-window-gilded space-y-4 p-5 lg:sticky lg:top-24"
                  >
                    <div className="flex items-center justify-between border-b border-[var(--rpg-border)] pb-3">
                      <span className="font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
                        Attribute Codex
                      </span>
                      <Badge variant="emerald">
                        Appears in {activeSkillQuestCount} Quest{activeSkillQuestCount === 1 ? '' : 's'}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[4px] border border-[var(--rpg-gold-border)] bg-[#ffffff] p-2">
                        <Image
                          src={activeSkill.logo}
                          alt={activeSkill.name}
                          width={40}
                          height={40}
                          unoptimized
                          className="h-10 w-10 object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-[var(--rpg-ink)]">
                          {activeSkill.name}
                        </h3>
                        <p className="text-xs font-medium text-[var(--rpg-lavender)]">
                          {activeSkill.category}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
                      {activeSkill.description}
                    </p>

                    <div className="rpg-slot p-3 text-xs text-[var(--rpg-ink-soft)]">
                      Select or focus any Skill Node on the left to inspect its mastery scope and real project usage.
                    </div>
                  </aside>
                )}
              </div>
            </div>
          </SectionWrapper>

          {/* Chapter V: Arcane Grimoire (Publications & IP) */}
          <SectionWrapper
            id="publications"
            eyebrow="CHAPTER V · ARCANE GRIMOIRE"
            title={PUBLICATIONS_DATA.title}
            description={PUBLICATIONS_DATA.description}
            meta={
              <span className="rpg-slot px-3 py-1 font-code text-xs font-medium text-[var(--rpg-gold)]">
                {PUBLICATIONS_DATA.entries.length} Manuscripts
              </span>
            }
          >
            <div className="space-y-3">
              {PUBLICATIONS_DATA.entries.map((item, idx) => {
                const publicationId = `publication-${idx}`;
                const isPublicationViewed = isViewed(publicationId);
                const docKind = item.journal.toLowerCase().includes('intellectual property')
                  ? 'COPYRIGHT IP'
                  : item.title.toLowerCase().includes('juara')
                  ? 'COMPETITION AWARD'
                  : 'JOURNAL PAPER';

                return (
                  <Dialog key={publicationId}>
                    <div
                      onPointerMove={handleCardPointerMove}
                      className="rpg-window rpg-card-sheen flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                    >
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={docKind === 'COPYRIGHT IP' ? 'emerald' : 'lavender'}>
                            {docKind}
                          </Badge>
                          <span className="font-code text-xs text-[var(--rpg-ink-soft)]">
                            {item.year}
                          </span>
                          <RetroNotificationBadge
                            isVisible={isLoaded && !isPublicationViewed}
                            size="sm"
                          />
                        </div>
                        <h3 className="font-display text-base sm:text-lg font-bold leading-snug text-[var(--rpg-ink)]">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[var(--rpg-ink-soft)]">
                          {item.journal.replace(/,\s*$/, '')}
                        </p>
                      </div>

                      <DialogTrigger asChild>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => markAsViewed(publicationId)}
                          className="shrink-0"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Read Abstract</span>
                        </Button>
                      </DialogTrigger>
                    </div>

                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <div className="flex items-center gap-2 pb-1">
                          <Badge variant="lavender">{docKind}</Badge>
                          <span className="font-code text-xs text-[var(--rpg-gold)]">{item.year}</span>
                        </div>
                        <DialogTitle>{item.title}</DialogTitle>
                        <DialogDescription>{item.journal.replace(/,\s*$/, '')}</DialogDescription>
                      </DialogHeader>

                      <div className="space-y-2 text-xs sm:text-sm text-[var(--rpg-ink)]">
                        <p>
                          <strong className="text-[var(--rpg-gold)]">Authors:</strong>{' '}
                          {item.authors.join(', ')}
                        </p>
                        {item.doi && (
                          <p className="break-all">
                            <strong className="text-[var(--rpg-gold)]">DOI:</strong>{' '}
                            <a
                              href={item.doi}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[var(--rpg-lavender)] underline"
                            >
                              {item.doi}
                            </a>
                          </p>
                        )}
                      </div>

                      <div className="rpg-slot p-4">
                        <h4 className="mb-1.5 font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
                          Abstract
                        </h4>
                        <p className="text-xs sm:text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
                          {item.abstract}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                        {item.link ? (
                          <Button asChild size="sm">
                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Open Publication</span>
                            </a>
                          </Button>
                        ) : (
                          <span className="text-xs text-[var(--rpg-ink-soft)]">
                            Competition achievement record
                          </span>
                        )}

                        <DialogClose asChild>
                          <Button type="button" variant="outline" size="sm">
                            Close
                          </Button>
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </Dialog>
                );
              })}
            </div>
          </SectionWrapper>

          {/* Chapter VI: Verified Guild Seals (Certifications) */}
          <SectionWrapper
            id="certifications"
            eyebrow="CHAPTER VI · GUILD SEALS"
            title={CERTIFICATIONS_DATA.title}
            description={CERTIFICATIONS_DATA.description}
            meta={
              <span className="rpg-slot px-3 py-1 font-code text-xs font-medium text-[var(--rpg-emerald)]">
                {CERTIFICATIONS_DATA.entries.length} Verified
              </span>
            }
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {CERTIFICATIONS_DATA.entries.map((item) => (
                <div
                  key={item.credentialId}
                  onPointerMove={handleCardPointerMove}
                  className="rpg-window rpg-card-sheen flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)] text-[var(--rpg-gold)]">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-sm sm:text-base font-semibold leading-snug text-[var(--rpg-ink)]">
                        {item.name}
                      </h3>
                      <p className="text-xs font-medium text-[var(--rpg-gold)]">{item.issuer}</p>
                      <p className="font-code text-[11px] text-[var(--rpg-ink-soft)]">
                        ID: {item.credentialId}
                      </p>
                      <p className="font-code text-[11px] text-[var(--rpg-ink-soft)]">
                        {item.issueDate} - {item.expirationDate}
                      </p>
                    </div>
                  </div>

                  <Button asChild variant="emerald" size="sm" className="shrink-0">
                    <a href={item.url} target="_blank" rel="noopener noreferrer">
                      <span>Verify Seal</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          </SectionWrapper>

          {/* Chapter VII: Guild Hall (Contact) */}
          <SectionWrapper
            id="contact"
            eyebrow="CHAPTER VII · GUILD HALL"
            title={CONTACT_DATA.title}
            description={CONTACT_DATA.description}
          >
            <div className="rpg-window-gilded grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-[0.9fr_1.1fr]">
              {/* Direct Invitation & Primary Actions */}
              <div className="flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-[4px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)] px-2.5 py-1 font-micro text-[9px] uppercase text-[var(--rpg-gold)]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open for Quests</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--rpg-ink)]">
                    Start a New Quest Together
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
                    Available for AI engineering roles, computer vision pipelines, RAG/LLM
                    prototypes, and collaborative data science research.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <Button asChild size="default">
                    <a
                      href="https://wa.me/6285174484303"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </Button>

                  <Button asChild variant="outline" size="default">
                    <a
                      href="mailto:feryadiyulius24@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>
                  </Button>

                  <Button
                    type="button"
                    variant={copiedEmail ? 'emerald' : 'secondary'}
                    size="default"
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Email Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Direct Communication Channels */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CONTACT_DATA.contacts.map((contact) => (
                  <div key={contact.name} className="rpg-slot flex items-start gap-3 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--rpg-gold-border)] bg-[var(--rpg-surface)] text-[var(--rpg-gold)]">
                      <contact.icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-micro text-[10px] uppercase text-[var(--rpg-gold)]">
                        {contact.name}
                      </h4>
                      <p className="mt-0.5 text-xs text-[var(--rpg-ink-soft)]">
                        {contact.description}
                      </p>
                      {contact.href && contact.href !== '#' ? (
                        <a
                          href={contact.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 break-all text-xs font-semibold text-[var(--rpg-ink)] hover:text-[var(--rpg-gold)] hover:underline"
                        >
                          <span>{contact.value}</span>
                          <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-[var(--rpg-ink)]">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--rpg-emerald)]" aria-hidden="true" />
                          <span>{contact.value}</span>
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionWrapper>
        </div>
      </main>

      <Footer />
      <FloatingRobotButton />
    </div>
  );
}

interface QuestCardProps {
  project: (typeof PROJECTS_DATA.projects)[number];
  featured: boolean;
  isLoaded: boolean;
  isViewed: (id: string) => boolean;
  markAsViewed: (id: string) => void;
  onPointerMove: (e: React.PointerEvent<HTMLElement>) => void;
}

function QuestCard({
  project,
  featured,
  isLoaded,
  isViewed,
  markAsViewed,
  onPointerMove,
}: QuestCardProps) {
  const projectId = `${project.category}-${project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
  const isProjectViewed = isViewed(projectId);
  const videoDemo =
    'videoDemo' in project && typeof project.videoDemo === 'string' ? project.videoDemo : undefined;
  const isDS = project.category === 'data-science';
  const categoryName = isDS ? 'Data Science & AI' : 'Data Analytics & BI';

  return (
    <Dialog>
      <article
        onPointerMove={onPointerMove}
        className={`rpg-card-sheen flex h-full flex-col overflow-hidden ${
          featured ? 'rpg-window-gilded md:flex-row' : 'rpg-window'
        }`}
      >
        {/* Quest Screenshot Frame (smooth rendering, never pixelated) */}
        <div
          className={`relative shrink-0 overflow-hidden bg-[#0b1020] ${
            featured
              ? 'h-56 w-full border-b border-[var(--rpg-border)] md:h-auto md:w-[360px] md:border-b-0 md:border-r'
              : 'h-48 w-full border-b border-[var(--rpg-border)]'
          }`}
        >
          <Image
            src={project.image}
            alt={project.title}
            width={640}
            height={400}
            className="h-full w-full object-cover"
          />

          <div className="absolute right-2.5 top-2.5 z-10 flex items-center gap-1.5">
            {featured && (
              <span className="rounded-[3px] border border-[var(--rpg-gold-border)] bg-[#0b1020]/90 px-2 py-0.5 font-micro text-[9px] uppercase text-[#d4ad63]">
                Featured Quest
              </span>
            )}
            <RetroNotificationBadge isVisible={isLoaded && !isProjectViewed} size="sm" />
          </div>

          {project.collaboration && (
            <div className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1.5 rounded-[4px] border border-[var(--rpg-gold-border)] bg-[#0b1020]/92 px-2.5 py-1 text-[#f2eadb]">
              {project.collaborationLogo && (
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] bg-[#ffffff] p-0.5">
                  <Image
                    src={project.collaborationLogo}
                    alt={project.collaboration}
                    width={16}
                    height={16}
                    className="h-full w-full object-contain"
                  />
                </span>
              )}
              <span className="text-[11px] font-semibold">
                {project.collaboration.includes('BRIN') ? 'BRIN Alliance' : project.collaboration}
              </span>
            </div>
          )}
        </div>

        {/* Quest Body */}
        <div className="flex min-w-0 flex-1 flex-col p-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <Badge variant={isDS ? 'lavender' : 'emerald'}>{categoryName}</Badge>
            <span className="font-code text-xs text-[var(--rpg-ink-soft)]">{project.year}</span>
          </div>

          <h3
            className={`font-display font-bold leading-snug text-[var(--rpg-ink)] ${
              featured ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
            }`}
          >
            {project.title}
          </h3>

          <p
            className={`mt-2 text-sm leading-relaxed text-[var(--rpg-ink-soft)] ${
              featured ? 'line-clamp-4' : 'line-clamp-3'
            }`}
          >
            {project.description}
          </p>

          {/* Equipment / Tech Slots */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.skills.slice(0, featured ? 6 : 4).map((skill) => (
              <span
                key={skill}
                className="rpg-slot px-2 py-0.5 text-[11px] font-medium text-[var(--rpg-ink)]"
              >
                {skill}
              </span>
            ))}
            {project.skills.length > (featured ? 6 : 4) && (
              <span className="rounded-[4px] border border-[var(--rpg-border)] px-2 py-0.5 font-code text-[11px] text-[var(--rpg-ink-soft)]">
                +{project.skills.length - (featured ? 6 : 4)}
              </span>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
            <DialogTrigger asChild>
              <Button type="button" size="sm" onClick={() => markAsViewed(projectId)}>
                <span>Inspect Quest</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </DialogTrigger>

            {project.link && !project.link.includes('github.com') && (
              <Button asChild variant="outline" size="sm">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              </Button>
            )}

            {videoDemo && (
              <Button asChild variant="outline" size="sm">
                <a href={videoDemo} target="_blank" rel="noopener noreferrer">
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Video</span>
                </a>
              </Button>
            )}
          </div>
        </div>
      </article>

      {/* Quest Briefing Modal */}
      <DialogContent className="max-w-3xl">
        <DialogHeader className="space-y-3">
          <div className="relative overflow-hidden rounded-[4px] border border-[var(--rpg-border)] bg-[#0b1020]">
            <Image
              src={project.image}
              alt={project.title}
              width={800}
              height={420}
              className="h-44 sm:h-56 w-full object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={isDS ? 'lavender' : 'emerald'}>{categoryName}</Badge>
            <span className="font-code text-xs text-[var(--rpg-gold)]">{project.year}</span>
          </div>
          <DialogTitle className="text-xl sm:text-2xl">{project.title}</DialogTitle>
          <DialogDescription className="sr-only">{project.description}</DialogDescription>
        </DialogHeader>

        {project.collaboration && (
          <div className="rpg-slot flex items-center gap-3 p-3">
            {project.collaborationLogo && (
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--rpg-gold-border)] bg-[#ffffff] p-1">
                <Image
                  src={project.collaborationLogo}
                  alt={project.collaboration}
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </div>
            )}
            <div>
              <p className="font-micro text-[9px] uppercase text-[var(--rpg-gold)]">
                Research Collaboration Partner
              </p>
              <p className="text-xs sm:text-sm font-semibold text-[var(--rpg-ink)]">
                {project.collaboration}
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2 text-xs sm:flex-row sm:items-center sm:gap-6 text-[var(--rpg-ink-soft)]">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-[var(--rpg-gold)]" aria-hidden="true" />
            <span>
              <strong className="text-[var(--rpg-ink)]">Year:</strong> {project.year}
            </span>
          </div>
          <div className="flex items-start gap-1.5">
            <Users className="h-4 w-4 shrink-0 text-[var(--rpg-gold)]" aria-hidden="true" />
            <span>
              <strong className="text-[var(--rpg-ink)]">Party:</strong>{' '}
              {project.collaborators.join(', ')}
            </span>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">{project.description}</p>

        <div className="rpg-slot grid gap-5 p-4 md:grid-cols-2">
          <div>
            <h4 className="mb-2 font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
              Quest Objectives &amp; Features
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm leading-snug text-[var(--rpg-ink)]">
              {project.keyFeatures.map((feature, fIdx) => (
                <li key={fIdx} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-[var(--rpg-gold)]"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="mb-2 font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-lavender)]">
                Equipped Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((item) => (
                  <Badge key={item} variant="secondary">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2 font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-emerald)]">
                Focus Domains
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.focus.map((item) => (
                  <Badge key={item} variant="outline">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            {project.link && (
              <Button
                asChild
                size="sm"
                variant={!project.link.includes('github.com') ? 'default' : 'outline'}
              >
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  {!project.link.includes('github.com') ? (
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <LinkIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {project.link.includes('github.com')
                      ? 'Source Code (GitHub)'
                      : 'Open Live App'}
                  </span>
                </a>
              </Button>
            )}

            {project.relatedUrl1 && (
              <Button asChild size="sm" variant="outline">
                <a href={project.relatedUrl1} target="_blank" rel="noopener noreferrer">
                  <LinkIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {project.relatedUrl1.includes('github.com')
                      ? 'Source Code (GitHub)'
                      : project.relatedUrl1.includes('youtu')
                      ? 'Watch Video Demo'
                      : 'Related Link'}
                  </span>
                </a>
              </Button>
            )}

            {videoDemo && (
              <Button asChild size="sm" variant="emerald">
                <a href={videoDemo} target="_blank" rel="noopener noreferrer">
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Watch Video Demo</span>
                </a>
              </Button>
            )}
          </div>

          <DialogClose asChild>
            <Button type="button" variant="outline" size="sm">
              Close
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
