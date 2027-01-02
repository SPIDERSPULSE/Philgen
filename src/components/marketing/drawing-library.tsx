"use client";

import { useEffect, useRef, useState } from "react";
import { drawingCategories, drawingLibrary, type DrawingItem } from "@/lib/drawing-library";

type Filter = (typeof drawingCategories)[number]["id"];

const categoryLabel = (id: string) => drawingCategories.find((c) => c.id === id)?.label ?? "";

function Thumb({ item }: { item: DrawingItem }) {
  // Multi-sheet sets lead with their second sheet so the cover differs from the single plan.
  const cover = item.sheets[1] ?? item.sheets[0];
  if (cover) {
    // eslint-disable-next-line @next/next/no-img-element -- static SVG sheets
    return <img src={cover.src} alt="" width={1400} height={990} loading="lazy" decoding="async" />;
  }
  return (
    <span className="pg-lib__doc" aria-hidden>
      <i className="fas fa-file-alt" aria-hidden />
      <b>{item.title}</b>
      {item.fields?.slice(0, 4).map((f) => (
        <span key={f}>{f}</span>
      ))}
    </span>
  );
}

export function DrawingLibrary() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<DrawingItem | null>(null);
  const [sheet, setSheet] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const items = filter === "all" ? drawingLibrary : drawingLibrary.filter((i) => i.category === filter);
  const index = active ? items.indexOf(active) : -1;
  const isOpen = active !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  function open(item: DrawingItem) {
    setActive(item);
    setSheet(0);
    setZoomed(false);
    stageRef.current?.scrollTo(0, 0);
  }

  function step(by: number) {
    const next = items[(index + by + items.length) % items.length];
    if (next) open(next);
  }

  useEffect(() => {
    active?.sheets.forEach((s) => {
      new Image().src = s.src;
    });
  }, [active]);

  const current = active?.sheets[sheet];

  return (
    <div className="pg-lib">
      <div className="pg-lib__filters" role="group" aria-label="Filter drawings">
        {drawingCategories.map((c) => (
          <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <ul className="pg-lib__grid">
        {items.map((item) => (
          <li key={item.slug}>
            <button type="button" className="pg-lib__card" aria-haspopup="dialog" onClick={() => open(item)}>
              <span className="pg-lib__thumb">
                <Thumb item={item} />
                {item.sheets.length > 1 ? <span className="pg-lib__badge">{item.sheets.length} sheets</span> : null}
              </span>
              <span className="pg-lib__body">
                <span className="pg-lib__meta">
                  {categoryLabel(item.category)} · {item.meta}
                </span>
                <span className="pg-lib__title">{item.title}</span>
                <span className="pg-lib__summary">{item.summary}</span>
                <span className="pg-lib__cta">
                  <i className="fas fa-eye" aria-hidden /> Preview
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="pg-lib-modal"
        aria-labelledby="pg-lib-modal-title"
        onClose={(e) => {
          if (!e.currentTarget.open) setActive(null);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) setActive(null);
        }}
        onKeyDown={(e) => {
          if (zoomed) return;
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {active ? (
          <div className="pg-lib-modal__inner">
            <header className="pg-lib-modal__head">
              <div>
                <span>{categoryLabel(active.category)}</span>
                <h3 id="pg-lib-modal-title">{active.title}</h3>
              </div>
              {current ? (
                <button
                  type="button"
                  className="pg-lib-modal__icon"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? "Zoom out" : "Zoom in"}
                  aria-pressed={zoomed}
                  title={zoomed ? "Zoom out" : "Zoom in"}
                >
                  {zoomed ? <i className="fas fa-search-minus" aria-hidden /> : <i className="fas fa-search-plus" aria-hidden />}
                </button>
              ) : null}
              <a
                className="pg-lib-modal__icon pg-lib-modal__icon--primary"
                href={active.file}
                download={`philgen-${active.slug}.${active.format.toLowerCase()}`}
                aria-label={`Download ${active.title} (${active.format})`}
                title={`Download ${active.format}`}
              >
                <i className="fas fa-download" aria-hidden />
              </a>
              <button
                type="button"
                className="pg-lib-modal__icon"
                onClick={() => setActive(null)}
                aria-label="Close preview"
                title="Close"
              >
                <i className="fas fa-times" aria-hidden />
              </button>
            </header>

            <div className="pg-lib-modal__main">
              <div className="pg-lib-modal__viewer">
                {active.sheets.length > 1 ? (
                  <div className="pg-lib-modal__tabs" role="group" aria-label="Sheets in this set">
                    {active.sheets.map((s, i) => (
                      <button
                        key={s.src}
                        type="button"
                        aria-pressed={sheet === i}
                        onClick={() => {
                          setSheet(i);
                          stageRef.current?.scrollTo(0, 0);
                        }}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                ) : null}
                <div ref={stageRef} className={`pg-lib-modal__stage${zoomed ? " is-zoomed" : ""}`} tabIndex={0}>
                  {current ? (
                    // eslint-disable-next-line @next/next/no-img-element -- static SVG sheets
                    <img
                      key={current.src}
                      src={current.src}
                      alt={`${active.title}: ${current.label}`}
                      width={1400}
                      height={990}
                      onClick={() => setZoomed((z) => !z)}
                    />
                  ) : (
                    <div className="pg-lib-modal__doc">
                      <small>Philgen Constructions · Nairobi</small>
                      <h4>{active.title}</h4>
                      <p>{active.description}</p>
                      {active.fields?.map((f) => (
                        <div key={f}>
                          <strong>{f}</strong>
                          <span />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <aside className="pg-lib-modal__info">
                <p className="pg-lib__meta">{active.meta}</p>
                <p>{current ? active.description : active.summary}</p>
                {active.includes.length ? (
                  <>
                    <h4>What this drawing shows</h4>
                    <ul>
                      {active.includes.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <p className="pg-lib-modal__note">
                      Sample for illustration only. We prepare drawings to suit your plot, and an engineer
                      designs the structure before you build.
                    </p>
                  </>
                ) : (
                  <p className="pg-lib-modal__note">
                    Download the form, open it in your browser, fill it in and print or save it as a PDF.
                  </p>
                )}
                <a
                  className="btn"
                  href="#section-close"
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(null);
                    window.setTimeout(() => document.getElementById("section-close")?.scrollIntoView(), 50);
                  }}
                >
                  {current ? "Get one like this" : "Send us your brief"}
                </a>
                {items.length > 1 ? (
                  <div className="pg-lib-modal__nav">
                    <button type="button" onClick={() => step(-1)} aria-label="Previous drawing">
                      <i className="fas fa-chevron-left" aria-hidden /> Previous
                    </button>
                    <span>
                      {index + 1} / {items.length}
                    </span>
                    <button type="button" onClick={() => step(1)} aria-label="Next drawing">
                      Next <i className="fas fa-chevron-right" aria-hidden />
                    </button>
                  </div>
                ) : null}
              </aside>
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
