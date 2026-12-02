"use client";

import { useState } from "react";
import { faqs } from "@/lib/site";

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  const left = faqs.slice(0, Math.ceil(faqs.length / 2));
  const right = faqs.slice(Math.ceil(faqs.length / 2));

  type FaqItem = (typeof faqs)[number];

  function Column({
    items,
    offset,
  }: {
    items: readonly FaqItem[];
    offset: number;
  }) {
    return (
      <div className="col-md-6">
        <div id={`accordion-${offset}`}>
          {items.map((item, i) => {
            const idx = offset + i;
            const isOpen = open === idx;
            return (
              <div className="card" key={item.q}>
                <div className="card-header">
                  <a
                    className={`card-link${isOpen ? "" : " collapsed"}`}
                    href={`#faq-${idx}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(isOpen ? null : idx);
                    }}
                  >
                    {item.q}
                  </a>
                </div>
                <div
                  id={`faq-${idx}`}
                  className={`collapse${isOpen ? " show" : ""}`}
                >
                  <div className="card-body">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="faqs">
      <div className="container">
        <div className="section-header text-center">
          <p>Frequently Asked Question</p>
          <h2>You May Ask</h2>
        </div>
        <div className="row">
          <Column items={left} offset={0} />
          <Column items={right} offset={left.length} />
        </div>
      </div>
    </div>
  );
}
