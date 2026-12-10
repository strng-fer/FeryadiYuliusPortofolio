"use client";

import { useEffect, useRef } from "react";

// Elements that make the cursor grow into a filled lens that inverts what sits beneath it.
const INVERT_TARGETS =
  "a, button, [role='button'], [data-cursor='invert'], h1, h2, h3, h4, p, li, label, summary, img, svg, code, .rpg-slot, .tone-chip";
// Elements where the native text caret should stay and the custom cursor steps aside.
const NATIVE_TARGETS = "input, textarea, select, [contenteditable='true'], [data-cursor='native']";

// Glyph particles: digits, symbols, CJK, Hangul, emoji, and math marks thrown off the cursor.
const GLYPHS = [
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "#", "$", "%", "@", "&", "*", "(", ")", "!", "?", "+", "=", "/", "^", "~", "<", ">",
  "∑", "π", "∞", "λ", "Δ", "→", "◆", "●", "■", "★",
  "日", "本", "語", "未", "来", "夢", "光", "風", "火", "水",
  "龍", "道", "愛", "空", "力",
  "ア", "カ", "ン", "ワ", "キ", "ラ", "ツ", "ヨ", "ナ",
  "가", "한", "글", "꿈", "빛", "별",
  "✨", "🔥", "⚡", "💫", "🚀", "🌸", "⭐", "🎯",
];
const GLYPH_SIZES = [14, 18, 22, 26];

// Everything is a fixed pool of DOM nodes moved only with transform/opacity, so the GPU
// composites them without repainting the page. No full-screen canvas.
const GLYPH_POOL = 24;
const TAIL_DOTS = 12;
const TAIL_HEAD = 10;
const SPAWN_INTERVAL_MS = 45;

type Glyph = {
  el: HTMLSpanElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  spin: number;
  life: number;
  decay: number;
  alive: boolean;
};

