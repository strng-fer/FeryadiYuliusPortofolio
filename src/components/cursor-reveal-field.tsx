"use client";

import { useEffect, useRef } from "react";

// Full-screen field of scattered particles (symbols, outline shapes, tech logos) tinted with the
// palette gradient. Particles near the cursor fade, shrink, and get pushed outward, then ease back.
//
// Distribution: particles pile up at the screen edges and in the side gutters, and thin out to almost
// nothing over the page's content column (the 1240px container), so they stay off text and cards.
//
// Sizing: every size and distance scales with the viewport (see getMetrics), so the field looks the same
// on a phone, a laptop, and a large monitor. On touch screens a finger press or drag clears the area
// under it, then the particles ease back after the finger lifts.
//
// Performance: particles are indexed in a bucket grid, so the ones near the cursor are found without
// scanning all of them. Each frame only touches those plus the ones easing back (transform/opacity).
const BUCKET = 96;
// Width of the page's main container (max-w-[1240px]).
const CONTENT_WIDTH = 1240;
// Sampling attempts per pixel of screen area.
const ATTEMPT_DENSITY = 1 / 1500;
const CLUSTERS_PER_1000PX = 4;
// How long particles stay cleared after a finger lifts.
const TOUCH_RELEASE_MS = 450;
const TONES = ["--tone-sky", "--tone-violet", "--tone-pink", "--tone-amber"];

const GLYPHS = [
  "0", "1", "7", "#", "$", "%", "@", "&", "*", "{ }", "</>", "=>", "λ", "∑", "π", "∞", "Δ", "√", "≈",
  "日", "語", "夢", "光", "風", "龍", "空", "ア", "カ", "ン", "한", "글", "빛",
];

const SHAPES = [
  '<polygon points="12,3 21,20 3,20" />',
  '<rect x="4" y="4" width="16" height="16" rx="2" />',
  '<circle cx="12" cy="12" r="8" />',
  '<path d="M12 4v16M4 12h16" />',
  '<polygon points="12,2 20.5,7 20.5,17 12,22 3.5,17 3.5,7" />',
  '<polygon points="12,3 21,12 12,21 3,12" />',
  '<path d="M6 6l12 12M18 6L6 18" />',
  '<polygon points="12,3 14.6,9.2 21,9.6 16,13.8 17.6,20.2 12,16.6 6.4,20.2 8,13.8 3,9.6 9.4,9.2" />',
];

const LOGOS = [
  "python", "pytorch", "opencv", "yolo", "huggingface", "docker", "git", "github", "jupyter",
  "kaggle", "colab", "powerbi", "streamlit", "vscode", "r", "notion", "claude",
];

type Kind = "glyph" | "shape" | "logo";

type Metrics = {
  /** Size multiplier for particles and distances; 1 at a 1440px-wide screen. */
  scale: number;
  radius: number;
  push: number;
  clusterSpread: number;
  clusterSize: [number, number];
  minGutter: number;
  feather: number;
  /** Floor density over the content column. */
  contentDensity: number;
};

const MOBILE_MAX = 768;

function getMetrics(w: number): Metrics {
  const mobile = w < MOBILE_MAX;
  const scale = Math.min(1.15, Math.max(0.7, w / 1440));
  return {
    scale,
    radius: mobile ? 110 : 180 * scale,
    push: 30 * scale,
    clusterSpread: (mobile ? 30 : 46) * scale,
    clusterSize: mobile ? [3, 7] : [5, 11],
    // Phone layouts use the full width with ~16px padding, so the "gutter" is just a thin edge band.
    minGutter: mobile ? 22 : 60,
    feather: mobile ? 36 : 120 * scale,
    contentDensity: mobile ? 0 : 0.015,
  };
}
type Particle = { el: HTMLElement; x: number; y: number; kind: Kind; rot: number; rest: string; base: number; scale: number };

// 1 at the screen edge, 0 deep inside the content column. Combines distance to the nearest side,
// distance to the top/bottom, and a soft mask over the centered content container.
function gutterWidth(w: number, m: Metrics): number {
  return Math.max(m.minGutter, (w - Math.min(CONTENT_WIDTH, w)) / 2);
}

