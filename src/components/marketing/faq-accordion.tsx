"use client";

import Link from "next/link";
import { useState } from "react";
import { PillCta } from "@/components/marketing/pill-cta";
import { faqs, siteConfig } from "@/lib/site";

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="pg-section pg-faq" aria-labelledby="faq-heading">
      <div className="pg-shell pg-faq__layout">
        <div className="pg-faq__intro">
          <h2 id="faq-heading" className="pg-h2">
            Answers before you call
          </h2>
          <p className="pg-lead">
            Not answered here? Tell us the location and scope. {siteConfig.responseTime}
          </p>
          <PillCta href="/contact?intent=quote">Get a free quote</PillCta>
          <div className="pg-faq__links">
            <a className="pg-textlink" href={`tel:${siteConfig.phone.replace(/[\s-]/g, "")}`}>
              {siteConfig.phoneDisplay}
            </a>
            <Link className="pg-textlink" href="/estimator">
              Try the cost estimator
            </Link>
          </div>
        </div>

        <div className="pg-faq__list">
          {faqs.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <div className={`pg-faq__item${isOpen ? " is-open" : ""}`} key={item.q}>
                <h3>
                  <button
                    type="button"
                    className="pg-faq__q"
                    aria-expanded={isOpen}
                    aria-controls={`pg-faq-a-${idx}`}
                    onClick={() => setOpen(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="pg-faq__icon" aria-hidden />
                  </button>
                </h3>
                <div className="pg-faq__a" id={`pg-faq-a-${idx}`} hidden={!isOpen}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
