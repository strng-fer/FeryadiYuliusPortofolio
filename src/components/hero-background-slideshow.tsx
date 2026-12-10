"use client";

import { useEffect, useState } from 'react';

// Focal point (background-position) per slide, picked by eye so the crop centers on the people
// instead of sky, ceilings or floor. Index matches slide-01 ... slide-24.
const FOCUS = [
  '50% 55%', '50% 55%', '55% 70%', '50% 55%', '50% 60%', '50% 65%',
  '50% 60%', '50% 62%', '55% 65%', '60% 70%', '50% 65%', '55% 65%',
  '50% 65%', '50% 50%', '50% 60%', '50% 62%', '50% 70%', '50% 62%',
  '40% 50%', '50% 62%', '50% 60%', '50% 72%', '50% 65%', '55% 60%',
];

const SLIDES = [
  // Original hero illustration (Frieren), kept as the opening slide
  { src: '/images/hero-bg.jpg', position: '65% 30%' },
  ...FOCUS.map((position, i) => ({
    src: `/images/hero-slides/slide-${String(i + 1).padStart(2, '0')}.webp`,
    position,
  })),
];

const INTERVAL_MS = 6000;

/** Crossfading photo slideshow behind the hero. Slides load lazily, one ahead of the visible one. */
export function HeroBackgroundSlideshow() {
  const [index, setIndex] = useState(0);
  // Highest slide index allowed to load; grows as the show advances so all photos aren't fetched up front.
  const [loadedUpTo, setLoadedUpTo] = useState(1);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setLoadedUpTo((n) => Math.max(n, Math.min(index + 1, SLIDES.length - 1)));
  }, [index]);

  return (
    <div aria-hidden="true" className="bg-hero-image pointer-events-none absolute inset-0">
      {SLIDES.map(({ src, position }, i) => (
        <div
          key={src}
          className="hero-slide"
          data-active={i === index}
          style={
            i <= loadedUpTo
              ? { backgroundImage: `url("${src}")`, backgroundPosition: position }
              : { backgroundPosition: position }
          }
        />
      ))}
      <div className="hero-slide-wash" />
    </div>
  );
}
