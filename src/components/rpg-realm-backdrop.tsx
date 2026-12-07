"use client";

import { useEffect, useRef } from 'react';

interface RpgRealmBackdropProps {
  enabled: boolean;
}

interface StarPoint {
  id: number;
  x: number;
  y: number;
  size: number;
  tone: 'gold' | 'lavender' | 'emerald';
  opacity: number;
}

const FAR_STARS: StarPoint[] = [
  { id: 1, x: 6, y: 11, size: 2, tone: 'gold', opacity: 0.5 },
  { id: 2, x: 14, y: 27, size: 2, tone: 'lavender', opacity: 0.42 },
  { id: 3, x: 21, y: 8, size: 2, tone: 'emerald', opacity: 0.38 },
  { id: 4, x: 28, y: 45, size: 2, tone: 'gold', opacity: 0.34 },
  { id: 5, x: 36, y: 18, size: 2, tone: 'lavender', opacity: 0.46 },
  { id: 6, x: 44, y: 7, size: 2, tone: 'gold', opacity: 0.42 },
  { id: 7, x: 52, y: 34, size: 2, tone: 'emerald', opacity: 0.34 },
  { id: 8, x: 59, y: 14, size: 2, tone: 'gold', opacity: 0.48 },
  { id: 9, x: 67, y: 29, size: 2, tone: 'lavender', opacity: 0.4 },
  { id: 10, x: 74, y: 9, size: 2, tone: 'gold', opacity: 0.5 },
  { id: 11, x: 82, y: 42, size: 2, tone: 'lavender', opacity: 0.38 },
  { id: 12, x: 90, y: 16, size: 2, tone: 'emerald', opacity: 0.42 },
  { id: 13, x: 94, y: 36, size: 2, tone: 'gold', opacity: 0.36 },
  { id: 14, x: 10, y: 64, size: 2, tone: 'lavender', opacity: 0.44 },
  { id: 15, x: 18, y: 80, size: 2, tone: 'gold', opacity: 0.36 },
  { id: 16, x: 27, y: 56, size: 2, tone: 'emerald', opacity: 0.38 },
  { id: 17, x: 39, y: 73, size: 2, tone: 'gold', opacity: 0.46 },
  { id: 18, x: 48, y: 87, size: 2, tone: 'lavender', opacity: 0.4 },
  { id: 19, x: 58, y: 61, size: 2, tone: 'gold', opacity: 0.34 },
  { id: 20, x: 66, y: 82, size: 2, tone: 'emerald', opacity: 0.4 },
  { id: 21, x: 77, y: 65, size: 2, tone: 'lavender', opacity: 0.42 },
  { id: 22, x: 86, y: 77, size: 2, tone: 'gold', opacity: 0.48 },
  { id: 23, x: 93, y: 59, size: 2, tone: 'lavender', opacity: 0.38 },
  { id: 24, x: 96, y: 86, size: 2, tone: 'gold', opacity: 0.44 },
];

const NEAR_DIAMONDS: StarPoint[] = [
  { id: 101, x: 12, y: 19, size: 4, tone: 'gold', opacity: 0.6 },
  { id: 102, x: 33, y: 31, size: 4, tone: 'lavender', opacity: 0.5 },
  { id: 103, x: 49, y: 12, size: 4, tone: 'gold', opacity: 0.56 },
  { id: 104, x: 69, y: 22, size: 4, tone: 'emerald', opacity: 0.5 },
  { id: 105, x: 85, y: 29, size: 4, tone: 'lavender', opacity: 0.52 },
  { id: 106, x: 23, y: 69, size: 4, tone: 'gold', opacity: 0.54 },
  { id: 107, x: 54, y: 76, size: 4, tone: 'lavender', opacity: 0.48 },
  { id: 108, x: 79, y: 53, size: 4, tone: 'emerald', opacity: 0.52 },
  { id: 109, x: 41, y: 50, size: 4, tone: 'gold', opacity: 0.46 },
  { id: 110, x: 89, y: 83, size: 4, tone: 'gold', opacity: 0.56 },
];

interface TrailNode {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  rgbStr: string;
  outerRgbStr: string;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  kind: 'star' | 'ember' | 'mote';
  phase: number;
}

interface ShockwaveRing {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  maxRadius: number;
  rgbStr: string;
}

