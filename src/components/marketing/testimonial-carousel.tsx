"use client";

import { useEffect, useState } from "react";

export type TestimonialItem = {
  name: string;
  role: string;
  quote: string;
  image: string;
};

export function TestimonialCarousel({ items }: { items: TestimonialItem[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (items.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % items.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [items.length, paused]);

  if (items.length === 0) return null;
  const t = items[active] ?? items[0]!;

  return (
    <div
      className="pg-testi"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="pg-testi__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={t.image + active} src={t.image} alt="" />
      </div>
      <div className="pg-testi__body">
        <figure key={active} className="pg-testi__figure" aria-live="polite">
          <i className="fas fa-quote-left" aria-hidden />
          <blockquote>{t.quote}</blockquote>
          <figcaption>
            <strong>{t.name}</strong>
            <span>{t.role}</span>
          </figcaption>
        </figure>
        {items.length > 1 ? (
          <div className="pg-testi__controls">
            <div className="pg-testi__dots">
              {items.map((item, i) => (
                <button
                  key={`${item.name}-${i}`}
                  type="button"
                  className={i === active ? "is-active" : undefined}
                  aria-label={`Show testimonial from ${item.name}`}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
            <div className="pg-testi__arrows">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setActive((i) => (i - 1 + items.length) % items.length)}
              >
                <i className="fas fa-arrow-left" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setActive((i) => (i + 1) % items.length)}
              >
                <i className="fas fa-arrow-right" aria-hidden />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
