"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type SectionCarouselProps = {
  children: ReactNode;
  className?: string;
  ariaLabel: string;
  /** Visible slides at desktop (≥992). Mobile always 1. */
  perViewDesktop?: number;
  perViewTablet?: number;
};

export function SectionCarousel({
  children,
  className = "",
  ariaLabel,
  perViewDesktop = 3,
  perViewTablet = 2,
}: SectionCarouselProps) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const total = slides.length;
  const maxIndex = Math.max(0, total - perView);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w >= 992) setPerView(perViewDesktop);
      else if (w >= 768) setPerView(perViewTablet);
      else setPerView(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [perViewDesktop, perViewTablet]);

  useEffect(() => {
    setIndex((i) => Math.min(i, Math.max(0, total - perView)));
  }, [perView, total]);

  const go = useCallback(
    (dir: -1 | 1) => {
      setIndex((i) => {
        const next = i + dir;
        if (next < 0) return maxIndex;
        if (next > maxIndex) return 0;
        return next;
      });
    },
    [maxIndex],
  );

  const pct = 100 / perView;

  return (
    <div className={`philgen-carousel ${className}`.trim()} aria-label={ariaLabel}>
      <button
        type="button"
        className="philgen-carousel__arrow philgen-carousel__arrow--prev"
        aria-label="Previous"
        onClick={() => go(-1)}
      >
        <i className="fas fa-chevron-left" aria-hidden />
      </button>

      <div className="philgen-carousel__viewport">
        <div
          ref={trackRef}
          className="philgen-carousel__track"
          style={{
            transform: `translateX(-${index * pct}%)`,
          }}
        >
          {slides.map((child, i) => (
            <div
              key={i}
              className="philgen-carousel__slide"
              style={{ flex: `0 0 ${pct}%`, maxWidth: `${pct}%` }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="philgen-carousel__arrow philgen-carousel__arrow--next"
        aria-label="Next"
        onClick={() => go(1)}
      >
        <i className="fas fa-chevron-right" aria-hidden />
      </button>

      {maxIndex > 0 ? (
        <div className="philgen-carousel__dots" role="tablist">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide group ${i + 1}`}
              className={`philgen-carousel__dot${i === index ? " is-active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
