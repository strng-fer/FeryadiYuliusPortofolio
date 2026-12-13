"use client";

import { useEffect, useRef, useState, type MutableRefObject, type RefObject } from 'react';
import { animate, motion, useMotionValue, type AnimationPlaybackControls } from 'framer-motion';
import { EASE_OUT } from '@/components/motion';

/**
 * Decorative "multiplayer" cursors that wander over real elements of the page:
 * they move to an element, frame it with selection handles, type and erase a short note,
 * and click. Targets are found by `[data-collab="<key>"]` inside the layer's parent.
 *
 * Purely visual: aria-hidden, pointer-events none, hidden on small screens and with
 * reduced motion. A cursor only acts on targets near the viewport, and every cursor
 * pauses while the browser tab is hidden.
 */

type Anchor = { x: number; y: number };

export type CollabStep =
  | { type: 'move'; target: string; anchor?: Anchor }
  | { type: 'select'; target: string }
  | { type: 'deselect' }
  | { type: 'type'; text: string }
  | { type: 'erase' }
  | { type: 'click'; run?: () => void; skip?: () => boolean }
  | { type: 'wait'; ms: number };

export type CollabActor = {
  name: string;
  /** Solid color for the pointer and label. White text sits on it, so keep it dark enough. */
  color: string;
  script: CollabStep[];
  startDelay?: number;
};

type Box = { left: number; top: number; width: number; height: number };

class Aborted extends Error {}

function sleep(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) return reject(new Aborted());
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new Aborted());
      },
      { once: true }
    );
  });
}

function settle(controls: AnimationPlaybackControls[], signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    if (signal.aborted) return reject(new Aborted());
    const onAbort = () => {
      controls.forEach((c) => c.stop());
      reject(new Aborted());
    };
    signal.addEventListener('abort', onAbort, { once: true });
    Promise.all(controls).then(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    });
  });
}

