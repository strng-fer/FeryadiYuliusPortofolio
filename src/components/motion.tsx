"use client";

import { useEffect, useRef, useState, type KeyboardEventHandler, type ReactNode } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from 'framer-motion';

// One easing curve for the whole site: quick start, soft landing.
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Honors the OS "reduce motion" setting for every framer-motion animation below it. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE_OUT } },
};

/** Fades and lifts its content in once, the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.55, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Container that reveals its <StaggerItem> children one after another. */
export function Stagger({
  children,
  className,
  step = 0.06,
  onMount = false,
  as = 'div',
  onKeyDown,
}: {
  children: ReactNode;
  className?: string;
  step?: number;
  onKeyDown?: KeyboardEventHandler<HTMLElement>;
  /** Play on first render instead of on scroll (used in the hero). */
  onMount?: boolean;
  as?: 'div' | 'dl' | 'ul';
}) {
  const Comp = as === 'dl' ? motion.dl : as === 'ul' ? motion.ul : motion.div;
  const trigger = onMount
    ? { animate: 'visible' as const }
    : { whileInView: 'visible' as const, viewport: { once: true, margin: '0px 0px -60px 0px' } };

  return (
    <Comp
      className={className}
      onKeyDown={onKeyDown}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: step } } }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li';
}) {
  const Comp = as === 'li' ? motion.li : motion.div;
  return (
    <Comp className={className} variants={revealVariants}>
      {children}
    </Comp>
  );
}

/**
 * Replays a short entrance whenever `swapKey` changes (tab panels, detail panes).
 * No exit phase, so the container never collapses between the old and new content.
 */
export function FadeSwap({
  swapKey,
  children,
  className,
  from = { opacity: 0, y: 8 },
}: {
  swapKey: string | number;
  children: ReactNode;
  className?: string;
  from?: { opacity?: number; y?: number; x?: number; scale?: number };
}) {
  return (
    <motion.div
      key={swapKey}
      className={className}
      initial={from}
      animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      transition={{ duration: 0.32, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/** Background that slides between the active buttons of a tab group. Place inside a `relative` button. */
export function ActivePill({ layoutId, className }: { layoutId: string; className?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      layoutId={layoutId}
      className={className ?? 'absolute -inset-px rounded-lg bg-[var(--rpg-gold-fill)]'}
      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
    />
  );
}

/**
 * Counts from 0 to `value` once it scrolls into view.
 * Screen readers get the final value straight away; the moving digits are hidden from them.
 */
export function CountUp({ value, duration = 1.1 }: { value: number | string; duration?: number }) {
  const target = typeof value === 'number' ? value : parseFloat(value);
  const decimals = typeof value === 'string' && value.includes('.') ? value.split('.')[1].length : 0;
  const finalText = Number.isNaN(target) ? String(value) : target.toFixed(decimals);

  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(Number.isNaN(target) ? finalText : (0).toFixed(decimals));

  useEffect(() => {
    if (!inView || Number.isNaN(target)) return;
    if (reduceMotion) {
      setDisplay(finalText);
      return;
    }
    const controls = animate(0, target, {
      duration,
      ease: EASE_OUT,
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, target, decimals, duration, finalText]);

  return (
    <span ref={ref}>
      <span className="sr-only">{finalText}</span>
      <span aria-hidden="true" className="tabular-nums">
        {display}
      </span>
    </span>
  );
}

export { AnimatePresence, motion };

/**
 * Drives a typewriter across several text segments.
 * `pauseAfter` holds character counts where typing stops briefly (e.g. at a line break).
 * With reduced motion the full text shows at once.
 */
export function useTypewriter(
  total: number,
  { startDelay = 450, speed = 55, pauseAfter = [] as number[], pauseMs = 380 } = {}
) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const pauseKey = pauseAfter.join(',');

  useEffect(() => {
    if (reduceMotion) {
      setCount(total);
      return;
    }
    setCount(0);
    let current = 0;
    let timer: ReturnType<typeof setTimeout>;
    const pauses = new Set(pauseKey ? pauseKey.split(',').map(Number) : []);
    const tick = () => {
      current += 1;
      setCount(current);
      if (current < total) timer = setTimeout(tick, pauses.has(current) ? pauseMs : speed);
    };
    timer = setTimeout(tick, startDelay);
    return () => clearTimeout(timer);
  }, [total, startDelay, speed, pauseKey, pauseMs, reduceMotion]);

  return { count, done: count >= total, animated: !reduceMotion };
}

/**
 * One segment of typewriter text. Untyped characters stay in the layout but invisible,
 * so the heading keeps its final size and line breaks from the first frame.
 */
export function TypedSegment({
  text,
  start,
  count,
  caret = false,
}: {
  text: string;
  /** Character offset of this segment within the whole typed string. */
  start: number;
  count: number;
  /** Whether this segment may hold the caret. */
  caret?: boolean;
}) {
  const shown = Math.max(0, Math.min(text.length, count - start));
  // Segments are contiguous, so the caret sits in the segment whose range (start, end] holds `count`.
  const hasCaret = caret && (count > start || start === 0) && count <= start + text.length;

  return (
    <>
      {text.slice(0, shown)}
      {hasCaret && <TypingCaret />}
      <span className="invisible">{text.slice(shown)}</span>
    </>
  );
}

/** Zero-width caret, so the text never shifts. Blinks while the text is at rest. */
export function TypingCaret({ blink = false }: { blink?: boolean }) {
  return (
    <span aria-hidden="true" className="typing-caret-anchor">
      <span className={`typing-caret ${blink ? 'typing-caret-blink' : ''}`} />
    </span>
  );
}

export type TypeLoopPhase = 'typing' | 'holding' | 'deleting';

/**
 * Types a phrase, holds it, deletes it, and moves to the next one, forever.
 * Takes phrase lengths only; the caller renders the characters.
 * With reduced motion the phrases swap whole, without typing.
 */
export function useTypeLoop(
  lengths: number[],
  { enabled = true, typeSpeed = 60, deleteSpeed = 30, holdMs = 2200, gapMs = 400 } = {}
) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<TypeLoopPhase>('typing');
  const lengthsKey = lengths.join(',');

  useEffect(() => {
    if (!enabled) return;
    const lens = lengthsKey.split(',').map(Number);
    let timer: ReturnType<typeof setTimeout>;
    let i = 0;
    let c = 0;

    setIndex(0);

    if (reduceMotion) {
      setCount(lens[0]);
      setPhase('holding');
      const swap = () => {
        i = (i + 1) % lens.length;
        setIndex(i);
        setCount(lens[i]);
        timer = setTimeout(swap, holdMs + 1200);
      };
      timer = setTimeout(swap, holdMs + 1200);
      return () => clearTimeout(timer);
    }

    const type = () => {
      c += 1;
      setCount(c);
      if (c < lens[i]) {
        timer = setTimeout(type, typeSpeed);
      } else {
        setPhase('holding');
        timer = setTimeout(erase, holdMs);
      }
    };
    const erase = () => {
      setPhase('deleting');
      c -= 1;
      setCount(c);
      if (c > 0) {
        timer = setTimeout(erase, deleteSpeed);
      } else {
        i = (i + 1) % lens.length;
        setIndex(i);
        setPhase('typing');
        timer = setTimeout(type, gapMs);
      }
    };

    setCount(0);
    setPhase('typing');
    timer = setTimeout(type, gapMs);
    return () => clearTimeout(timer);
  }, [enabled, lengthsKey, reduceMotion, typeSpeed, deleteSpeed, holdMs, gapMs]);

  return { index, count, phase, animated: !reduceMotion };
}
