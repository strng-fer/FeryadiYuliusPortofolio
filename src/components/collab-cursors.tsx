"use client";

import { useEffect, useRef, useState, type RefObject } from 'react';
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
    const onAbort = () => {
      clearTimeout(timer);
      reject(new Aborted());
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    signal.addEventListener('abort', onAbort, { once: true });
  });
}

function settle(controls: AnimationPlaybackControls[], signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const onAbort = () => {
      controls.forEach((c) => c.stop());
      reject(new Aborted());
    };
    if (signal.aborted) return onAbort();
    signal.addEventListener('abort', onAbort, { once: true });
    Promise.all(controls).then(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    });
  });
}

export function CollabCursors({ actors }: { actors: CollabActor[] }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [targets, setTargets] = useState<ReadonlyMap<string, HTMLElement>>(() => new Map());
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(wide.matches && !reduce.matches && !document.hidden);
    update();
    wide.addEventListener('change', update);
    reduce.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      wide.removeEventListener('change', update);
      reduce.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    const root = layerRef.current?.parentElement;
    if (!enabled || !root) return;

    const selector = '[data-collab]';
    let observed = new Set<HTMLElement>();
    const nearby = new Set<HTMLElement>();
    const publish = () => {
      const next = new Map<string, HTMLElement>();
      for (const element of observed) {
        const key = element.dataset.collab;
        if (key && nearby.has(element) && !next.has(key)) next.set(key, element);
      }
      setTargets((prev) =>
        prev.size === next.size && [...next].every(([key, element]) => prev.get(key) === element)
          ? prev
          : next
      );
    };

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, intersectionRect } of entries) {
        const element = target as HTMLElement;
        if (!observed.has(element)) continue;
        if (isIntersecting && intersectionRect.width > 0 && intersectionRect.height > 0) {
          nearby.add(element);
        } else {
          nearby.delete(element);
        }
      }
      publish();
    }, { rootMargin: '120px 0px' });

    const sync = () => {
      const next = new Set(root.querySelectorAll<HTMLElement>(selector));
      for (const element of observed) {
        if (next.has(element)) continue;
        observer.unobserve(element);
        nearby.delete(element);
      }
      for (const element of next) {
        if (!observed.has(element)) observer.observe(element);
      }
      observed = next;
      publish();
    };

    // Tabs, filters and detail panels can replace or rename a target.
    const hasTarget = (node: Node) =>
      node instanceof Element && (node.matches(selector) || node.querySelector(selector) !== null);
    const mutations = new MutationObserver((records) => {
      if (records.some((record) =>
        record.type === 'attributes' ||
        Array.from(record.addedNodes).some(hasTarget) ||
        Array.from(record.removedNodes).some(hasTarget)
      )) sync();
    });
    mutations.observe(root, { subtree: true, childList: true, attributeFilter: ['data-collab'] });
    sync();
    return () => {
      observer.disconnect();
      mutations.disconnect();
      setTargets(new Map());
    };
  }, [enabled]);

  return (
    <div ref={layerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {enabled && actors.map((actor) =>
        actor.script.some((step) => step.type === 'move' && targets.has(step.target)) && (
          <CollabCursor key={actor.name} actor={actor} layerRef={layerRef} targets={targets} />
        )
      )}
    </div>
  );
}

function CollabCursor({
  actor,
  layerRef,
  targets,
}: {
  actor: CollabActor;
  layerRef: RefObject<HTMLDivElement>;
  targets: ReadonlyMap<string, HTMLElement>;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [shown, setShown] = useState(false);
  const [box, setBox] = useState<Box | null>(null);
  const noteRef = useRef<HTMLSpanElement>(null);
  const noteTextRef = useRef<HTMLSpanElement>(null);
  const [pressed, setPressed] = useState(false);
  const [ripple, setRipple] = useState(0);

  // The parent rebuilds the script every render; the loop always reads the latest one.
  const actorRef = useRef(actor);
  actorRef.current = actor;
  const targetsRef = useRef(targets);
  targetsRef.current = targets;

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const ctrl = new AbortController();
    const { signal } = ctrl;
    const noteText = document.createTextNode('');
    noteTextRef.current?.replaceChildren(noteText);

    const getTarget = (key: string) => {
      const element = targetsRef.current.get(key);
      return element?.isConnected && element.dataset.collab === key ? element : null;
    };
    const find = (key: string) => {
      const el = getTarget(key);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return null;
      const l = layer.getBoundingClientRect();
      return { left: r.left - l.left, top: r.top - l.top, width: r.width, height: r.height };
    };

    const writeNote = (text: string | null) => {
      noteText.data = text ?? '';
      if (noteRef.current) noteRef.current.hidden = text === null;
    };

    let typed = '';
    let entered = false;

    const run = async () => {
      await sleep(actorRef.current.startDelay ?? 0, signal);

      for (;;) {
        let currentTarget: string | null = null;
        let acted = false;
        for (const step of actorRef.current.script) {
          if (document.hidden || signal.aborted) return;
          if (step.type !== 'move' && (!currentTarget || !getTarget(currentTarget))) continue;
          switch (step.type) {
            case 'move': {
              currentTarget = null;
              setBox(null);
              writeNote(null);
              const b = find(step.target);
              if (!b) break;
              currentTarget = step.target;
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
              writeNote('');
              for (let i = 1; i <= step.text.length; i++) {
                await sleep(45 + Math.random() * 70, signal);
                if (!currentTarget || !getTarget(currentTarget)) break;
                typed = step.text.slice(0, i);
                writeNote(typed);
              }
              break;
            }
            case 'erase': {
              while (typed.length > 0) {
                await sleep(28, signal);
                if (!currentTarget || !getTarget(currentTarget)) break;
                typed = typed.slice(0, -1);
                writeNote(typed);
              }
              writeNote(null);
              break;
            }
            case 'click': {
              if (step.skip?.()) break;
              setPressed(true);
              setRipple((r) => r + 1);
              await sleep(140, signal);
              if (currentTarget && getTarget(currentTarget) && !document.hidden && !step.skip?.()) step.run?.();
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
  }, [layerRef, x, y]);

  const { color, name } = actor;

  return (
    <>
      {box && (
        <motion.div
          className="absolute left-0 top-0 rounded-[6px] border-[1.5px]"
          style={{ x: box.left, y: box.top, width: box.width, height: box.height, borderColor: color, backgroundColor: `${color}0d` }}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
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
        <div
          className="absolute left-3.5 top-[18px] flex max-w-[240px] flex-col overflow-hidden rounded-md text-[12px] leading-tight text-white shadow-[0_4px_12px_-4px_rgba(0,0,0,0.35)]"
          style={{ backgroundColor: color }}
        >
          <span className="whitespace-nowrap px-2 py-1 font-medium">
            {name}
          </span>
          <span
            ref={noteRef}
            hidden
            className="whitespace-nowrap border-t border-white/25 px-2 py-1 font-code text-[11px]"
          >
            <span ref={noteTextRef} />
            <span className="ml-px inline-block h-[11px] w-px translate-y-[2px] animate-pulse bg-white" />
          </span>
        </div>
      </motion.div>
    </>
  );
}
