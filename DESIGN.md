# Portfolio Design System: 16-Bit Pixel Fantasy RPG

Dial: ENERGY 3 / RHYTHM 3 / MOTION 2

## 1. Visual Theme & Atmosphere

This portfolio adopts a modern **16-bit Pixel Fantasy RPG / Retro-Fantasy Adventure** visual language (inspired by modern HD-2D console RPG craftsmanship). Rather than outdated Web 1.0 boxes or noisy retro clutter, the interface pairs authentic pixel-art illustrations (`hero-background.webp`, `feryadi-yulius-avatar.webp`) with clean double-lined dialogue frames, generous spacing, crisp recruiter-readable typography, and responsive cursor-reactive lighting.

- **Core Narrative Metaphor:** Projects are **Quests**, technical tools are **Character Attributes / Skill Trees**, work & teaching history is an **Explorable World Map**, academic papers & copyright are the **Arcane Grimoire**, and verified credentials are **Guild Seals**.
- **Interactive Atmosphere:** Moving the cursor across the realm illuminates a warm muted-gold lantern gradient (`--cursor-x`, `--cursor-y`), gently shifts a deterministic pixel-starfield parallax layer, leaves subtle fading pixel rune sparks on a lightweight `<canvas>`, and casts a soft gilded sheen across hovered Quest & Manuscript frames. An explicit `FX ON / FX OFF` HUD button lets visitors toggle cursor effects at any time, and `prefers-reduced-motion: reduce` disables motion cleanly.

## 2. Verified WCAG AA Color Palette

### Dark Fantasy: Midnight Realm (Default)
- **Canvas (`--rpg-bg`):** `#0b1020` (Midnight Navy; `#f2eadb` = 15.84:1 PASS)
- **RPG Window Surface (`--rpg-surface`):** `#131b31` (Twilight Navy; `#f2eadb` = 14.30:1 PASS; `#c5bfb2` = 9.33:1 PASS)
- **Recessed Inventory Slot (`--rpg-inset`):** `#1a2440` (Slate Indigo; `#f2eadb` = 12.82:1 PASS; `#c5bfb2` = 8.37:1 PASS)
- **Structural & Gilded Borders:** `#2b385c` (`--rpg-border`), `#b89352` (`--rpg-gold-border`)
- **Primary & Secondary Parchment Ink:** `#f2eadb` (`--rpg-ink`), `#c5bfb2` (`--rpg-ink-soft`)
- **Muted Gold Accent (`--rpg-gold`):** `#d4ad63` (8.98:1 on canvas, 8.10:1 on surface; dark ink `#0b1020` on `#d4ad63` button = 8.98:1 PASS)
- **Arcane Lavender (`--rpg-lavender`):** `#b8a4e3` (7.70:1 on surface, 6.90:1 on inset PASS)
- **Realm Emerald (`--rpg-emerald`):** `#56c596` (7.99:1 on surface, 7.17:1 on inset; dark ink `#0b1020` on `#56c596` button = 8.86:1 PASS)

### Light Fantasy: Parchment Tome (Theme Toggle)
- **Canvas (`--rpg-bg`):** `#f4ede0` (Warm Manuscript Parchment; `#1a2238` = 13.56:1 PASS)
- **Vellum Card (`--rpg-surface`):** `#fbf7ef` (Ivory Vellum; `#1a2238` = 14.78:1 PASS; `#474e63` = 7.74:1 PASS)
- **Aged Paper Inset (`--rpg-inset`):** `#e9dfd0` (Aged Inset; `#1a2238` = 11.98:1 PASS; `#474e63` = 6.28:1 PASS)
- **Structural & Gilded Borders:** `#cbbda6` (`--rpg-border`), `#947032` (`--rpg-gold-border`)
- **Primary & Secondary Ink:** `#1a2238` (`--rpg-ink`), `#474e63` (`--rpg-ink-soft`)
- **Antique Gold Accent (`--rpg-gold`):** `#7d5a1a` (5.87:1 on vellum, 5.39:1 on parchment, 4.76:1 on inset PASS); Gold button fill `#c89d4c` with `#131b31` ink = 6.82:1 PASS
- **Mystic Lavender (`--rpg-lavender`):** `#5b4696` (7.12:1 on vellum, 5.77:1 on inset PASS)
- **Forest Emerald (`--rpg-emerald`):** `#186b4c` (6.05:1 on vellum, 4.91:1 on inset; `#fbf7ef` on `#186b4c` badge = 6.05:1 PASS)

## 3. Typography Rules

- **Display & Chapter Headings:** `Cinzel` (`font-display`, weight 600–700) for hero title and section headings, lending crisp fantasy-chronicle authority without hurting scannability.
- **Body & Recruiter Copy:** `Plus Jakarta Sans` (`font-body`, 14px–16px, generous `leading-relaxed`) across project descriptions, deliverables, and navigation.
- **Micro HUD Tags:** `Silkscreen` (`font-micro`, 9px–11px uppercase) reserved strictly for RPG chapter labels, stage numbers (`LVL 01`), and static `NEW` seals.
- **Metrics & IDs:** `IBM Plex Mono` (`font-code`) for years, credential IDs, and Codex discovery counters.

## 4. Layout, Responsive Reflow & Motion

- **3-State Reflow:**
  - Narrow (`< 768px`): Single column, `MENU` folio drawer button (`44x44px` minimum targets), touch-friendly map panning, full-width quest & skill stack.
  - Tablet / Small Laptop (`768px` to `1023px`): 2-column Quest Grid, side-by-side Character & Academic Guilds, responsive Overworld Map track.
  - Desktop (`>= 1024px`): Asymmetric Hero Title Screen (`1.15fr / 0.85fr`), 1 Featured Quest Plate + 3-column Quest Inventory Grid, 2-column Skill Tree + sticky Attribute Codex (`330px`), and 2-column Guild Hall Contact layout.
- **Pixel Rendering Rule:** Apply `.rpg-pixel-art` (`image-rendering: pixelated`) strictly to authentic pixel-art illustrations (`hero-background.webp`, `feryadi-yulius-avatar.webp`); keep project screenshots and SVG logos smoothly rendered.
- **Motion Discipline (MOTION 2):** Pointer-reactive cursor lantern, gentle starfield parallax, card border sheen, and smooth tab/modal transitions with zero infinite pulse/bounce/float loops.