function edgeWeight(x: number, y: number, w: number, h: number, m: Metrics): number {
  const sideDist = Math.min(x, w - x);
  const vertDist = Math.min(y, h - y);
  const side = Math.max(0, 1 - sideDist / (gutterWidth(w, m) + m.feather));
  const vert = Math.max(0, 1 - vertDist / (h * 0.22));
  const contentHalf = Math.min(CONTENT_WIDTH, w) / 2;
  const fromCenter = Math.abs(x - w / 2);
  const outside = Math.min(1, Math.max(0, (fromCenter - contentHalf + m.feather) / m.feather));
  return Math.max(side ** 1.6, vert ** 2.2 * (0.1 + 0.9 * outside));
}

function gaussian(): number {
  return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
}

function parseColor(value: string): [number, number, number] {
  const hex = value.trim().replace("#", "");
  if (/^[0-9a-f]{6}$/i.test(hex)) {
    return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  }
  return [139, 92, 246];
}

function gradientAt(stops: [number, number, number][], t: number): string {
  const scaled = Math.min(0.9999, Math.max(0, t)) * (stops.length - 1);
  const i = Math.floor(scaled);
  const f = scaled - i;
  const a = stops[i];
  const b = stops[i + 1];
  return `rgb(${Math.round(a[0] + (b[0] - a[0]) * f)}, ${Math.round(a[1] + (b[1] - a[1]) * f)}, ${Math.round(a[2] + (b[2] - a[2]) * f)})`;
}

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];

function createParticle(scale: number): { el: HTMLElement; kind: Kind } {
  const roll = Math.random();
  const sized = (min: number, range: number) => Math.round((min + Math.random() * range) * scale);
  if (roll < 0.45) {
    const el = document.createElement("span");
    el.className = "reveal-field__item reveal-field__glyph";
    el.textContent = pick(GLYPHS);
    el.style.fontSize = `${sized(12, 10)}px`;
    return { el, kind: "glyph" };
  }
  if (roll < 0.75) {
    const el = document.createElement("span");
    el.className = "reveal-field__item reveal-field__shape";
    const size = sized(12, 10);
    el.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}">${pick(SHAPES)}</svg>`;
    return { el, kind: "shape" };
  }
  const el = document.createElement("img");
  el.className = "reveal-field__item reveal-field__logo";
  el.src = `/logos/${pick(LOGOS)}.svg`;
  el.alt = "";
  el.decoding = "async";
  el.draggable = false;
  const size = sized(16, 8);
  el.width = size;
  el.height = size;
  return { el, kind: "logo" };
}

