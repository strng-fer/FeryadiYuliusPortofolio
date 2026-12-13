"use client";

import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  ExternalLink,
  ArrowRight,
  ArrowUpRight,
  Users,
  Calendar,
  Link as LinkIcon,
  Play,
  ChevronRight,
  ChevronLeft,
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
import { ExperienceJourneyMap } from '@/components/experience-journey-map';
import { FloatingRobotButton } from '@/components/floating-robot-button';
import { HeroBackgroundSlideshow } from '@/components/hero-background-slideshow';
import { CollabCursors, type CollabActor } from '@/components/collab-cursors';
import { ProjectImage } from '@/components/project-image';
import { RetroNotificationBadge } from '@/components/ui/retro-notification-badge';
import { ProjectCategory } from '@/lib/data';
import { getContent, useContent, useLang, useT, type ResolvedProject, type ResolvedSkill } from '@/lib/i18n';
import { handleArrowNav } from '@/lib/arrow-nav';
import { useViewedItems } from '@/hooks/use-viewed-items';
import {
  ActivePill,
  AnimatePresence,
  CountUp,
  EASE_OUT,
  FadeSwap,
  Stagger,
  StaggerItem,
  TypedSegment,
  TypingCaret,
  motion,
  useTypeLoop,
  useTypewriter,
} from '@/components/motion';

// Hero heading. The name types once; the role line cycles through these, forever.
// `accent` is the part set in the italic serif.
const HERO_NAME = 'Feryadi Yulius';
const HERO_ROLES = [
  { plain: 'Computer Vision & ', accent: 'AI Engineer' },
  { plain: 'Data Scientist & ', accent: 'Data Analyst' },
] as const;
const HERO_ROLE_LENGTHS = HERO_ROLES.map((r) => r.plain.length + r.accent.length);
// The longest role sits invisibly under the typed one so the hero height never jumps.
const HERO_ROLE_LONGEST = HERO_ROLES[HERO_ROLE_LENGTHS.indexOf(Math.max(...HERO_ROLE_LENGTHS))];

/** Hero name and role. Owns its own state so typing doesn't re-render the page. */
function HeroHeading() {
  const t = useT();
  const name = useTypewriter(HERO_NAME.length);
  const role = useTypeLoop(HERO_ROLE_LENGTHS, { enabled: name.done });

  const current = HERO_ROLES[role.index];
  const typedPlain = current.plain.slice(0, Math.min(role.count, current.plain.length));
  const typedAccent = current.accent.slice(0, Math.max(0, role.count - current.plain.length));
  const roleCaret = name.done && role.animated ? <TypingCaret blink={role.phase === 'holding'} /> : null;
  const caretInAccent = role.count > current.plain.length;

  return (
    <h1 className="mx-auto mt-7 max-w-5xl text-[var(--rpg-ink)]">
      <span className="sr-only">{t.hero.srHeading}</span>
      <span
        aria-hidden="true"
        className="block text-[clamp(2.75rem,8vw,6rem)] font-semibold leading-[0.98] tracking-[-0.05em]"
      >
        <TypedSegment text={HERO_NAME} start={0} count={name.count} caret={name.animated && !name.done} />
      </span>
      <span
        aria-hidden="true"
        data-collab="role"
        className="mt-4 grid text-[clamp(1.35rem,3.4vw,2.6rem)] font-medium leading-tight tracking-[-0.03em] text-[var(--rpg-ink-soft)]"
      >
        <span className="invisible [grid-area:1/1]">
          {HERO_ROLE_LONGEST.plain}
          <span className="text-accent-serif whitespace-nowrap text-[1.12em]">{HERO_ROLE_LONGEST.accent}</span>
        </span>
        <span className="[grid-area:1/1]">
          {typedPlain}
          {!caretInAccent && roleCaret}
          <span className="text-accent-serif whitespace-nowrap text-[1.12em]">
            {typedAccent}
            {caretInAccent && roleCaret}
          </span>
        </span>
      </span>
    </h1>
  );
}

type SkillGroup = 'all' | 'agentic' | 'deeplearning' | 'engineering' | 'analytics';

const HERO_TAB_TONES = ['tone-blue', 'tone-violet', 'tone-pink', 'tone-amber'] as const;



const SKILL_BRANCH_IDS = ['agentic', 'deeplearning', 'engineering', 'analytics'] as const;

// Projects are matched against skills in English so the "Used in N projects" count is the same in both languages.
const PROJECTS_EN = getContent('en').PROJECTS_DATA.projects;

function countQuestsUsingSkill(skill: ResolvedSkill): number {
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

  return PROJECTS_EN.filter((project) => {
    const text = [project.title, project.description, ...project.skills, ...project.techStack]
      .join(' ')
      .toLowerCase();
    return tokens.some((tok) => text.includes(tok));
  }).length;
}

