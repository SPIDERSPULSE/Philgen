"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PillCta } from "@/components/marketing/pill-cta";
import { homeAvailability } from "@/lib/home-content";
import { heroSlides, siteConfig } from "@/lib/site";

const trustPoints = [
  "Engineer-led delivery",
  `${siteConfig.stats.completedProjects}+ projects completed`,
  "Weekly site proof",
  "Fixed-scope quotes",
] as const;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  const lead = heroSlides[0];

  return (
    <section className="pg-hero" data-header="dark" aria-labelledby="hero-heading">
      <div className="pg-shell">
        <div className="pg-hero__top">
          <h1 id="hero-heading" className="pg-hero__title">
            Turn your dream project into reality
          </h1>
          <div className="pg-hero__aside">
            <p>{lead.body}</p>
            <div className="pg-hero__actions">
              <PillCta href="/contact?intent=quote" tone="accent">
                Build With Us
              </PillCta>
              <Link className="pg-textlink pg-textlink--light" href="/projects">
                View our work
              </Link>
            </div>
          </div>
        </div>

        <div
          className="pg-hero__stage"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {heroSlides.map((slide, i) => (
            <div
              key={slide.image}
              className={`pg-hero__slide${i === index ? " is-active" : ""}`}
              aria-hidden={i !== index}
            >
              <Image
                src={slide.image}
                alt={`${slide.title} — Philgen construction Nairobi`}
                fill
                priority={i === 0}
                sizes="(max-width: 1400px) 100vw, 1400px"
                className="pg-hero__img"
              />
            </div>
          ))}

          <div className="pg-hero__overlay">
            <Link href={homeAvailability.ctaHref} className="pg-hero__avail">
              <span className="pg-hero__dot" aria-hidden />
              <span>
                <strong>{homeAvailability.status}</strong>
                <small>{homeAvailability.reply}</small>
              </span>
            </Link>
            <div className="pg-hero__dots" role="group" aria-label="Hero images">
              {heroSlides.map((slide, i) => (
                <button
                  key={slide.image}
                  type="button"
                  className={i === index ? "is-active" : undefined}
                  aria-label={`Show image ${i + 1} of ${heroSlides.length}`}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          </div>
        </div>

        <ul className="pg-hero__trust">
          {trustPoints.map((point) => (
            <li key={point}>
              <i className="fas fa-check" aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
