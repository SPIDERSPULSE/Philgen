"use client";

import Link from "next/link";
import { useState } from "react";
import { faqs, siteConfig } from "@/lib/site";

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="faqs philgen-home-faq" aria-labelledby="faq-heading">
      <div className="container">
        <div className="philgen-section-label">
          <span>06</span> Before you build
        </div>
        <div className="philgen-home-faq__layout">
          <div className="philgen-home-faq__main">
            <div className="section-header text-left">
              <p>Frequently asked questions</p>
              <h2 id="faq-heading">Answers before you call</h2>
            </div>
            <div className="philgen-home-faq__list">
              {faqs.map((item, idx) => {
                const isOpen = open === idx;
                return (
                  <div className={`philgen-home-faq__item${isOpen ? " is-open" : ""}`} key={item.q}>
                    <button
                      type="button"
                      className="philgen-home-faq__q"
                      aria-expanded={isOpen}
                      onClick={() => setOpen(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <i className={`fas fa-chevron-${isOpen ? "up" : "down"}`} aria-hidden />
                    </button>
                    {isOpen ? <div className="philgen-home-faq__a">{item.a}</div> : null}
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="philgen-home-faq__aside">
            <div className="philgen-home-faq__visual">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/about.jpg"
                alt=""
                className="philgen-home-faq__blend"
              />
            </div>
            <div className="philgen-home-faq__aside-card">
              <p className="philgen-home-faq__aside-eyebrow">Still have questions?</p>
              <h3>Our estimating team is ready to help.</h3>
              <p>
                Not answered here? Tell us the location and scope — we reply within{" "}
                {siteConfig.responseTime.toLowerCase().replace(/\.$/, "")}.
              </p>
              <Link className="btn philgen-home-faq__aside-btn" href="/contact?intent=quote">
                Get a free quote
              </Link>
              <a
                className="philgen-home-faq__aside-link"
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              >
                <i className="fas fa-phone-alt" aria-hidden /> {siteConfig.phoneDisplay}
              </a>
              <Link className="philgen-home-faq__aside-link" href="/estimator">
                <i className="fas fa-calculator" aria-hidden /> Try the cost estimator
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