export default function Home() {
  const { isViewed, markAsViewed, isLoaded } = useViewedItems();
  const t = useT();
  const { lang } = useLang();
  const {
    ABOUT_DATA,
    PROJECTS_DATA,
    SIDE_PROJECTS,
    PROJECT_CATEGORIES,
    SKILLS_DATA,
    EDUCATION_DATA,
    PUBLICATIONS_DATA,
    CERTIFICATIONS_DATA,
    CONTACT_DATA,
  } = useContent();
  const SKILL_BRANCHES = useMemo(
    () => SKILL_BRANCH_IDS.map((id) => ({ id, ...t.skills.branches[id] })),
    [t]
  );

  const [heroProjectIdx, setHeroProjectIdx] = useState(0);
  const [questSearch, setQuestSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedSkillBranch, setSelectedSkillBranch] = useState<SkillGroup>('all');
  const [activeSkillName, setActiveSkillName] = useState<string>(SKILLS_DATA.skills[0]?.name || '');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openProjectKey, setOpenProjectKey] = useState<string | null>(null);

  const openProject = (key: string | null) => {
    setOpenProjectKey(key);
    if (key) markAsViewed(key);
  };

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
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
  }, [PROJECTS_DATA, selectedCategory, normalizedQuestSearch]);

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
  }, [PROJECT_CATEGORIES, selectedCategory]);

  const filteredSkills = useMemo(() => {
    if (selectedSkillBranch === 'all') return SKILLS_DATA.skills;
    return SKILLS_DATA.skills.filter((s) => s.group === selectedSkillBranch);
  }, [SKILLS_DATA, selectedSkillBranch]);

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
  }, [SKILL_BRANCHES, selectedSkillBranch]);

  const heroProjects = PROJECTS_DATA.projects.slice(0, 4);
  const heroProject = heroProjects[heroProjectIdx] ?? heroProjects[0];
  const heroProjectLink =
    heroProject && 'link' in heroProject && typeof heroProject.link === 'string' && heroProject.link
      ? heroProject.link
      : undefined;

  // Once the visitor touches the showcase tabs, the demo cursor stops switching them.
  const heroTabsTouchedRef = useRef(false);
  const collabActors: CollabActor[] = [
    {
      name: 'Claude Code',
      color: '#e11d48',
      startDelay: 2600,
      script: [
        { type: 'move', target: 'intro', anchor: { x: 0.25, y: 0.55 } },
        { type: 'select', target: 'intro' },
        { type: 'type', text: t.collab.introNote },
        { type: 'wait', ms: 1400 },
        { type: 'erase' },
        { type: 'deselect' },
        { type: 'move', target: 'role', anchor: { x: 0.8, y: 0.7 } },
        { type: 'select', target: 'role' },
        { type: 'wait', ms: 2600 },
        { type: 'deselect' },
        { type: 'wait', ms: 1800 },
      ],
    },
    {
      name: 'Antigravity',
      color: '#2563eb',
      startDelay: 4200,
      script: [
        { type: 'move', target: 'tab-next', anchor: { x: 0.6, y: 0.65 } },
        { type: 'wait', ms: 350 },
        {
          type: 'click',
          skip: () => heroTabsTouchedRef.current,
          run: () => setHeroProjectIdx((i) => (i + 1) % heroProjects.length),
        },
        { type: 'wait', ms: 700 },
        { type: 'move', target: 'showcase-image', anchor: { x: 0.55, y: 0.5 } },
        { type: 'select', target: 'showcase-image' },
        { type: 'type', text: t.collab.imageNote },
        { type: 'wait', ms: 1500 },
        { type: 'erase' },
        { type: 'deselect' },
        { type: 'move', target: 'open-project', anchor: { x: 0.5, y: 0.6 } },
        { type: 'wait', ms: 3200 },
      ],
    },
    {
      name: 'OpenCode',
      color: '#0f766e',
      startDelay: 6000,
      script: [
        { type: 'move', target: 'fact-0', anchor: { x: 0.7, y: 0.7 } },
        { type: 'select', target: 'fact-0' },
        { type: 'type', text: t.collab.factNote },
        { type: 'wait', ms: 1200 },
        { type: 'erase' },
        { type: 'deselect' },
        { type: 'move', target: 'fact-3', anchor: { x: 0.6, y: 0.7 } },
        { type: 'select', target: 'fact-3' },
        { type: 'wait', ms: 1600 },
        { type: 'deselect' },
        { type: 'move', target: 'copy', anchor: { x: 0.5, y: 0.6 } },
        { type: 'click' },
        { type: 'wait', ms: 3000 },
      ],
    },
    // Below the hero: one cursor per stretch of the page, so there is company all the way down.
    {
      name: 'Codex',
      color: '#c2410c',
      startDelay: 1500,
      script: [
        { type: 'move', target: 'about-bio', anchor: { x: 0.6, y: 0.7 } },
        { type: 'select', target: 'about-bio' },
        { type: 'type', text: t.collab.bioNote },
        { type: 'wait', ms: 1400 },
        { type: 'erase' },
        { type: 'deselect' },
        { type: 'move', target: 'about-focus', anchor: { x: 0.4, y: 0.4 } },
        { type: 'select', target: 'about-focus' },
        { type: 'wait', ms: 1800 },
        { type: 'deselect' },
        { type: 'move', target: 'exp-timeline', anchor: { x: 0.35, y: 0.5 } },
        { type: 'wait', ms: 900 },
        { type: 'move', target: 'exp-details', anchor: { x: 0.55, y: 0.35 } },
        { type: 'select', target: 'exp-details' },
        { type: 'type', text: t.collab.expNote },
        { type: 'wait', ms: 1400 },
        { type: 'erase' },
        { type: 'deselect' },
        { type: 'wait', ms: 2000 },
      ],
    },
    {
      name: 'Kiro',
      color: '#7c3aed',
      startDelay: 2500,
      script: [
        { type: 'move', target: 'projects-search', anchor: { x: 0.3, y: 0.5 } },
        { type: 'select', target: 'projects-search' },
        { type: 'type', text: t.collab.searchNote },
        { type: 'wait', ms: 1200 },
        { type: 'erase' },
        { type: 'deselect' },
        { type: 'move', target: 'projects-filter', anchor: { x: 0.7, y: 0.5 } },
        { type: 'wait', ms: 900 },
        { type: 'move', target: 'projects-featured', anchor: { x: 0.3, y: 0.45 } },
        { type: 'select', target: 'projects-featured' },
        { type: 'type', text: t.collab.projectNote },
        { type: 'wait', ms: 1400 },
        { type: 'erase' },
        { type: 'deselect' },
        { type: 'move', target: 'skills-active', anchor: { x: 0.5, y: 0.4 } },
        { type: 'click' },
        { type: 'move', target: 'skills-details', anchor: { x: 0.6, y: 0.4 } },
        { type: 'select', target: 'skills-details' },
        { type: 'wait', ms: 1800 },
        { type: 'deselect' },
        { type: 'wait', ms: 2000 },
      ],
    },
    {
      name: 'Pi',
      color: '#a16207',
      startDelay: 3500,
      script: [
        { type: 'move', target: 'research-first', anchor: { x: 0.35, y: 0.5 } },
        { type: 'select', target: 'research-first' },
        { type: 'type', text: t.collab.researchNote },
        { type: 'wait', ms: 1300 },
        { type: 'erase' },
        { type: 'deselect' },
        { type: 'move', target: 'research-abstract', anchor: { x: 0.5, y: 0.6 } },
        { type: 'wait', ms: 900 },
        { type: 'move', target: 'cert-verify', anchor: { x: 0.5, y: 0.6 } },
        { type: 'wait', ms: 1200 },
        { type: 'move', target: 'contact-heading', anchor: { x: 0.6, y: 0.7 } },
        { type: 'select', target: 'contact-heading' },
        { type: 'type', text: t.collab.contactNote },
        { type: 'wait', ms: 1400 },
        { type: 'erase' },
        { type: 'deselect' },
        { type: 'move', target: 'contact-copy', anchor: { x: 0.5, y: 0.6 } },
        { type: 'wait', ms: 2400 },
      ],
    },
  ];

  return (
    <div className="relative min-h-screen text-[var(--rpg-ink)] font-body">
      <Header />

      <main id="main-content" className="relative">
        {/* Hero: centered statement, contact strip, then a framed project showcase over a warm horizon arc */}
        <section id="hero" className="relative overflow-hidden">
          <HeroBackgroundSlideshow />
          <div aria-hidden="true" className="bg-hero-grid pointer-events-none absolute inset-0" />

          <Stagger onMount step={0.08} className="relative mx-auto max-w-[1240px] px-4 pt-14 text-center sm:px-6 md:pt-20 lg:px-8">
            <StaggerItem>
            <a
              href="#experience"
              className="mx-auto inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--rpg-border-hi)] bg-[var(--rpg-surface)] py-1 pl-1 pr-3.5 text-[13px] text-[var(--rpg-ink-soft)] shadow-sm transition-colors hover:text-[var(--rpg-ink)]"
            >
              <span className="tone-teal tone-chip inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-code text-[11px] font-semibold">
                <span aria-hidden="true" className="tone-dot h-1.5 w-1.5 rounded-full" />
                {t.hero.now}
              </span>
              <span className="truncate">{t.hero.nowRole}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
            </StaggerItem>

            <StaggerItem>
            <HeroHeading />
            </StaggerItem>

            <StaggerItem>
            <p data-collab="intro" className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-[var(--rpg-ink-soft)]">
              {t.hero.intro}
            </p>
            </StaggerItem>

            <StaggerItem className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <div className="flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-[var(--rpg-border-hi)] bg-[var(--rpg-surface)] py-1 pl-3.5 pr-1 shadow-sm">
                <span className="truncate font-code text-[13px] text-[var(--rpg-ink)]">
                  feryadiyulius24@gmail.com
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-collab="copy"
                  aria-label={t.hero.copyEmailAria}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-md bg-[var(--rpg-inset)] px-2.5 font-code text-[11px] text-[var(--rpg-ink-soft)] transition-colors hover:text-[var(--rpg-ink)] active:scale-95"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copiedEmail ? 'check' : 'copy'}
                      className="inline-flex"
                      initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 26 }}
                    >
                      {copiedEmail ? (
                        <Check className="h-3.5 w-3.5 text-[var(--rpg-emerald)]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                  <span aria-live="polite">{copiedEmail ? t.hero.copied : t.hero.copy}</span>
                </button>
              </div>

              <Button asChild size="lg">
                <a href="#projects">
                  <span>{t.hero.viewProjects}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>

              <Button asChild size="lg" variant="outline">
                <a href="/CV - Feryadi Yulius.pdf" target="_blank" rel="noopener noreferrer">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[var(--tone-coral)] to-[var(--tone-amber)] text-[#ffffff]">
                    <Download className="!h-3 !w-3" aria-hidden="true" />
                  </span>
                  <span>{t.nav.downloadCv}</span>
                </a>
              </Button>
            </StaggerItem>

          </Stagger>

          {/* Showcase window */}
          <motion.div
            className="relative mx-auto mt-16 max-w-[1240px] px-4 sm:px-6 md:mt-36 lg:mt-48 lg:px-8"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.4 }}
          >
            <div
              aria-hidden="true"
              className="hero-aurora pointer-events-none absolute inset-x-0 -top-20 h-[420px]"
            />

            <div className="gradient-frame relative shadow-[0_30px_80px_-40px_rgba(var(--glow-rgb),0.6)]">
            <div className="overflow-hidden rounded-[17px] bg-[var(--rpg-surface)]">
              <div className="flex flex-wrap items-center gap-2 border-b border-[var(--rpg-border)] px-3 py-2.5 sm:gap-3 sm:px-4">
                <span className="hidden items-center gap-2 pl-1 pr-2 font-code text-[11px] text-[var(--rpg-ink-soft)] sm:flex">
                  <span aria-hidden="true" className="tone-pink tone-dot h-2 w-2 rounded-full" />
                  {t.hero.featured}
                </span>

                <div
                  role="tablist"
                  aria-label={t.hero.featuredAria}
                  onKeyDown={(e) => {
                    heroTabsTouchedRef.current = true;
                    handleArrowNav(e, { selector: '[role="tab"]', activate: true, loop: true });
                  }}
                  onPointerDown={() => (heroTabsTouchedRef.current = true)}
                  className="flex min-w-0 flex-1 gap-1 overflow-x-auto"
                >
                  {heroProjects.map((project, idx) => {
                    const isActive = idx === heroProjectIdx;
                    return (
                      <button
                        key={project.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => setHeroProjectIdx(idx)}
                        data-collab={idx === (heroProjectIdx + 1) % heroProjects.length ? 'tab-next' : undefined}
                        className={`relative inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-lg border px-3 text-[13px] transition-colors sm:min-h-[34px] ${
                          isActive
                            ? 'border-transparent font-medium text-[var(--rpg-ink)]'
                            : 'border-transparent text-[var(--rpg-ink-soft)] hover:text-[var(--rpg-ink)]'
                        }`}
                      >
                        {isActive && (
                          <ActivePill
                            layoutId="hero-tab"
                            className="absolute -inset-px rounded-lg border border-[var(--rpg-border-hi)] bg-[var(--rpg-inset)]"
                          />
                        )}
                        <span
                          className={`${HERO_TAB_TONES[idx % HERO_TAB_TONES.length]} relative font-code text-[11px] ${
                            isActive ? 'text-[var(--tone-ink)]' : ''
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="relative max-w-[180px] truncate">{project.title}</span>
                      </button>
                    );
                  })}
                </div>

                {heroProjectLink ? (
                  <Button asChild size="sm" variant="outline" className="shrink-0" data-collab="open-project">
                    <a href={heroProjectLink} target="_blank" rel="noopener noreferrer">
                      <span>{t.hero.openProject}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                ) : (
                  <Button type="button" size="sm" variant="outline" className="shrink-0" data-collab="open-project" onClick={() => heroProject && openProject(heroProject.key)}>
                    <span>{t.hero.seeDetails}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                )}
              </div>

              {heroProject && (
                <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr]">
                  <button
                    type="button"
                    onClick={() => openProject(heroProject.key)}
                    aria-label={`${t.hero.seeDetails}: ${heroProject.title}`}
                    data-collab="showcase-image"
                    className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-[var(--rpg-inset)] md:aspect-auto md:min-h-[380px]"
                  >
                    <FadeSwap
                      swapKey={heroProjectIdx}
                      from={{ opacity: 0, scale: 1.04 }}
                      className="absolute inset-0"
                    >
                      <ProjectImage
                        src={heroProject.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 60vw, 100vw"
                        priority
                        className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </FadeSwap>
                  </button>
                  <FadeSwap
                    swapKey={heroProjectIdx}
                    from={{ opacity: 0, x: 14 }}
                    className="flex flex-col gap-4 border-t border-[var(--rpg-border)] p-5 text-left sm:p-7 md:border-l md:border-t-0"
                  >
                    <p className="font-code text-xs text-[var(--rpg-ink-soft)]">
                      <span className={`${HERO_TAB_TONES[heroProjectIdx % HERO_TAB_TONES.length]} text-[var(--tone-ink)]`}>
                        {String(heroProjectIdx + 1).padStart(2, '0')}
                      </span>{' '}
                      / {heroProject.category === 'data-science' ? t.category.ds : t.category.da} · {heroProject.year}
                    </p>
                    <h2 className="text-2xl font-semibold leading-tight tracking-[-0.03em] text-[var(--rpg-ink)] sm:text-[28px]">
                      {heroProject.title}
                    </h2>
                    <p className="line-clamp-5 text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
                      {heroProject.description}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {heroProject.skills.slice(0, 5).map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[var(--rpg-border)] bg-[var(--rpg-inset)] px-2 py-0.5 font-code text-[11px] text-[var(--rpg-ink)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </FadeSwap>
                </div>
              )}
            </div>
            </div>
          </motion.div>

          {/* Fact cards */}
          <div className="relative mx-auto max-w-[1240px] px-4 pb-4 pt-6 sm:px-6 lg:px-8">
            <Stagger as="dl" step={0.07} className="grid grid-cols-2 gap-3 md:grid-cols-5">
              {[
                { value: PROJECTS_DATA.projects.length, label: t.hero.facts.projects, tone: 'tone-blue' },
                { value: PUBLICATIONS_DATA.entries.length, label: t.hero.facts.papers, tone: 'tone-violet' },
                { value: CERTIFICATIONS_DATA.entries.length, label: t.hero.facts.certificates, tone: 'tone-teal' },
                { value: SKILLS_DATA.skills.length, label: t.hero.facts.tools, tone: 'tone-amber' },
                { value: '3.52', label: t.hero.facts.cgpa, tone: 'tone-pink' },
              ].map((fact, idx) => (
                <StaggerItem
                  key={fact.tone}
                  className={`${fact.tone} tone-card lift-on-hover flex flex-col gap-1 rounded-2xl p-4 ${
                    idx === 4 ? 'col-span-2 md:col-span-1' : ''
                  }`}
                >
                  <dt className="order-2 flex items-center gap-2 text-[13px] leading-snug text-[var(--rpg-ink-soft)]">
                    <span aria-hidden="true" className="tone-dot h-1.5 w-1.5 shrink-0 rounded-full" />
                    {fact.label}
                  </dt>
                  <dd data-collab={`fact-${idx}`} className="order-1 text-3xl font-semibold tracking-[-0.04em] text-[var(--tone-ink)]">
                    <CountUp value={fact.value} />
                  </dd>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>


        {/* Main Content Container */}
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* About */}
          <SectionWrapper
            id="about"
            index="01"
            eyebrow={t.about.eyebrow}
            title={<>{t.about.titlePlain}<span className="text-accent-serif">{t.about.titleAccent}</span></>}
            description={t.about.description}
          >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Left: Biography + Education */}
              <div className="space-y-5">
                <div data-collab="about-bio" className="rpg-window p-5 sm:p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)]">
                      <Image
                        src={ABOUT_DATA.avatar}
                        alt={t.about.portraitAlt}
                        width={96}
                        height={96}
                        className="h-full w-full object-cover"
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

                {/* Education */}
                <div id="education" className="scroll-mt-24 space-y-3">
                  <h3 className="font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
                    {t.about.education}
                  </h3>
                  <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {EDUCATION_DATA.entries.map((item) => (
                      <StaggerItem key={item.logo} className="rpg-window lift-on-hover flex items-center gap-3.5 p-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[var(--rpg-gold-border)] bg-[#ffffff] p-1">
                          <Avatar className="h-10 w-10 bg-[#ffffff]">
                            <AvatarImage
                              src={item.logo}
                              alt={t.about.emblemAlt(item.institution)}
                              className="object-contain"
                            />
                            <AvatarFallback className="bg-[#ffffff] font-bold text-xs text-[#241a33]">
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
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              </div>

              {/* Right: Core focus areas */}
              <div data-collab="about-focus" className="rpg-window-gilded p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold text-[var(--rpg-ink)]">
                  {t.about.focusTitle}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[var(--rpg-ink-soft)]">
                  {t.about.focusDescription}
                </p>
                <Stagger className="mt-4 space-y-3">
                  {ABOUT_DATA.stats.map((stat, idx) => (
                    <StaggerItem key={idx} className="rpg-slot flex items-start justify-between gap-3 p-3.5">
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
                        {t.about.focusBadges[idx] || t.about.focusBadgeFallback}
                      </Badge>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </div>
          </SectionWrapper>

          {/* Experience */}
          <SectionWrapper
            id="experience"
            index="02"
            eyebrow={t.experience.eyebrow}
            title={<>{t.experience.titlePlain}<span className="text-accent-serif">{t.experience.titleAccent}</span></>}
            description={t.experience.description}
          >
            <ExperienceJourneyMap />
          </SectionWrapper>

          {/* Projects */}
          <SectionWrapper
            id="projects"
            index="03"
            eyebrow={t.projects.eyebrow}
            title={PROJECTS_DATA.title}
            description={PROJECTS_DATA.description}
            meta={
              <span className="rpg-slot px-3 py-1 font-code text-xs font-medium text-[var(--rpg-gold)]">
                {t.projects.count(filteredProjects.length)}
              </span>
            }
          >
            <div className="space-y-6">
              {/* Filter tabs + inline project search */}
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div
                  role="tablist"
                  aria-label={t.projects.filterAria}
                  data-collab="projects-filter"
                  onKeyDown={(e) => handleArrowNav(e, { selector: '[role="tab"]', activate: true, loop: true })}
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
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => {
                          setSelectedCategory(cat.id);
                          setShowAllProjects(false);
                        }}
                        className={`relative min-h-[44px] sm:min-h-[36px] rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                          isActive
                            ? 'border-transparent text-[var(--rpg-gold-ink)]'
                            : 'border-[var(--rpg-border)] bg-[var(--rpg-surface)] text-[var(--rpg-ink-soft)] hover:border-[var(--rpg-gold-border)] hover:text-[var(--rpg-gold)]'
                        }`}
                      >
                        {isActive && <ActivePill layoutId="project-filter" />}
                        <span className="relative">{cat.label} ({count})</span>
                      </button>
                    );
                  })}
                </div>

                <div data-collab="projects-search" className="relative w-full md:w-72">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--rpg-ink-soft)]"
                    aria-hidden="true"
                  />
                  <label htmlFor="quest-search" className="sr-only">
                    {t.projects.searchLabel}
                  </label>
                  <input
                    id="quest-search"
                    type="text"
                    value={questSearch}
                    onChange={(e) => setQuestSearch(e.target.value)}
                    placeholder={t.projects.searchPlaceholder}
                    className="min-h-[44px] sm:min-h-[36px] w-full rounded-lg border border-[var(--rpg-border)] bg-[var(--rpg-surface)] pl-9 pr-9 text-xs sm:text-sm text-[var(--rpg-ink)] placeholder:text-[var(--rpg-ink-soft)]"
                  />
                  {questSearch && (
                    <button
                      type="button"
                      onClick={() => setQuestSearch('')}
                      aria-label={t.projects.clearSearch}
                      className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--rpg-ink-soft)] hover:text-[var(--rpg-gold)]"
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
                    {t.projects.noResults(questSearch.trim())}
                  </p>
                  <p className="mt-1 text-sm text-[var(--rpg-ink-soft)]">
                    {t.projects.noResultsHint(PROJECTS_DATA.projects.length)}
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
                      <span>{t.projects.reset}</span>
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Cards: arrow keys move between them, Enter opens the details */}
                  <div
                    className="space-y-6"
                    onKeyDown={(e) => handleArrowNav(e, { selector: '[data-project-card]', mode: 'grid' })}
                  >
                  {/* Featured project */}
                  {featuredProject && (
                    <div data-collab="projects-featured">
                    <FadeSwap swapKey={featuredProject.key}>
                      <QuestCard
                        project={featuredProject}
                        featured
                        isLoaded={isLoaded}
                        isViewed={isViewed}
                        onOpen={openProject}
                        onPointerMove={handleCardPointerMove}
                      />
                    </FadeSwap>
                    </div>
                  )}

                  {/* Remaining projects grid: cards slide into their new slots when the filter changes */}
                  {gridProjects.length > 0 && (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {gridProjects.map((project) => (
                          <motion.div
                            key={project.key}
                            layout
                            className="h-full"
                            initial={{ opacity: 0, scale: 0.96, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                            transition={{ duration: 0.35, ease: EASE_OUT }}
                          >
                            <QuestCard
                              project={project}
                              featured={false}
                              isLoaded={isLoaded}
                              isViewed={isViewed}
                              onOpen={openProject}
                              onPointerMove={handleCardPointerMove}
                            />
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                  </div>

                  {!isSearchingQuests && filteredProjects.length > 7 && (
                    <div className="flex justify-center pt-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setShowAllProjects((prev) => !prev)}
                      >
                        {showAllProjects
                          ? t.projects.showFewer
                          : t.projects.showAll(filteredProjects.length)}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="mt-10 border-t border-[var(--rpg-border)] pt-6">
              <h3 className="mb-3 text-xl font-semibold tracking-tight">{SIDE_PROJECTS.title}</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {SIDE_PROJECTS.items.map(({ name, href, description }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rpg-slot group flex items-center justify-between gap-4 p-4 transition-colors hover:border-[var(--tone)]"
                  >
                    <span>
                      <span className="font-semibold group-hover:underline">{name}</span>
                      <span className="mt-1 block text-sm text-[var(--rpg-ink-soft)]">{description}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--tone-ink)]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </SectionWrapper>

          {/* Skills */}
          <SectionWrapper
            id="skills"
            index="04"
            eyebrow={t.skills.eyebrow}
            title={SKILLS_DATA.title}
            description={SKILLS_DATA.description}
            meta={
              <span className="rpg-slot px-3 py-1 font-code text-xs font-medium text-[var(--rpg-gold)]">
                {t.skills.count(filteredSkills.length)}
              </span>
            }
          >
            <div className="space-y-6">
              {/* Branch Selector */}
              <div
                role="tablist"
                aria-label={t.skills.filterAria}
                className="flex flex-wrap gap-2"
                onKeyDown={(e) => handleArrowNav(e, { selector: '[role="tab"]', activate: true, loop: true })}
              >
                {[
                  { id: 'all', label: `${t.skills.tabs.all} (${skillBranchCounts.all})` },
                  { id: 'agentic', label: `${t.skills.tabs.agentic} (${skillBranchCounts.agentic})` },
                  { id: 'deeplearning', label: `${t.skills.tabs.deeplearning} (${skillBranchCounts.deeplearning})` },
                  { id: 'engineering', label: `${t.skills.tabs.engineering} (${skillBranchCounts.engineering})` },
                  { id: 'analytics', label: `${t.skills.tabs.analytics} (${skillBranchCounts.analytics})` },
                ].map((tab) => {
                  const isActive = selectedSkillBranch === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setSelectedSkillBranch(tab.id as SkillGroup)}
                      className={`relative min-h-[44px] sm:min-h-[34px] rounded-lg border px-3 text-xs font-semibold transition-colors ${
                        isActive
                          ? 'border-transparent text-[var(--rpg-gold-ink)]'
                          : 'border-[var(--rpg-border)] bg-[var(--rpg-surface)] text-[var(--rpg-ink-soft)] hover:border-[var(--rpg-gold-border)] hover:text-[var(--rpg-gold)]'
                      }`}
                    >
                      {isActive && <ActivePill layoutId="skill-filter" />}
                      <span className="relative">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_330px]"
                onKeyDown={(e) => handleArrowNav(e, { selector: '[data-skill]', mode: 'grid' })}
              >
                {/* Skill categories: replay the stagger each time the branch filter changes */}
                <Stagger key={selectedSkillBranch} step={0.05} onMount className="space-y-5">
                  {visibleSkillBranches.map((branch) => {
                    const branchSkills = filteredSkills.filter((s) => s.group === branch.id);
                    if (branchSkills.length === 0) return null;

                    return (
                      <StaggerItem key={branch.id} className="rpg-window p-4 sm:p-5">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rpg-border)] pb-2.5">
                          <div>
                            <h3 className="font-display text-sm sm:text-base font-bold text-[var(--rpg-ink)]">
                              {branch.title}
                            </h3>
                            <p className="text-xs text-[var(--rpg-ink-soft)]">{branch.subtitle}</p>
                          </div>
                          <span className="font-code text-xs text-[var(--rpg-gold)]">
                            {t.skills.toolCount(branchSkills.length)}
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
                                data-skill
                                data-collab={isSelected ? 'skills-active' : undefined}
                                onClick={() => setActiveSkillName(skill.name)}
                                onFocus={() => setActiveSkillName(skill.name)}
                                onPointerMove={handleCardPointerMove}
                                className={`rpg-card-sheen lift-on-hover flex min-h-[112px] flex-col items-center justify-between rounded-lg border p-3 text-center transition-colors ${
                                  isSelected
                                    ? 'border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)]'
                                    : 'border-[var(--rpg-border)] bg-[var(--rpg-bg)] hover:border-[var(--rpg-gold-border)]'
                                }`}
                              >
                                <div className="flex h-12 w-full items-center justify-center rounded-lg bg-[#ffffff] p-1.5">
                                  {skill.logos && skill.logos.length > 0 ? (
                                    <div className="flex items-center justify-center -space-x-1.5">
                                      {skill.logos.map((logoItem, lIdx) => (
                                        <div
                                          key={lIdx}
                                          className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--rpg-border)] bg-[#ffffff] p-0.5"
                                        >
                                          <Image
                                            src={logoItem}
                                            alt={t.skills.iconAlt(skill.name, lIdx + 1)}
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
                                        alt={t.skills.secondaryAlt(skill.name)}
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
                      </StaggerItem>
                    );
                  })}
                </Stagger>

                {/* Sticky skill details panel */}
                {activeSkill && (
                  <aside
                    aria-live="polite"
                    aria-label={t.skills.detailsAria}
                    data-collab="skills-details"
                    className="rpg-window-gilded space-y-4 p-5 lg:sticky lg:top-24"
                  >
                    <div className="flex items-center justify-between border-b border-[var(--rpg-border)] pb-3">
                      <span className="font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
                        {t.skills.details}
                      </span>
                      <Badge variant="emerald">
                        {t.skills.usedIn(activeSkillQuestCount)}
                      </Badge>
                    </div>

                    <FadeSwap swapKey={`${activeSkill.name}-${lang}`} className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[var(--rpg-gold-border)] bg-[#ffffff] p-2">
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
                    </FadeSwap>

                    <div className="rpg-slot p-3 text-xs text-[var(--rpg-ink-soft)]">
                      {t.skills.hint}
                    </div>
                  </aside>
                )}
              </div>
            </div>
          </SectionWrapper>

          {/* Research: publications & IP */}
          <SectionWrapper
            id="publications"
            index="05"
            eyebrow={t.research.eyebrow}
            title={PUBLICATIONS_DATA.title}
            description={PUBLICATIONS_DATA.description}
            meta={
              <span className="rpg-slot px-3 py-1 font-code text-xs font-medium text-[var(--rpg-gold)]">
                {t.research.count(PUBLICATIONS_DATA.entries.length)}
              </span>
            }
          >
            <Stagger
              className="space-y-3"
              onKeyDown={(e) => handleArrowNav(e, { selector: '[data-abstract]' })}
            >
              {PUBLICATIONS_DATA.entries.map((item, idx) => {
                const publicationId = `publication-${idx}`;
                const isPublicationViewed = isViewed(publicationId);
                const docKind = t.research.kind[item.kind];

                return (
                  <StaggerItem key={publicationId}>
                  <Dialog>
                    <div
                      onPointerMove={handleCardPointerMove}
                      data-collab={idx === 0 ? 'research-first' : undefined}
                      className="rpg-window rpg-card-sheen lift-on-hover flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                    >
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={item.kind === 'ip' ? 'emerald' : 'lavender'}>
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
                          data-abstract
                          data-collab={idx === 0 ? 'research-abstract' : undefined}
                          onClick={() => markAsViewed(publicationId)}
                          className="shrink-0"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.research.readAbstract}</span>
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
                          <strong className="text-[var(--rpg-gold)]">{t.research.authors}</strong>{' '}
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
                          {t.research.abstract}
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
                              <span>{t.research.open}</span>
                            </a>
                          </Button>
                        ) : (
                          <span className="text-xs text-[var(--rpg-ink-soft)]">
                            {t.research.awardRecord}
                          </span>
                        )}

                        <DialogClose asChild>
                          <Button type="button" variant="outline" size="sm">
                            {t.research.close}
                          </Button>
                        </DialogClose>
                      </div>
                    </DialogContent>
                  </Dialog>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </SectionWrapper>

          {/* Certifications */}
          <SectionWrapper
            id="certifications"
            index="06"
            eyebrow={t.certificates.eyebrow}
            title={CERTIFICATIONS_DATA.title}
            description={CERTIFICATIONS_DATA.description}
            meta={
              <span className="rpg-slot px-3 py-1 font-code text-xs font-medium text-[var(--rpg-emerald)]">
                {t.certificates.count(CERTIFICATIONS_DATA.entries.length)}
              </span>
            }
          >
            <Stagger
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
              onKeyDown={(e) => handleArrowNav(e, { selector: '[data-verify]', mode: 'grid' })}
            >
              {CERTIFICATIONS_DATA.entries.map((item, idx) => (
                <StaggerItem key={item.credentialId} className="h-full">
                <div
                  onPointerMove={handleCardPointerMove}
                  className="rpg-window rpg-card-sheen lift-on-hover flex h-full flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)] text-[var(--rpg-gold)]">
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
                    <a href={item.url} target="_blank" rel="noopener noreferrer" data-verify data-collab={idx === 0 ? 'cert-verify' : undefined}>
                      <span>{t.certificates.verify}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
                </StaggerItem>
              ))}
            </Stagger>
          </SectionWrapper>

          {/* Contact */}
          <SectionWrapper
            id="contact"
            index="07"
            eyebrow={t.contact.eyebrow}
            title={CONTACT_DATA.title}
            description={CONTACT_DATA.description}
          >
            <div className="rpg-window-gilded grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-[0.9fr_1.1fr]">
              {/* Direct Invitation & Primary Actions */}
              <div className="flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[var(--rpg-gold-border)] bg-[var(--rpg-inset)] px-2.5 py-1 font-micro text-[9px] uppercase text-[var(--rpg-gold)]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.contact.openToWork}</span>
                  </div>
                  <h3 data-collab="contact-heading" className="font-display text-2xl font-bold text-[var(--rpg-ink)]">
                    {t.contact.heading}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">
                    {t.contact.body}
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
                      <span>{t.contact.whatsapp}</span>
                    </a>
                  </Button>

                  <Button asChild variant="outline" size="default">
                    <a
                      href="mailto:feryadiyulius24@gmail.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.sendEmail}</span>
                    </a>
                  </Button>

                  <Button
                    type="button"
                    variant={copiedEmail ? 'emerald' : 'secondary'}
                    size="default"
                    onClick={handleCopyEmail}
                    data-collab="contact-copy"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copiedEmail ? 'copied' : 'copy'}
                        className="inline-flex items-center gap-2"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>{t.contact.emailCopied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>{t.contact.copyEmail}</span>
                          </>
                        )}
                      </motion.span>
                    </AnimatePresence>
                  </Button>
                </div>
              </div>

              {/* Direct Communication Channels */}
              <Stagger
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                onKeyDown={(e) => handleArrowNav(e, { selector: 'a', mode: 'grid' })}
              >
                {CONTACT_DATA.contacts.map((contact) => (
                  <StaggerItem key={contact.href + contact.value} className="rpg-slot lift-on-hover flex items-start gap-3 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--rpg-gold-border)] bg-[var(--rpg-surface)] text-[var(--rpg-gold)]">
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
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </SectionWrapper>
        </div>

        <CollabCursors actors={collabActors} />
      </main>

      <ProjectDialog
        projects={filteredProjects.some((p) => p.key === openProjectKey) ? filteredProjects : PROJECTS_DATA.projects}
        openKey={openProjectKey}
        onOpenKey={openProject}
      />

      <Footer />
      <FloatingRobotButton />
    </div>
  );
}

interface QuestCardProps {
  project: ResolvedProject;
  featured: boolean;
  isLoaded: boolean;
  isViewed: (id: string) => boolean;
  onOpen: (key: string) => void;
  onPointerMove: (e: React.PointerEvent<HTMLElement>) => void;
}

/** Project card. The whole card opens the detail dialog; the demo/video links stay separate. */
function QuestCard({ project, featured, isLoaded, isViewed, onOpen, onPointerMove }: QuestCardProps) {
  const t = useT();
  const tp = t.projects;
  const isProjectViewed = isViewed(project.key);
  const videoDemo =
    'videoDemo' in project && typeof project.videoDemo === 'string' ? project.videoDemo : undefined;
  const isDS = project.category === 'data-science';
  const categoryName = isDS ? t.category.ds : t.category.da;

  return (
    <article
      onPointerMove={onPointerMove}
      className={`rpg-card-sheen lift-on-hover relative flex h-full cursor-pointer flex-col overflow-hidden has-[.card-open:focus-visible]:outline has-[.card-open:focus-visible]:outline-2 has-[.card-open:focus-visible]:outline-offset-2 has-[.card-open:focus-visible]:outline-[var(--rpg-focus)] ${
        featured ? 'rpg-window-gilded md:flex-row' : 'rpg-window'
      }`}
    >
      {/* Project screenshot */}
      <div
        className={`card-media relative shrink-0 overflow-hidden bg-[#0e0b1a] ${
          featured
            ? 'h-56 w-full border-b border-[var(--rpg-border)] md:h-auto md:w-[360px] md:border-b-0 md:border-r'
            : 'h-48 w-full border-b border-[var(--rpg-border)]'
        }`}
      >
        <ProjectImage
          src={project.image}
          alt=""
          width={640}
          height={400}
          className="h-full w-full object-cover"
        />

        <div className="absolute right-2.5 top-2.5 z-10 flex items-center gap-1.5">
          {featured && (
            <span className="rounded-md border border-[var(--rpg-gold-border)] bg-[#0e0b1a]/90 px-2 py-0.5 font-micro text-[9px] uppercase text-[#f5a3c7]">
              {tp.featuredBadge}
            </span>
          )}
          <RetroNotificationBadge isVisible={isLoaded && !isProjectViewed} size="sm" />
        </div>

        {project.collaboration && (
          <div className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1.5 rounded-lg border border-[var(--rpg-gold-border)] bg-[#0e0b1a]/92 px-2.5 py-1 text-[#f4eefa]">
            {project.collaborationLogo && (
              <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-[#ffffff] p-0.5">
                <Image
                  src={project.collaborationLogo}
                  alt=""
                  width={16}
                  height={16}
                  className="h-full w-full object-contain"
                />
              </span>
            )}
            <span className="text-[11px] font-semibold">
              {project.collaboration.includes('BRIN') ? tp.brinAlliance : project.collaboration}
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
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
          {/* Its ::after covers the whole card, so a click anywhere opens the details */}
          <button
            type="button"
            data-project-card={project.key}
            onClick={() => onOpen(project.key)}
            className="card-open text-left after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </button>
        </h3>

        <p
          className={`mt-2 text-sm leading-relaxed text-[var(--rpg-ink-soft)] ${
            featured ? 'line-clamp-4' : 'line-clamp-3'
          }`}
        >
          {project.description}
        </p>

        {/* Tech tags */}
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
            <span className="rounded-lg border border-[var(--rpg-border)] px-2 py-0.5 font-code text-[11px] text-[var(--rpg-ink-soft)]">
              +{project.skills.length - (featured ? 6 : 4)}
            </span>
          )}
        </div>

        {(project.link && !project.link.includes('github.com')) || videoDemo ? (
          <div className="relative z-[2] mt-auto flex flex-wrap items-center gap-2 pt-5">
            {project.link && !project.link.includes('github.com') && (
              <Button asChild variant="outline" size="sm">
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tp.liveDemo}</span>
                </a>
              </Button>
            )}

            {videoDemo && (
              <Button asChild variant="outline" size="sm">
                <a href={videoDemo} target="_blank" rel="noopener noreferrer">
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tp.video}</span>
                </a>
              </Button>
            )}
          </div>
        ) : (
          <div className="mt-auto flex items-center gap-1.5 pt-5 font-code text-[11px] text-[var(--rpg-ink-soft)]">
            <span>{tp.viewDetails}</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
        )}
      </div>
    </article>
  );
}

interface ProjectDialogProps {
  projects: ResolvedProject[];
  openKey: string | null;
  onOpenKey: (key: string | null) => void;
}

/** One dialog for every project, with previous/next buttons and ← → keys. */
function ProjectDialog({ projects, openKey, onOpenKey }: ProjectDialogProps) {
  const t = useT();
  const tp = t.projects;
  const contentRef = useRef<HTMLDivElement>(null);
  const index = projects.findIndex((p) => p.key === openKey);
  const total = projects.length;
  // Keep showing the last project while the dialog animates closed
  const lastProject = useRef<ResolvedProject | null>(null);
  if (index >= 0) lastProject.current = projects[index];
  const project = lastProject.current;

  const go = (step: -1 | 1) => {
    if (index < 0 || total < 2) return;
    onOpenKey(projects[(index + step + total) % total].key);
  };

  // Start each project at the top of the dialog
  useEffect(() => {
    contentRef.current?.scrollTo({ top: 0 });
  }, [openKey]);

  if (!project) return null;

  const videoDemo =
    'videoDemo' in project && typeof project.videoDemo === 'string' ? project.videoDemo : undefined;
  const isDS = project.category === 'data-science';
  const categoryName = isDS ? t.category.ds : t.category.da;

  return (
    <Dialog open={index >= 0} onOpenChange={(open) => !open && onOpenKey(null)}>
      <DialogContent
        ref={contentRef}
        className="max-w-3xl"
        onKeyDown={(e) => {
          if (e.altKey || e.ctrlKey || e.metaKey) return;
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            go(-1);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            go(1);
          }
        }}
      >
        {/* Previous / next */}
        <div className="flex items-center gap-2 pr-12">
          <Button type="button" variant="outline" size="sm" onClick={() => go(-1)} aria-label={tp.prev} disabled={total < 2}>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </Button>
          <span className="min-w-[3.5rem] text-center font-code text-xs text-[var(--rpg-ink-soft)]" aria-live="polite">
            <span className="sr-only">{tp.position(index + 1, total)}</span>
            <span aria-hidden="true">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </span>
          <Button type="button" variant="outline" size="sm" onClick={() => go(1)} aria-label={tp.next} disabled={total < 2}>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <span className="ml-1 hidden font-code text-[11px] text-[var(--rpg-ink-soft)] sm:inline">{tp.keyHint}</span>
        </div>

        <FadeSwap swapKey={project.key} from={{ opacity: 0, y: 8 }} className="grid gap-4">
        <DialogHeader className="space-y-3 pr-0">
          <div className="relative overflow-hidden rounded-lg border border-[var(--rpg-border)] bg-[#0e0b1a]">
            <ProjectImage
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
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--rpg-gold-border)] bg-[#ffffff] p-1">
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
                {tp.partnerLabel}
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
              <strong className="text-[var(--rpg-ink)]">{tp.year}</strong> {project.year}
            </span>
          </div>
          <div className="flex items-start gap-1.5">
            <Users className="h-4 w-4 shrink-0 text-[var(--rpg-gold)]" aria-hidden="true" />
            <span>
              <strong className="text-[var(--rpg-ink)]">{tp.collaborators}</strong>{' '}
              {project.collaborators.join(', ')}
            </span>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[var(--rpg-ink-soft)]">{project.description}</p>

        <div className="rpg-slot grid gap-5 p-4 md:grid-cols-2">
          <div>
            <h4 className="mb-2 font-micro text-[10px] uppercase tracking-wider text-[var(--rpg-gold)]">
              {tp.keyFeatures}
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
                {tp.techStack}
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
                {tp.focus}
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
                      ? tp.sourceCode
                      : tp.openLiveApp}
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
                      ? tp.sourceCode
                      : project.relatedUrl1.includes('youtu')
                      ? tp.watchDemo
                      : tp.relatedLink}
                  </span>
                </a>
              </Button>
            )}

            {videoDemo && (
              <Button asChild size="sm" variant="emerald">
                <a href={videoDemo} target="_blank" rel="noopener noreferrer">
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tp.watchDemo}</span>
                </a>
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => go(-1)} disabled={total < 2}>
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">{tp.prev}</span>
            </Button>
            <Button type="button" size="sm" onClick={() => go(1)} disabled={total < 2}>
              <span className="sr-only sm:not-sr-only">{tp.next}</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
        </FadeSwap>
      </DialogContent>
    </Dialog>
  );
}