export function CursorRevealField() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const html = document.documentElement;
    let particles: Particle[] = [];
    let buckets: number[][] = [];
    let cols = 0;
    let rows = 0;
    let affected = new Set<number>();
    let metrics = getMetrics(window.innerWidth);
    let builtW = 0;
    let builtH = 0;
    const pointer = { x: -9999, y: -9999 };
    let frame = 0;
    let pending = false;

    const paint = () => {
      const style = getComputedStyle(html);
      const stops = TONES.map((v) => parseColor(style.getPropertyValue(v)));
      const w = window.innerWidth;
      const h = window.innerHeight;
      for (const p of particles) {
        // Logos keep their own colors; symbols and shapes follow a diagonal palette gradient.
        if (p.kind !== "logo") p.el.style.color = gradientAt(stops, (p.x / w) * 0.6 + (p.y / h) * 0.4);
      }
    };

    const build = () => {
      host.textContent = "";
      affected = new Set();
      const w = window.innerWidth;
      const h = window.innerHeight;
      builtW = w;
      builtH = h;
      const m = (metrics = getMetrics(w));
      cols = Math.ceil(w / BUCKET) + 1;
      rows = Math.ceil(h / BUCKET) + 1;
      buckets = Array.from({ length: cols * rows }, () => []);
      const fragment = document.createDocumentFragment();
      particles = [];

      const add = (x: number, y: number, edge: number) => {
        if (x < -20 || y < -20 || x > w + 20 || y > h + 20) return;
        const { el, kind } = createParticle(m.scale);
        // Particles near the edge are larger and stronger; the few over content are small and faint.
        const scale = 0.75 + edge * 0.6;
        const base = Math.min(1, 0.35 + edge * 0.75);
        const rot = Math.round((Math.random() - 0.5) * 70);
        const rest = `translate(-50%, -50%) rotate(${rot}deg) scale(${scale.toFixed(2)})`;
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.style.transform = rest;
        el.style.opacity = `${base}`;
        fragment.appendChild(el);
        const i = particles.length;
        particles.push({ el, x, y, kind, rot, rest, base, scale });
        const c = Math.min(cols - 1, Math.max(0, Math.floor(x / BUCKET)));
        const r = Math.min(rows - 1, Math.max(0, Math.floor(y / BUCKET)));
        buckets[r * cols + c].push(i);
      };

      // Rejection sampling: each random point survives with a probability that rises toward the edges.
      const attempts = Math.round(w * h * ATTEMPT_DENSITY);
      for (let n = 0; n < attempts; n++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const edge = edgeWeight(x, y, w, h, m);
        if (Math.random() < Math.max(m.contentDensity, edge)) add(x, y, edge);
      }

      // Clumps hugging the left, right, top, and bottom edges.
      const clusters = Math.round(((w + h) / 1000) * CLUSTERS_PER_1000PX);
      for (let n = 0; n < clusters; n++) {
        const side = Math.random();
        const gutter = gutterWidth(w, m);
        let cx: number;
        let cy: number;
        if (side < 0.7) {
          // Left or right gutter, biased toward the outer edge.
          const inset = Math.random() ** 2 * gutter * 0.8;
          cx = Math.random() < 0.5 ? inset : w - inset;
          cy = Math.random() * h;
        } else {
          // Top or bottom strip, kept to the outer thirds so the header and content stay clear.
          cx = Math.random() < 0.5 ? Math.random() * w * 0.3 : w - Math.random() * w * 0.3;
          cy = Math.random() < 0.5 ? Math.random() * 40 : h - Math.random() * 40;
        }
        const [minSize, maxSize] = m.clusterSize;
        const count = minSize + Math.floor(Math.random() * (maxSize - minSize + 1));
        for (let k = 0; k < count; k++) {
          const x = cx + gaussian() * m.clusterSpread;
          const y = cy + gaussian() * m.clusterSpread;
          add(x, y, Math.max(0.5, edgeWeight(x, y, w, h, m)));
        }
      }

      host.appendChild(fragment);
      paint();
    };

    const update = () => {
      pending = false;
      const { radius: RADIUS, push: PUSH } = metrics;
      const next = new Set<number>();
      const c0 = Math.max(0, Math.floor((pointer.x - RADIUS) / BUCKET));
      const c1 = Math.min(cols - 1, Math.floor((pointer.x + RADIUS) / BUCKET));
      const r0 = Math.max(0, Math.floor((pointer.y - RADIUS) / BUCKET));
      const r1 = Math.min(rows - 1, Math.floor((pointer.y + RADIUS) / BUCKET));

      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          for (const i of buckets[r * cols + c]) {
            const p = particles[i];
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist >= RADIUS) continue;
            // 1 at the cursor, 0 at the edge of the radius, smoothed.
            const k = 1 - dist / RADIUS;
            const f = k * k * (3 - 2 * k);
            const nx = dist ? dx / dist : 0;
            const ny = dist ? dy / dist : 0;
            p.el.style.transform = `translate(-50%, -50%) translate3d(${nx * PUSH * f}px, ${ny * PUSH * f}px, 0) rotate(${p.rot + f * 90}deg) scale(${p.scale * (1 - f)})`;
            p.el.style.opacity = `${p.base * (1 - f)}`;
            next.add(i);
          }
        }
      }
      // Particles that just left the radius go back to rest; the CSS transition eases them.
      for (const i of affected) {
        if (next.has(i)) continue;
        const p = particles[i];
        p.el.style.transform = p.rest;
        p.el.style.opacity = `${p.base}`;
      }
      affected = next;
    };

    const schedule = () => {
      if (pending) return;
      pending = true;
      frame = requestAnimationFrame(update);
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      schedule();
    };

    const onLeave = () => {
      pointer.x = pointer.y = -9999;
      schedule();
    };

    // Touch: a press or drag clears the area under the finger; particles return shortly after release.
    let releaseTimer = 0;
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      window.clearTimeout(releaseTimer);
      pointer.x = t.clientX;
      pointer.y = t.clientY;
      schedule();
    };
    const onTouchEnd = () => {
      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(onLeave, TOUCH_RELEASE_MS);
    };

    // Mobile browsers fire resize when the address bar shows or hides while scrolling. Rebuilding then
    // would reshuffle every particle, so only rebuild on a width change or a large height change.
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth !== builtW || Math.abs(window.innerHeight - builtH) > 160) build();
      }, 150);
    };

    build();
    host.dataset.ready = "true";
    const themeObserver = new MutationObserver(paint);
    themeObserver.observe(html, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("resize", onResize);
    html.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(releaseTimer);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      html.removeEventListener("pointerleave", onLeave);
      host.textContent = "";
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className="reveal-field" />;
}
