import type { KeyboardEvent } from 'react';

type ArrowNavOptions = {
  /** Items to move between, looked up inside the element that has the handler. */
  selector: string;
  /**
   * linear: every arrow moves to the previous/next item in DOM order (tab bars, timelines).
   * grid: Left/Right move in DOM order, Up/Down move to the closest item in the row above/below.
   */
  mode?: 'linear' | 'grid';
  /** Click the item after focusing it (tabs that select on focus). */
  activate?: boolean;
  /** Wrap from the last item to the first and back. */
  loop?: boolean;
};

const PREV = new Set(['ArrowLeft', 'ArrowUp']);
const KEYS = new Set(['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End']);

const center = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height };
};

/** Index of the closest item in the row above (`dir` -1) or below (`dir` 1), or -1. */
function verticalNeighbor(items: HTMLElement[], from: number, dir: -1 | 1): number {
  const c = center(items[from]);
  const tolerance = c.h / 2;
  let best = -1;
  let bestDy = Infinity;
  let bestDx = Infinity;
  items.forEach((el, i) => {
    if (i === from) return;
    const p = center(el);
    const dy = (p.y - c.y) * dir;
    if (dy <= tolerance) return;
    const dx = Math.abs(p.x - c.x);
    // Nearest row first, then nearest column inside that row
    if (dy < bestDy - tolerance || (Math.abs(dy - bestDy) <= tolerance && dx < bestDx)) {
      best = i;
      bestDy = dy;
      bestDx = dx;
    }
  });
  return best;
}

/**
 * Keyboard handler that moves focus between items with the arrow keys (plus Home/End).
 * Returns true when it handled the key.
 */
export function handleArrowNav(e: KeyboardEvent<HTMLElement>, { selector, mode = 'linear', activate = false, loop = false }: ArrowNavOptions): boolean {
  if (!KEYS.has(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return false;

  const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => !(el as HTMLButtonElement).disabled && el.getClientRects().length > 0
  );
  const active = document.activeElement;
  const current = items.findIndex((el) => el === active || el.contains(active));
  if (current < 0) return false;

  let next: number;
  if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = items.length - 1;
  else if (mode === 'grid' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
    next = verticalNeighbor(items, current, e.key === 'ArrowUp' ? -1 : 1);
  } else {
    next = current + (PREV.has(e.key) ? -1 : 1);
    if (loop) next = (next + items.length) % items.length;
  }

  e.preventDefault();
  e.stopPropagation();
  if (next < 0 || next >= items.length || next === current) return true;

  items[next].focus();
  items[next].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  if (activate) items[next].click();
  return true;
}