export function CollabCursors({ actors }: { actors: CollabActor[] }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(wide.matches && !reduce.matches);
    update();
    wide.addEventListener('change', update);
    reduce.addEventListener('change', update);
    return () => {
      wide.removeEventListener('change', update);
      reduce.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onVisibility = () => {
      visibleRef.current = document.visibilityState === 'visible';
    };
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [enabled]);

  return (
    <div ref={layerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {enabled &&
        actors.map((actor) => (
          <CollabCursor key={actor.name} actor={actor} layerRef={layerRef} visibleRef={visibleRef} />
        ))}
    </div>
  );
}

function CollabCursor({
  actor,
  layerRef,
  visibleRef,
}: {
  actor: CollabActor;
  layerRef: RefObject<HTMLDivElement>;
  visibleRef: MutableRefObject<boolean>;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [shown, setShown] = useState(false);
  const [box, setBox] = useState<Box | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);
  const [ripple, setRipple] = useState(0);

  // The parent rebuilds the script every render; the loop always reads the latest one.
  const actorRef = useRef(actor);
  actorRef.current = actor;

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const ctrl = new AbortController();
    const { signal } = ctrl;

    const find = (key: string) => {
      const el = layer.parentElement?.querySelector<HTMLElement>(`[data-collab="${key}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return null;
      const l = layer.getBoundingClientRect();
      // Only targets on or near the screen count, so each cursor works where the visitor is reading.
      const margin = 120;
      const onScreen = r.bottom > -margin && r.top < window.innerHeight + margin;
      return { left: r.left - l.left, top: r.top - l.top, width: r.width, height: r.height, onScreen };
    };

    const untilVisible = async () => {
      while (!visibleRef.current) await sleep(400, signal);
    };

    let typed = '';
    let entered = false;

    const run = async () => {
      await sleep(actorRef.current.startDelay ?? 0, signal);

      for (;;) {
        // A move to an off-screen target skips every step up to the next move.
        let skipping = false;
        let acted = false;
        for (const step of actorRef.current.script) {
          await untilVisible();
          if (step.type !== 'move' && skipping) continue;
          switch (step.type) {
            case 'move': {
              const b = find(step.target);
              if (!b || !b.onScreen) {
                skipping = true;
                break;
              }
              skipping = false;
              acted = true;
              const anchor = step.anchor ?? { x: 0.7, y: 0.6 };
              const jitter = () => (Math.random() - 0.5) * 0.12;
              const tx = b.left + b.width * Math.min(0.95, Math.max(0.05, anchor.x + jitter()));
              const ty = b.top + b.height * Math.min(0.9, Math.max(0.1, anchor.y + jitter()));
              // First entrance, or a target far down the page: slide in from the nearest side edge
              // instead of streaking across the whole page.
              if (!entered || Math.abs(ty - y.get()) > window.innerHeight) {
                x.set(tx > layer.clientWidth / 2 ? layer.clientWidth + 40 : -40);
                y.set(ty + 60);
                entered = true;
                setShown(true);
              }
              const dist = Math.hypot(tx - x.get(), ty - y.get());
              const duration = Math.min(1.7, 0.55 + dist / 900);
              // Slightly different timing per axis bends the path into a hand-like arc.
              await settle(
                [
                  animate(x, tx, { duration, ease: [0.45, 0, 0.2, 1] }),
                  animate(y, ty, { duration: duration * 0.82, ease: EASE_OUT }),
                ],
                signal
              );
              break;
            }
            case 'select': {
              const b = find(step.target);
              if (b) setBox({ left: b.left - 6, top: b.top - 6, width: b.width + 12, height: b.height + 12 });
              await sleep(250, signal);
              break;
            }
            case 'deselect':
              setBox(null);
              await sleep(200, signal);
              break;
            case 'type': {
              typed = '';
              setNote('');
              for (let i = 1; i <= step.text.length; i++) {
                await sleep(45 + Math.random() * 70, signal);
                typed = step.text.slice(0, i);
                setNote(typed);
              }
              break;
            }
            case 'erase': {
              while (typed.length > 0) {
                await sleep(28, signal);
                typed = typed.slice(0, -1);
                setNote(typed);
              }
              setNote(null);
              break;
            }
            case 'click': {
              if (step.skip?.()) break;
              setPressed(true);
              setRipple((r) => r + 1);
              await sleep(140, signal);
              step.run?.();
              setPressed(false);
              await sleep(180, signal);
              break;
            }
            case 'wait':
              await sleep(step.ms, signal);
              break;
          }
        }
        if (!acted) await sleep(600, signal);
      }
    };

    run().catch((err) => {
      if (!(err instanceof Aborted)) throw err;
    });
    return () => ctrl.abort();
  }, [layerRef, visibleRef, x, y]);

  const { color, name } = actor;

  return (
    <>
      {box && (
        <motion.div
          className="absolute rounded-[6px] border-[1.5px]"
          style={{ borderColor: color, backgroundColor: `${color}0d` }}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1, left: box.left, top: box.top, width: box.width, height: box.height }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
        >
          {(['-left-[4px] -top-[4px]', '-right-[4px] -top-[4px]', '-left-[4px] -bottom-[4px]', '-right-[4px] -bottom-[4px]'] as const).map(
            (pos) => (
              <span
                key={pos}
                className={`absolute h-[7px] w-[7px] rounded-[2px] border-[1.5px] bg-white ${pos}`}
                style={{ borderColor: color }}
              />
            )
          )}
        </motion.div>
      )}

      <motion.div
        className="absolute left-0 top-0"
        style={{ x, y }}
        initial={{ opacity: 0 }}
        animate={{ opacity: shown ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      >
        {ripple > 0 && (
          <motion.span
            key={ripple}
            className="absolute -left-3 -top-3 h-6 w-6 rounded-full border-2"
            style={{ borderColor: color }}
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
          />
        )}
        <motion.svg
          width="20"
          height="22"
          viewBox="0 0 20 22"
          className="absolute -left-[3px] -top-[2px] drop-shadow-[0_2px_3px_rgba(0,0,0,0.25)]"
          animate={{ scale: pressed ? 0.82 : 1 }}
          transition={{ type: 'spring', stiffness: 600, damping: 22 }}
          style={{ originX: 0.15, originY: 0.1 }}
        >
          <path
            d="M3 2 L3 18.5 L7.6 14.4 L10.8 21 L13.6 19.7 L10.5 13.2 L16.6 13.2 Z"
            fill={color}
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </motion.svg>
        <motion.div
          layout
          className="absolute left-3.5 top-[18px] flex max-w-[240px] flex-col overflow-hidden rounded-md text-[12px] leading-tight text-white shadow-[0_4px_12px_-4px_rgba(0,0,0,0.35)]"
          style={{ backgroundColor: color }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
        >
          <motion.span layout="position" className="whitespace-nowrap px-2 py-1 font-medium">
            {name}
          </motion.span>
          {note !== null && (
            <motion.span
              layout="position"
              className="whitespace-nowrap border-t border-white/25 px-2 py-1 font-code text-[11px]"
            >
              {note}
              <span className="ml-px inline-block h-[11px] w-px translate-y-[2px] animate-pulse bg-white" />
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
}
