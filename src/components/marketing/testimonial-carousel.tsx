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

  useEffect(() => {
    if (items.length < 2) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % items.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [items.length]);

  if (items.length === 0) return null;
  const t = items[active];

  return (
    <div className="philgen-testimonial-carousel">
      <div className="philgen-testimonial-carousel__nav">
        {items.map((item, i) => (
          <button
            key={item.name}
            type="button"
            className={`philgen-testimonial-carousel__thumb${i === active ? " is-active" : ""}`}
            aria-label={`Show testimonial from ${item.name}`}
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" />
          </button>
        ))}
      </div>

      <div className="philgen-testimonial-carousel__panel" key={t.name}>
        <i className="fas fa-quote-left philgen-testimonial-carousel__quote-icon" aria-hidden />
        <p className="philgen-testimonial-carousel__quote">{t.quote}</p>
        <h3>{t.name}</h3>
        <h4>{t.role}</h4>
      </div>

      <div className="philgen-testimonial-carousel__arrows">
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={() => setActive((i) => (i - 1 + items.length) % items.length)}
        >
          <i className="fas fa-chevron-left" aria-hidden />
        </button>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={() => setActive((i) => (i + 1) % items.length)}
        >
          <i className="fas fa-chevron-right" aria-hidden />
        </button>
      </div>
    </div>
  );
}