export function AdaptiveCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const tailRef = useRef<HTMLDivElement>(null);
  const glyphRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const tailHost = tailRef.current;
    const glyphHost = glyphRef.current;
    if (!root || !ring || !dot || !tailHost || !glyphHost) return;

    const html = document.documentElement;
    html.classList.add("has-adaptive-cursor");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    const last = { ...target };

    // Tail: a chain of dots, each easing toward the one ahead, shrinking toward the end.
    const tail = Array.from(tailHost.children as HTMLCollectionOf<HTMLElement>).map((el, i) => {
      const scale = 1 - i / TAIL_DOTS;
      el.style.width = el.style.height = `${TAIL_HEAD}px`;
      el.style.margin = `${-TAIL_HEAD / 2}px 0 0 ${-TAIL_HEAD / 2}px`;
      return { el, x: target.x, y: target.y, scale };
    });

    const glyphs: Glyph[] = Array.from(glyphHost.children as HTMLCollectionOf<HTMLSpanElement>).map((el) => ({
      el,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: 0,
      spin: 0,
      life: 0,
      decay: 0,
      alive: false,
    }));
    let nextGlyph = 0;

    let frame = 0;
    let running = false;
    let visible = false;
    let lastSpawn = 0;
    let lastTarget: Element | null = null;

    const setState = (el: Element | null) => {
      // Pointer moves fire far more often than the hovered element changes.
      if (el === lastTarget) return;
      lastTarget = el;
      const native = !!el?.closest(NATIVE_TARGETS);
      const invert = !native && !!el?.closest(INVERT_TARGETS);
      root.dataset.state = native ? "native" : invert ? "invert" : "idle";
    };

    const spawnGlyph = (x: number, y: number, speed: number) => {
      const g = glyphs[nextGlyph];
      nextGlyph = (nextGlyph + 1) % glyphs.length;
      const angle = Math.random() * Math.PI * 2;
      const drift = 0.5 + Math.random() * 1.2 + Math.min(speed, 40) * 0.02;
      g.x = x + (Math.random() - 0.5) * 10;
      g.y = y + (Math.random() - 0.5) * 10;
      g.vx = Math.cos(angle) * drift;
      g.vy = Math.sin(angle) * drift - 0.3;
      g.rot = Math.random() * 360;
      g.spin = (Math.random() - 0.5) * 6;
      g.life = 1;
      g.decay = 0.018 + Math.random() * 0.014;
      g.alive = true;
      // Text and size change only here, at spawn, never inside the animation loop.
      g.el.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      g.el.style.fontSize = `${GLYPH_SIZES[Math.floor(Math.random() * GLYPH_SIZES.length)]}px`;
    };

    const tick = () => {
      let busy = false;

      const ease = reduceMotion ? 1 : 0.18;
      const dx = target.x - ringPos.x;
      const dy = target.y - ringPos.y;
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        ringPos.x += dx * ease;
        ringPos.y += dy * ease;
        ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
        busy = true;
      }

      let leadX = target.x;
      let leadY = target.y;
      for (const t of tail) {
        const tx = leadX - t.x;
        const ty = leadY - t.y;
        if (Math.abs(tx) > 0.1 || Math.abs(ty) > 0.1) {
          t.x += tx * 0.45;
          t.y += ty * 0.45;
          t.el.style.transform = `translate3d(${t.x}px, ${t.y}px, 0) scale(${t.scale})`;
          busy = true;
        }
        leadX = t.x;
        leadY = t.y;
      }

      for (const g of glyphs) {
        if (!g.alive) continue;
        g.life -= g.decay;
        if (g.life <= 0) {
          g.alive = false;
          g.el.style.opacity = "0";
          continue;
        }
        g.x += g.vx;
        g.y += g.vy;
        g.vx *= 0.97;
        g.vy *= 0.97;
        g.rot += g.spin;
        g.el.style.transform = `translate3d(${g.x}px, ${g.y}px, 0) rotate(${g.rot}deg) scale(${0.6 + g.life * 0.4})`;
        g.el.style.opacity = `${Math.min(1, g.life * 1.2)}`;
        busy = true;
      }

      // Sleep when nothing is moving; the next pointermove wakes the loop.
      if (busy) {
        frame = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const wake = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (!visible) {
        visible = true;
        ringPos.x = last.x = e.clientX;
        ringPos.y = last.y = e.clientY;
        for (const t of tail) {
          t.x = e.clientX;
          t.y = e.clientY;
        }
        root.dataset.visible = "true";
      }
      setState(e.target as Element);

      if (root.dataset.state !== "native") {
        const now = performance.now();
        const speed = Math.hypot(e.clientX - last.x, e.clientY - last.y);
        if (speed > 4 && now - lastSpawn > SPAWN_INTERVAL_MS && Math.random() < Math.min(0.9, speed / 25)) {
          spawnGlyph(e.clientX, e.clientY, speed);
          lastSpawn = now;
        }
      }
      last.x = e.clientX;
      last.y = e.clientY;
      wake();
    };

    const onDown = () => (root.dataset.pressed = "true");
    const onUp = () => (root.dataset.pressed = "false");
    const onLeave = () => {
      visible = false;
      root.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    html.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      html.removeEventListener("pointerleave", onLeave);
      html.classList.remove("has-adaptive-cursor");
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="adaptive-cursor" data-state="idle" data-visible="false">
      <div ref={tailRef}>
        {Array.from({ length: TAIL_DOTS }, (_, i) => (
          <div key={i} className="adaptive-cursor__tail" />
        ))}
      </div>
      <div ref={glyphRef}>
        {Array.from({ length: GLYPH_POOL }, (_, i) => (
          <span key={i} className="adaptive-cursor__glyph" />
        ))}
      </div>
      <div ref={ringRef} className="adaptive-cursor__ring">
        <div className="adaptive-cursor__lens" />
        <svg className="adaptive-cursor__hud" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" pathLength="100" />
          <path d="M50 -2v7M50 95v7M-2 50h7M95 50h7" />
        </svg>
      </div>
      <div ref={dotRef} className="adaptive-cursor__dot">
        <svg className="adaptive-cursor__scope" viewBox="0 0 24 24">
          <path d="M12 2v5M12 17v5M2 12h5M17 12h5" />
        </svg>
        <span />
      </div>
    </div>
  );
}
