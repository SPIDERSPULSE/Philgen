"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/site";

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
            <div className="carousel-caption">
              <p className="animated fadeInRight">{slide.eyebrow}</p>
              <h1 className="animated fadeInLeft">{slide.title}</h1>
              <Link className="btn animated fadeInUp" href="/contact">
                Get A Quote
              </Link>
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
