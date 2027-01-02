"use client";

import Link from "next/link";
import { useState } from "react";
import { coreServices } from "@/lib/site";

const FEATURED = [
  { slug: "construction", label: "Construction & Renovation", icon: "fa-home" },
  { slug: "design", label: "Architectural Design", icon: "fa-drafting-compass" },
  { slug: "drawings", label: "Project Drawings", icon: "fa-pencil-ruler" },
  { slug: "supervision", label: "Site Supervision", icon: "fa-hard-hat" },
  { slug: "project-management", label: "Project Management", icon: "fa-clipboard-list" },
  { slug: "finishing", label: "Interior Finishing", icon: "fa-paint-roller" },
  { slug: "civil", label: "Civil Engineering", icon: "fa-layer-group" },
] as const;

const items = FEATURED.flatMap((f) => {
  const service = coreServices.find((s) => s.slug === f.slug);
  return service ? [{ ...f, service }] : [];
});

export function ServicesAccordion() {
  const [active, setActive] = useState(0);

  return (
    <div className="pg-acc">
      {items.map((item, i) => {
        const isOpen = i === active;
        const panelId = `pg-acc-panel-${item.slug}`;
        return (
          <article
            key={item.slug}
            className={`pg-acc__item${isOpen ? " is-open" : ""}`}
            onMouseEnter={() => {
              if (window.matchMedia("(hover: hover) and (min-width: 992px)").matches) {
                setActive(i);
              }
            }}
          >
            <div className="pg-acc__media" id={panelId} aria-hidden={!isOpen}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.service.image} alt={item.service.title} loading="lazy" />
              <div className="pg-acc__caption">
                <p>{item.service.description}</p>
                <Link href={`/services/${item.slug}`} tabIndex={isOpen ? 0 : -1}>
                  Explore service <i className="fas fa-arrow-right" aria-hidden />
                </Link>
              </div>
            </div>
            <h3 className="pg-acc__heading">
              <button
                type="button"
                className="pg-acc__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setActive(i)}
              >
                <i className={`fas ${item.icon} pg-acc__icon`} aria-hidden />
                <span className="pg-acc__label">{item.label}</span>
              </button>
            </h3>
          </article>
        );
      })}
    </div>
  );
}