interface SpectrumStop {
  primary: readonly [number, number, number];
  secondary: readonly [number, number, number];
}

const REALM_SPECTRUM_STOPS: readonly SpectrumStop[] = [
  { primary: [92, 108, 224], secondary: [160, 178, 250] },
  { primary: [138, 84, 218], secondary: [196, 158, 246] },
  { primary: [212, 78, 148], secondary: [244, 152, 200] },
  { primary: [228, 102, 74], secondary: [250, 168, 134] },
  { primary: [214, 158, 56], secondary: [246, 206, 114] },
  { primary: [134, 184, 68], secondary: [188, 226, 126] },
  { primary: [42, 176, 124], secondary: [108, 224, 174] },
  { primary: [36, 168, 186], secondary: [110, 222, 236] },
  { primary: [64, 136, 224], secondary: [138, 198, 252] },
  { primary: [82, 92, 214], secondary: [152, 166, 246] },
];

function wrapUnit(v: number): number {
  return ((v % 1) + 1) % 1;
}

function lerpNumber(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function sampleSpectrumRgb(
  phase: number,
  channel: 'primary' | 'secondary'
): [number, number, number] {
  const count = REALM_SPECTRUM_STOPS.length;
  const scaled = wrapUnit(phase) * count;
  const idx = Math.floor(scaled) % count;
  const nextIdx = (idx + 1) % count;
  const frac = scaled - Math.floor(scaled);
  const s = frac * frac * (3 - 2 * frac);
  const a = REALM_SPECTRUM_STOPS[idx][channel];
  const b = REALM_SPECTRUM_STOPS[nextIdx][channel];
  return [
    Math.round(lerpNumber(a[0], b[0], s)),
    Math.round(lerpNumber(a[1], b[1], s)),
    Math.round(lerpNumber(a[2], b[2], s)),
  ];
}

function rgbToCss(rgb: readonly [number, number, number]): string {
  return `${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}`;
}

function rgbToHex(rgb: readonly [number, number, number]): string {
  const toHex = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(rgb[0])}${toHex(rgb[1])}${toHex(rgb[2])}`;
}

function blendRgb(
  current: [number, number, number],
  target: readonly [number, number, number],
  factor: number
): number {
  let maxDelta = 0;
  for (let i = 0; i < 3; i++) {
    const diff = target[i] - current[i];
    const absDiff = Math.abs(diff);
    if (absDiff > maxDelta) maxDelta = absDiff;
    current[i] = absDiff < 0.35 ? target[i] : current[i] + diff * factor;
  }
  return maxDelta;
}

function buildSparkPalette(phase: number): string[] {
  return [
    rgbToHex(sampleSpectrumRgb(phase, 'secondary')),
    rgbToHex(sampleSpectrumRgb(phase + 0.09, 'secondary')),
    rgbToHex(sampleSpectrumRgb(phase + 0.24, 'secondary')),
    rgbToHex(sampleSpectrumRgb(phase - 0.06, 'primary')),
    '#fbf7ef',
  ];
}

interface AuraRgbState {
  primary: string;
  secondary: string;
  accent: string;
}

export function RpgRealmBackdrop({ enabled }: RpgRealmBackdropProps) {
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const wispRef = useRef<HTMLDivElement>(null);
  const wispCoreRef = useRef<SVGPathElement>(null);
  const leftWingRef = useRef<SVGPathElement>(null);
  const rightWingRef = useRef<SVGPathElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rgbRef = useRef<AuraRgbState>({
    primary: '214, 158, 56',
    secondary: '246, 206, 114',
    accent: '108, 224, 174',
  });
  const cursorPosRef = useRef({
    x: 0,
    y: 0,
    xRatio: 0.5,
    yRatio: 0.28,
    nx: 0,
    ny: 0,
    visible: false,
  });

  useEffect(() => {
    const bgLayer = bgLayerRef.current;
    const wisp = wispRef.current;
    const wispCore = wispCoreRef.current;
    const leftWing = leftWingRef.current;
    const rightWing = rightWingRef.current;
    const canvas = canvasRef.current;
    if (!bgLayer || !wisp || !canvas) return;

    const targetPrimary: [number, number, number] = [214, 158, 56];
    const targetSecondary: [number, number, number] = [246, 206, 114];
    const targetAccent: [number, number, number] = [108, 224, 174];
    const displayedPrimary: [number, number, number] = [214, 158, 56];
    const displayedSecondary: [number, number, number] = [246, 206, 114];
    const displayedAccent: [number, number, number] = [108, 224, 174];

    const writeAuraToDom = () => {
      const primaryCss = rgbToCss(displayedPrimary);
      const secondaryCss = rgbToCss(displayedSecondary);
      const accentCss = rgbToCss(displayedAccent);
      rgbRef.current.primary = primaryCss;
      rgbRef.current.secondary = secondaryCss;
      rgbRef.current.accent = accentCss;
      bgLayer.style.setProperty('--aura-primary', primaryCss);
      bgLayer.style.setProperty('--aura-secondary', secondaryCss);
      bgLayer.style.setProperty('--aura-accent', accentCss);
      if (wispCore) {
        wispCore.setAttribute('fill', rgbToHex(displayedSecondary));
      }
    };

    const setChannelRgb = (
      dst: [number, number, number],
      src: readonly [number, number, number]
    ) => {
      dst[0] = src[0];
      dst[1] = src[1];
      dst[2] = src[2];
    };

    const updateTargetColors = (phase: number, snap = false) => {
      const p = sampleSpectrumRgb(phase, 'primary');
      const s = sampleSpectrumRgb(phase + 0.09, 'secondary');
      const a = sampleSpectrumRgb(phase + 0.24, 'secondary');
      setChannelRgb(targetPrimary, p);
      setChannelRgb(targetSecondary, s);
      setChannelRgb(targetAccent, a);

      if (snap) {
        setChannelRgb(displayedPrimary, p);
        setChannelRgb(displayedSecondary, s);
        setChannelRgb(displayedAccent, a);
        writeAuraToDom();
      }
    };

    const resetVisuals = () => {
      cursorPosRef.current.visible = false;
      bgLayer.style.setProperty('--cursor-x', '50vw');
      bgLayer.style.setProperty('--cursor-y', '28vh');
      bgLayer.style.setProperty('--px', '0');
      bgLayer.style.setProperty('--py', '0');
      setChannelRgb(displayedPrimary, [214, 158, 56]);
      setChannelRgb(displayedSecondary, [246, 206, 114]);
      setChannelRgb(displayedAccent, [108, 224, 174]);
      writeAuraToDom();
      wisp.style.opacity = '0';
      const c = canvas.getContext('2d');
      if (c) {
        c.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    if (!enabled) {
      resetVisuals();
      return;
    }

    // Session chromatic seed & 2D domain-warp field initialized client-side
    const sessionOffset = Math.random();
    const warpPhaseA = Math.random() * Math.PI * 2;
    const warpPhaseB = Math.random() * Math.PI * 2;
    const warpFreqX = 1.45 + Math.random() * 0.9;
    const warpFreqY = 1.25 + Math.random() * 0.85;
    const driftDir = Math.random() < 0.5 ? 1 : -1;
    const startTimeMs = performance.now();
    let travelShift = 0;
    let currentJumpOffset = 0;
    let targetJumpOffset = 0;
    let currentXRatio = cursorPosRef.current.xRatio;
    let currentYRatio = cursorPosRef.current.yRatio;

    const computePhase = (xRatio: number, yRatio: number, nowMs: number): number => {
      const spatial =
        xRatio * 0.42 +
        yRatio * 0.28 +
        Math.sin((xRatio * warpFreqX + yRatio * 1.15) * Math.PI + warpPhaseA) * 0.14 +
        Math.cos((xRatio * 1.1 - yRatio * warpFreqY) * Math.PI + warpPhaseB) * 0.10;
      const drift = (nowMs - startTimeMs) * 0.000024 * driftDir;
      return wrapUnit(sessionOffset + spatial + drift + travelShift + currentJumpOffset);
    };

    if (cursorPosRef.current.visible) {
      bgLayer.style.setProperty('--cursor-x', `${cursorPosRef.current.x}px`);
      bgLayer.style.setProperty('--cursor-y', `${cursorPosRef.current.y}px`);
      bgLayer.style.setProperty('--px', cursorPosRef.current.nx.toFixed(4));
      bgLayer.style.setProperty('--py', cursorPosRef.current.ny.toFixed(4));
      updateTargetColors(computePhase(currentXRatio, currentYRatio, startTimeMs), true);
    } else {
      bgLayer.style.setProperty('--cursor-x', '50vw');
      bgLayer.style.setProperty('--cursor-y', '28vh');
      bgLayer.style.setProperty('--px', '0');
      bgLayer.style.setProperty('--py', '0');
      updateTargetColors(computePhase(0.5, 0.28, startTimeMs), true);
    }

    const ctx = canvas.getContext('2d');
    let rafId: number | null = null;
    let pointerVisible = false;
    let cursorX = window.innerWidth * 0.5;
    let cursorY = window.innerHeight * 0.3;
    let wispX = cursorX + 24;
    let wispY = cursorY + 18;
    let wispFacing = 1;
    let wispScale = 1;
    let lastTrailX = -999;
    let lastTrailY = -999;
    let lastSparkX = -999;
    let lastSparkY = -999;
    let seq = 0;

    const trail: TrailNode[] = [];
    const particles: SparkParticle[] = [];
    const shockwaves: ShockwaveRing[] = [];

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const drawTrailRibbon = () => {
      if (!ctx || trail.length < 2) return;

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (let i = 1; i < trail.length; i++) {
        const prev = trail[i - 1];
        const curr = trail[i];
        const t = i / trail.length;
        const lifeRatio = Math.min(prev.life / prev.maxLife, curr.life / curr.maxLife);
        const alphaScale = Math.max(0, Math.min(1, lifeRatio));

        // Outer polychromatic magic ribbon
        ctx.strokeStyle = `rgba(${curr.outerRgbStr}, ${(0.28 * t * alphaScale).toFixed(3)})`;
        ctx.lineWidth = Math.max(2, 16 * t * alphaScale);
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.stroke();

        // Mid aura ribbon
        ctx.strokeStyle = `rgba(${curr.rgbStr}, ${(0.52 * t * alphaScale).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.5, 8 * t * alphaScale);
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.stroke();

        // Bright inner core
        ctx.strokeStyle = `rgba(251, 247, 239, ${(0.72 * t * alphaScale).toFixed(3)})`;
        ctx.lineWidth = Math.max(1, 3 * t * alphaScale);
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.stroke();
      }
    };

    const drawOrbitingAura = (timeMs: number) => {
      if (!ctx || !pointerVisible) return;

      const angleBase = timeMs * 0.0032;
      const pulse = 1 + Math.sin(timeMs * 0.006) * 0.12;
      const ringRadius = 22 * pulse;

      // Soft aura ring around pointer
      ctx.strokeStyle = `rgba(${rgbRef.current.secondary}, 0.34)`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cursorX, cursorY, ringRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Inner crisp dashed rune ring
      ctx.save();
      ctx.translate(cursorX, cursorY);
      ctx.rotate(angleBase * 0.65);
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = `rgba(${rgbRef.current.primary}, 0.55)`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 3 orbiting pixel mana motes across split-harmony tones
      for (let m = 0; m < 3; m++) {
        const a = angleBase + (m * Math.PI * 2) / 3;
        const ox = Math.round(cursorX + Math.cos(a) * ringRadius);
        const oy = Math.round(cursorY + Math.sin(a) * ringRadius);
        ctx.fillStyle =
          m === 0
            ? '#fbf7ef'
            : m === 1
            ? `rgba(${rgbRef.current.secondary}, 0.95)`
            : `rgba(${rgbRef.current.accent}, 0.95)`;
        ctx.fillRect(ox - 2, oy - 2, 4, 4);
      }
    };

    const drawShockwaves = () => {
      if (!ctx) return;
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.life -= 1;
        if (sw.life <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
        const progress = 1 - sw.life / sw.maxLife;
        const radius = 8 + progress * sw.maxRadius;
        const alpha = (1 - progress) * 0.72;
        ctx.strokeStyle = `rgba(${sw.rgbStr}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(1, 3.5 * (1 - progress));
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const drawSpark = (p: SparkParticle, timeMs: number) => {
      if (!ctx) return;
      const px = Math.round(p.x);
      const py = Math.round(p.y);
      const ratio = Math.max(0, Math.min(1, p.life / p.maxLife));
      const twinkle = 0.75 + Math.sin(timeMs * 0.02 + p.phase) * 0.25;
      ctx.globalAlpha = ratio * 0.94 * twinkle;
      ctx.fillStyle = p.color;

      if (p.kind === 'star') {
        const arm = Math.max(2, Math.round(p.size * ratio + 1));
        ctx.fillRect(px - arm, py - 1, arm * 2 + 1, 2);
        ctx.fillRect(px - 1, py - arm, 2, arm * 2 + 1);
        ctx.fillStyle = '#fbf7ef';
        ctx.fillRect(px - 1, py - 1, 2, 2);
      } else if (p.kind === 'ember') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1.5, p.size * 0.7);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 3.2, p.y - p.vy * 3.2);
        ctx.stroke();
      } else {
        const s = Math.max(2, Math.round(p.size));
        ctx.fillRect(px - s, py, s * 2, 2);
        ctx.fillRect(px - 1, py - s, 2, s * 2);
      }
    };

    const tick = (timeMs: number) => {
      const jumpDiff = targetJumpOffset - currentJumpOffset;
      if (Math.abs(jumpDiff) > 0.0005) {
        currentJumpOffset += jumpDiff * 0.16;
      } else {
        currentJumpOffset = targetJumpOffset;
      }

      const livePhase = computePhase(currentXRatio, currentYRatio, timeMs);
      updateTargetColors(livePhase, false);
      const maxColorDelta = Math.max(
        blendRgb(displayedPrimary, targetPrimary, 0.14),
        blendRgb(displayedSecondary, targetSecondary, 0.14),
        blendRgb(displayedAccent, targetAccent, 0.14)
      );
      writeAuraToDom();

      // Smooth wisp chase + hover bob + wing flutter
      const bobY = Math.sin(timeMs * 0.0065) * 3.5;
      const targetX = cursorX + 24;
      const targetY = cursorY + 18 + bobY;
      wispX += (targetX - wispX) * 0.16;
      wispY += (targetY - wispY) * 0.16;
      wispScale += (1 - wispScale) * 0.18;

      if (pointerVisible) {
        wisp.style.opacity = '1';
        wisp.style.transform = `translate3d(${wispX.toFixed(1)}px, ${wispY.toFixed(1)}px, 0) scale(${(wispFacing * wispScale).toFixed(3)}, ${wispScale.toFixed(3)})`;
        const flap = Math.sin(timeMs * 0.02) * 1.4;
        if (leftWing) leftWing.setAttribute('transform', `translate(0 ${flap.toFixed(2)})`);
        if (rightWing) rightWing.setAttribute('transform', `translate(0 ${(-flap).toFixed(2)})`);
      } else {
        wisp.style.opacity = '0';
      }

      if (ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].life -= 1;
          if (trail[i].life <= 0) {
            trail.splice(i, 1);
          }
        }
        drawTrailRibbon();
        drawShockwaves();
        drawOrbitingAura(timeMs);

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.kind === 'ember') {
            p.vx *= 0.94;
            p.vy = p.vy * 0.94 + 0.06;
          } else {
            p.vx *= 0.96;
            p.vy *= 0.96;
          }
          p.life -= 1;

          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }
          drawSpark(p, timeMs);
        }
        ctx.globalAlpha = 1;
      }

      const hasActiveFx =
        pointerVisible ||
        trail.length > 0 ||
        particles.length > 0 ||
        shockwaves.length > 0 ||
        maxColorDelta > 0.6 ||
        Math.abs(targetJumpOffset - currentJumpOffset) > 0.002;

      if (hasActiveFx) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const ensureTicking = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const syncPointerVars = (clientX: number, clientY: number) => {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const xRatio = Math.max(0, Math.min(1, clientX / vw));
      const yRatio = Math.max(0, Math.min(1, clientY / vh));
      const nx = (xRatio - 0.5) * 2;
      const ny = (yRatio - 0.5) * 2;

      cursorX = clientX;
      cursorY = clientY;
      currentXRatio = xRatio;
      currentYRatio = yRatio;
      pointerVisible = true;
      cursorPosRef.current = {
        x: clientX,
        y: clientY,
        xRatio,
        yRatio,
        nx,
        ny,
        visible: true,
      };

      bgLayer.style.setProperty('--cursor-x', `${clientX}px`);
      bgLayer.style.setProperty('--cursor-y', `${clientY}px`);
      bgLayer.style.setProperty('--px', nx.toFixed(4));
      bgLayer.style.setProperty('--py', ny.toFixed(4));

      const phase = computePhase(xRatio, yRatio, performance.now());
      updateTargetColors(phase, false);
      return phase;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;

      if (Math.abs(e.clientX - cursorX) > 2) {
        wispFacing = e.clientX >= cursorX ? 1 : -1;
      }

      const vx = e.clientX - cursorX;
      const vy = e.clientY - cursorY;
      travelShift += Math.min(Math.hypot(vx, vy), 50) * 0.00022;
      const phase = syncPointerVars(e.clientX, e.clientY);

      // Push tail ribbon node
      const tdx = e.clientX - lastTrailX;
      const tdy = e.clientY - lastTrailY;
      if (tdx * tdx + tdy * tdy >= 25) {
        lastTrailX = e.clientX;
        lastTrailY = e.clientY;
        if (trail.length >= 24) {
          trail.shift();
        }
        trail.push({
          x: e.clientX,
          y: e.clientY,
          life: 22,
          maxLife: 22,
          rgbStr: rgbRef.current.secondary,
          outerRgbStr: rgbRef.current.accent,
        });
      }

      // Emit varied sparks / percikan
      const sdx = e.clientX - lastSparkX;
      const sdy = e.clientY - lastSparkY;
      if (sdx * sdx + sdy * sdy >= 64) {
        lastSparkX = e.clientX;
        lastSparkY = e.clientY;
        const palette = buildSparkPalette(phase);

        for (let k = 0; k < 3; k++) {
          if (particles.length >= 140) particles.shift();
          seq = (seq + 1) % 12;
          const kind: SparkParticle['kind'] =
            k === 0 ? 'star' : k === 1 ? 'ember' : 'mote';
          const angleJitter = ((seq - 6) / 6) * 1.4;
          const speedBase = kind === 'ember' ? 1.4 : 0.7;

          particles.push({
            x: e.clientX + ((seq % 5) - 2) * 3,
            y: e.clientY + ((seq % 3) - 1) * 3,
            vx: (kind === 'ember' ? -vx * 0.08 : 0) + Math.cos(angleJitter) * speedBase,
            vy: (kind === 'ember' ? -vy * 0.08 - 0.5 : -0.8) + Math.sin(angleJitter) * 0.65,
            size: kind === 'star' ? 4 + (seq % 3) : 2.5 + (seq % 2),
            life: kind === 'ember' ? 26 : 38,
            maxLife: kind === 'ember' ? 26 : 38,
            color: palette[(seq + k) % palette.length],
            kind,
            phase: seq * 0.7,
          });
        }
      }

      ensureTicking();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;

      targetJumpOffset += 0.17 + Math.random() * 0.24;
      syncPointerVars(e.clientX, e.clientY);

      const nextPhase = wrapUnit(
        computePhase(currentXRatio, currentYRatio, performance.now()) +
          (targetJumpOffset - currentJumpOffset)
      );
      updateTargetColors(nextPhase, false);

      const burstSecondary = rgbToCss(sampleSpectrumRgb(nextPhase + 0.09, 'secondary'));
      const burstAccent = rgbToCss(sampleSpectrumRgb(nextPhase + 0.24, 'secondary'));
      const palette = buildSparkPalette(nextPhase);

      wispScale = 1.36;

      shockwaves.push(
        {
          x: e.clientX,
          y: e.clientY,
          life: 24,
          maxLife: 24,
          maxRadius: 62,
          rgbStr: burstSecondary,
        },
        {
          x: e.clientX,
          y: e.clientY,
          life: 18,
          maxLife: 18,
          maxRadius: 38,
          rgbStr: burstAccent,
        }
      );

      const burstCount = 20;
      for (let i = 0; i < burstCount; i++) {
        if (particles.length >= 150) particles.shift();
        const angle = (Math.PI * 2 * i) / burstCount;
        const speed = 1.9 + (i % 4) * 0.95;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: i % 2 === 0 ? 5 : 3,
          life: 32,
          maxLife: 32,
          color: palette[i % palette.length],
          kind: i % 2 === 0 ? 'star' : 'ember',
          phase: i * 0.4,
        });
      }

      ensureTicking();
    };

    const handlePointerLeave = () => {
      pointerVisible = false;
      cursorPosRef.current.visible = false;
      wisp.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('resize', resizeCanvas);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      resetVisuals();
    };
  }, [enabled]);

  return (
    <>
      {/* Layer 1 (z-0): Rich Dynamic Realm Wash + Dual Cursor Spotlight + Parallax Stars */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Dynamic full-realm gradient wash shifting across split-harmony colors */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: enabled ? 1 : 0.25,
            background:
              'radial-gradient(1100px circle at var(--cursor-x, 50vw) var(--cursor-y, 28vh), rgba(var(--aura-primary, 214, 158, 56), 0.28), transparent 66%), linear-gradient(125deg, rgba(var(--aura-primary, 214, 158, 56), 0.24) 0%, transparent 48%, rgba(var(--aura-accent, 108, 224, 174), 0.22) 100%)',
          }}
        />

        {/* Subtle 16-bit cartography grid */}
        <div
          className="absolute inset-0 opacity-[0.05] dark:opacity-[0.075]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(var(--aura-secondary, 246, 206, 114), 0.75) 1px, transparent 1px), linear-gradient(to bottom, rgba(var(--aura-secondary, 246, 206, 114), 0.75) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* Concentrated dual-layer cursor lantern aura */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: enabled ? 1 : 0,
            background:
              'radial-gradient(440px circle at var(--cursor-x, 50vw) var(--cursor-y, 28vh), rgba(var(--aura-secondary, 246, 206, 114), 0.40), rgba(var(--aura-primary, 214, 158, 56), 0.24) 48%, transparent 74%), radial-gradient(880px circle at var(--cursor-x, 50vw) var(--cursor-y, 28vh), rgba(var(--aura-accent, 108, 224, 174), 0.20), transparent 72%)',
          }}
        />

        {/* Far Parallax Star Layer */}
        <div
          className="absolute -inset-6 will-change-transform"
          style={{
            transform: enabled
              ? 'translate3d(calc(var(--px, 0) * -16px), calc(var(--py, 0) * -11px), 0)'
              : 'none',
          }}
        >
          {FAR_STARS.map((star) => (
            <span
              key={star.id}
              className="absolute block"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                backgroundColor:
                  star.tone === 'gold'
                    ? 'var(--rpg-gold)'
                    : star.tone === 'emerald'
                    ? 'var(--rpg-emerald)'
                    : 'var(--rpg-lavender)',
              }}
            />
          ))}
        </div>

        {/* Near Parallax Diamond Layer */}
        <div
          className="absolute -inset-8 will-change-transform"
          style={{
            transform: enabled
              ? 'translate3d(calc(var(--px, 0) * -30px), calc(var(--py, 0) * -20px), 0)'
              : 'none',
          }}
        >
          {NEAR_DIAMONDS.map((star) => (
            <span
              key={star.id}
              className="absolute block rotate-45"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
                backgroundColor:
                  star.tone === 'gold'
                    ? 'var(--rpg-gold)'
                    : star.tone === 'emerald'
                    ? 'var(--rpg-emerald)'
                    : 'var(--rpg-lavender)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Layer 2 (z-[60]): Tapered Magic Comet Tail, Orbiting Halo, Percikan Canvas & Animated Wisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Animated 16-Bit Pixel Lantern Companion Sprite */}
        <div
          ref={wispRef}
          className="fixed left-0 top-0 -ml-3.5 -mt-3.5 opacity-0 transition-opacity duration-200 will-change-transform"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 14 14"
            shapeRendering="crispEdges"
            className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
          >
            {/* Outer dark outline */}
            <path
              d="M5 1h4v1h2v2h1v5h-1v2H9v1H5v-1H3V9H2V4h1V2h2V1z"
              fill="#0b1020"
            />
            {/* Gilded lantern frame */}
            <path
              d="M5 2h4v1h1v1H4V3h1V2zm-1 7h6v1H9v1H5v-1H4V9z"
              fill="#b89352"
            />
            {/* Animated fluttering pixel wings */}
            <path ref={leftWingRef} d="M1 5h2v3H1V5z" fill="#f2eadb" fillOpacity="0.92" />
            <path ref={rightWingRef} d="M11 5h2v3h-2V5z" fill="#f2eadb" fillOpacity="0.92" />
            {/* Reactive crystal core */}
            <path ref={wispCoreRef} d="M4 4h6v5H4V4z" fill="#d4ad63" />
            {/* Pixel highlight */}
            <rect x="5" y="5" width="2" height="2" fill="#fbf7ef" />
          </svg>
        </div>
      </div>
    </>
  );
}
