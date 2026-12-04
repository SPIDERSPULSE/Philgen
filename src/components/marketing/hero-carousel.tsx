"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { homeAvailability } from "@/lib/home-content";
import { heroSlides, siteConfig } from "@/lib/site";

const trustPoints = [
  "Engineer-led delivery",
  `${siteConfig.stats.completedProjects}+ projects completed`,
  "Weekly site proof",
  "Clear fixed-scope quotes",
] as const;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <div id="carousel" className="carousel slide philgen-hero">
      <ol className="carousel-indicators">
        {heroSlides.map((_, i) => (
          <li
            key={i}
            className={i === index ? "active" : ""}
            onClick={() => setIndex(i)}
          />
        ))}
      </ol>
      <div className="carousel-inner">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.image}
            className={`carousel-item${i === index ? " active" : ""}`}
          >
            <div className="philgen-hero__frame">
              <Image
                src={slide.image}
                alt={`${slide.title} — Philgen construction Nairobi`}
                fill
                priority={i === 0}
                sizes="100vw"
                className="philgen-hero__img"
              />
              <div className="philgen-hero__overlay" aria-hidden />
            </div>
            <div className="carousel-caption philgen-hero__caption">
              <div className="philgen-hero__copy">
                <p className="animated fadeInRight philgen-hero__eyebrow">
                  {slide.eyebrow}
                </p>
                <h1 className="animated fadeInLeft philgen-hero__title">
                  {slide.title}
                </h1>
                <p className="animated fadeInUp philgen-hero__body">{slide.body}</p>
                <div className="philgen-hero__avail animated fadeInUp">
                  <span className="philgen-hero__avail-dot" aria-hidden />
                  <div>
                    <strong>{homeAvailability.status}</strong>
                    <span>{homeAvailability.reply}</span>
                  </div>
                  <Link href={homeAvailability.ctaHref}>{homeAvailability.ctaLabel}</Link>
                </div>
                <div className="philgen-hero__actions animated fadeInUp">
                  <Link className="btn philgen-hero__btn philgen-hero__btn--primary" href="/contact">
                    Build With Us
                  </Link>
                  <Link className="btn philgen-hero__btn philgen-hero__btn--ghost" href="/projects">
                    View Our Work
                  </Link>
                </div>
                <ul className="philgen-hero__trust animated fadeInUp">
                  {trustPoints.map((point) => (
                    <li key={point}>
                      <i className="fas fa-check" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
      <a
        className="carousel-control-prev"
        href="#carousel"
        role="button"
        onClick={(e) => {
          e.preventDefault();
          setIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length);
        }}
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="sr-only">Previous</span>
      </a>
      <a
        className="carousel-control-next"
        href="#carousel"
        role="button"
        onClick={(e) => {
          e.preventDefault();
          setIndex((i) => (i + 1) % heroSlides.length);
        }}
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="sr-only">Next</span>
      </a>
    </div>
  );
}
