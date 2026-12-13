# Portfolio Design System: Paper & Ink, multi-hue

Dial: ENERGY 3 / RHYTHM 3 / MOTION 2

Direction: inspired by the layout language of https://archify.si/ (clean editorial product page), then varied: multi-hue palette, aurora glow instead of a single arc, gradient-framed showcase, colored fact cards, per-section color tones. Brand assets and copy from that site are not reused.

Section tones cycle by index (`SectionWrapper`): 01 blue, 02 violet, 03 coral, 04 teal, 05 amber, 06 pink, 07 sky. Each tone sets `--tone` (fills, dots) and `--tone-ink` (text-safe), and recolors the serif accent word.

## 1. Look

- Light "paper" page by default, with a dark "ink" theme on the toggle.
- Centered hero: version-style pill ("Now · AI Engineer at Great Giant Foods"), two-line bold headline with one italic serif accent word in a warm gradient, a mono email box with Copy, a black primary button, an outline secondary button, and a "Works with" tool row.
- A framed browser-style window sits on a warm orange horizon arc and shows the first four projects as tabs.
- A fact strip of real counts sits under the hero.
- Section headers: mono number + label (`01 About`), large tight title on the left, short description on the right.
- Panels are white with hairline borders and a very soft shadow.

## 2. Palette (`--rpg-*` token names kept for compatibility)

| Token | Light | Dark |
|---|---|---|
| bg | `#f5f6f3` | `#07080a` |
| surface | `#ffffff` | `#0c0f13` |
| inset | `#f0f2ee` | `#13171d` |
| ink | `#121417` | `#eef1f3` |
| ink-soft | `#55585c` | `#a4a8ad` |
| accent text (`--rpg-gold`) | `#4338ca` | `#a5b4fc` |
| primary button (`--rpg-gold-fill` / ink) | `#121417` / `#fff` | `#eef1f3` / `#0a0b0d` |
| brand indigo (`--brand`) | `#6366f1` | `#818cf8` |
| violet (`--rpg-lavender`) | `#6d28d9` | `#c4b5fd` |
| teal (`--rpg-emerald`) | `#0f766e` | `#5eead4` |

## 3. Type

- Inter for headings and body (headings 600, tracking around -0.04em).
- Fraunces italic for the single accent word per heading (`.text-accent-serif`), gradient blue, violet, pink, orange (or the section tone).
- JetBrains Mono for numbers, labels, tags and IDs (`font-code`, `font-micro`).

## 4. Motion

Helpers live in `src/components/motion.tsx` (framer-motion). One easing curve, `EASE_OUT` `[0.22, 1, 0.36, 1]`.

- Hero: text block staggers in on load. The name types once, then the role line cycles forever: "Computer Vision & AI Engineer", then "Data Scientist & Data Analyst" (type, hold 2.2s with a blinking caret, delete, next). The showcase window rises in after the text block. Switching a showcase tab slides the active pill and fades in the new screenshot and copy.
- Sections: header and body fade up once when they scroll into view. Lists (education, focus areas, papers, certificates, contacts, key results) stagger in.
- Fact cards count up from 0 the first time they are seen; screen readers get the final value directly.
- Filter tabs (projects, skills, experience): the active background slides between buttons. Project cards animate into their new grid slots on filter change; skill and role detail panes fade in on selection.
- Hover: cards lift 3px, project screenshots zoom 4.5%, direction arrows nudge 2px. Buttons press to 97%.
- Collaborator cursors (`src/components/collab-cursors.tsx`, one layer over all of `<main>`): six named pointers, all tools the owner uses, loop over real elements marked `data-collab="..."`. They frame an element with selection handles, type and erase a short note in their label, and click. Hero: Claude Code, Antigravity, OpenCode. About and Experience: Codex. Projects and Skills: Kiro. Research, Certificates and Contact: Pi. A cursor only acts on targets near the viewport and slides in from the side when its next target is far away. The Antigravity cursor really switches the showcase tab until the visitor touches the tabs. Decorative only: hidden below 768px and with reduced motion, paused while the browser tab is hidden.
- Every animation plays once per trigger, except the hero role typewriter, which loops at the owner's request. `prefers-reduced-motion` turns transforms off (`MotionConfig reducedMotion="user"` plus CSS overrides).
