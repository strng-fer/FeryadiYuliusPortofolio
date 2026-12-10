"use client";

import { useEffect, useRef } from "react";

// Elements that make the cursor grow into a filled lens that inverts what sits beneath it.
const INVERT_TARGETS =
  "a, button, [role='button'], [data-cursor='invert'], h1, h2, h3, h4, p, li, label, summary, img, svg, code, .rpg-slot, .tone-chip";
// Elements where the native text caret should stay and the custom cursor steps aside.
const NATIVE_TARGETS = "input, textarea, select, [contenteditable='true'], [data-cursor='native']";

// Tail: a tapered white stroke that starts at the center dot's width and shrinks over TAIL_MS,
// plus a few fine specks. Drawn white on a mix-blend-mode: difference canvas, like the ring and dot.
const TAIL_MS = 260;
const TAIL_HEAD_WIDTH = 6;
const MAX_SPECKS = 40;

type Point = { x: number; y: number; t: number };
type Speck = { x: number; y: number; vx: number; vy: number; life: number; size: number };

export function AdaptiveCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = rootRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !ring || !dot || !canvas || !ctx) return;

    const html = document.documentElement;
    html.classList.add("has-adaptive-cursor");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...target };
    const last = { ...target };
    const points: Point[] = [];
    const specks: Speck[] = [];
    let frame = 0;
    let visible = false;

    const setState = (el: Element | null) => {
      const native = !!el?.closest(NATIVE_TARGETS);
      const invert = !native && !!el?.closest(INVERT_TARGETS);
      root.dataset.state = native ? "native" : invert ? "invert" : "idle";
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      if (!visible) {
        visible = true;
        ringPos.x = last.x = e.clientX;
        ringPos.y = last.y = e.clientY;
        root.dataset.visible = "true";
      }
      setState(e.target as Element);

      if (root.dataset.state !== "native") {
        points.push({ x: e.clientX, y: e.clientY, t: performance.now() });
        const speed = Math.hypot(e.clientX - last.x, e.clientY - last.y);
        if (speed > 8 && specks.length < MAX_SPECKS && Math.random() < 0.5) {
          const angle = Math.random() * Math.PI * 2;
          specks.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(angle) * 0.35,
            vy: Math.sin(angle) * 0.35,
            life: 1,
            size: 0.8 + Math.random() * 0.9,
          });
        }
      }
      last.x = e.clientX;
      last.y = e.clientY;
    };

    const onDown = () => (root.dataset.pressed = "true");
    const onUp = () => (root.dataset.pressed = "false");
    const onLeave = () => {
      visible = false;
      root.dataset.visible = "false";
      points.length = 0;
    };

    const drawTail = (now: number) => {
      while (points.length && now - points[0].t > TAIL_MS) points.shift();
      if (points.length < 2) return;

      ctx.strokeStyle = "#fff";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        // 0 at the oldest point, 1 at the cursor; eased so the tail thins quickly.
        const k = 1 - (now - b.t) / TAIL_MS;
        if (k <= 0) continue;
        ctx.lineWidth = TAIL_HEAD_WIDTH * k * k;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    };

    const drawSpecks = () => {
      ctx.fillStyle = "#fff";
      for (let i = specks.length - 1; i >= 0; i--) {
        const s = specks[i];
        s.life -= 0.022;
        if (s.life <= 0) {
          specks.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        ctx.globalAlpha = s.life;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const ease = reduceMotion ? 1 : 0.18;
      ringPos.x += (target.x - ringPos.x) * ease;
      ringPos.y += (target.y - ringPos.y) * ease;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      drawTail(now);
      drawSpecks();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("resize", resize);
    html.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", resize);
      html.removeEventListener("pointerleave", onLeave);
      html.classList.remove("has-adaptive-cursor");
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="adaptive-cursor" data-state="idle" data-visible="false">
      <canvas ref={canvasRef} className="adaptive-cursor__trail" />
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
