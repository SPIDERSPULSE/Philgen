"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/marketing/brand-mark";
import { FontSizeToggle } from "@/components/marketing/font-size-toggle";
import { HeaderAuthLinks } from "@/components/marketing/header-auth-links";
import { PillCta } from "@/components/marketing/pill-cta";
import { SocialLinks } from "@/components/marketing/social-links";
import { mainNav } from "@/lib/nav";
import { siteConfig } from "@/lib/site";

type NavChild = {
  href: string;
  label: string;
  thumb?: string;
  icon?: string;
};

type NavItem =
  | { href: string; label: string; icon: string; children?: undefined; id?: undefined }
  | {
      id: string;
      label: string;
      icon: string;
      href?: undefined;
      children: readonly NavChild[];
    };

const DARK_SECTIONS =
  '[data-header="dark"], .philgen-convert--close, .philgen-team-section--navy';
const CURVE =
  "M 0 0 C 0 0 19.005 1.543 34.697 19.235 C 50.389 36.927 60.05 41 88 41 C 88 22.766 88 0 88 0 Z";

function pathMatches(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function groupActive(pathname: string, children: readonly NavChild[]) {
  return children.some((c) => pathMatches(pathname, c.href));
}

function RollLabel({ children }: { children: string }) {
  return (
    <span className="pg-roll">
      <span className="pg-roll__inner" data-label={children}>
        {children}
      </span>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const [mobileDrop, setMobileDrop] = useState<string | null>(null);
  const [onDark, setOnDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const probe = (headerRef.current?.offsetHeight ?? 60) / 2;
      const sections = document.querySelectorAll<HTMLElement>(DARK_SECTIONS);
      let dark = false;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.height > 0 && rect.top <= probe && rect.bottom > probe) dark = true;
      });
      setOnDark(dark);
      setScrolled(window.scrollY > 12);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    const settle = window.setTimeout(measure, 250);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.clearTimeout(settle);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
    setOpenDrop(null);
    setMobileDrop(null);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("philgen-menu-open", open);
    return () => document.body.classList.remove("philgen-menu-open");
  }, [open]);

  useEffect(() => {
    if (!open && !openDrop) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setOpenDrop(null);
    };
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDrop(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, openDrop]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1100px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const showDrop = (id: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenDrop(id);
  };
  const hideDrop = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenDrop(null), 140);
  };

  const nav = mainNav as readonly NavItem[];
  const tone = open ? "light" : onDark ? "dark" : "light";

  return (
    <header
      ref={headerRef}
      className={`pg-header pg-header--${tone}${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
    >
      <div className="pg-header__bar">
        <div className="pg-header__lead">
          <BrandMark />
          <SocialLinks className="pg-header__social" alwaysShow omit={["twitter"]} />
        </div>

        <nav className="pg-header__nav" aria-label="Main navigation">
          <svg
            className="pg-header__curve pg-header__curve--left"
            viewBox="0 0 88 41"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d={CURVE} />
          </svg>
          <ul className="pg-header__links">
            {nav.map((item) => {
              if (!item.children) {
                const href = item.href!;
                const active = pathMatches(pathname, href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`pg-header__link${active ? " is-active" : ""}`}
                      aria-current={active ? "page" : undefined}
                    >
                      <RollLabel>{item.label}</RollLabel>
                    </Link>
                  </li>
                );
              }
              const id = item.id!;
              const active = groupActive(pathname, item.children);
              const expanded = openDrop === id;
              return (
                <li
                  key={id}
                  className={`pg-header__group${expanded ? " is-open" : ""}`}
                  onMouseEnter={() => showDrop(id)}
                  onMouseLeave={hideDrop}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setOpenDrop((v) => (v === id ? null : v));
                    }
                  }}
                >
                  <button
                    type="button"
                    className={`pg-header__link${active ? " is-active" : ""}`}
                    aria-expanded={expanded}
                    aria-controls={`pg-drop-${id}`}
                    onClick={() => setOpenDrop(id)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        setOpenDrop(id);
                        window.requestAnimationFrame(() =>
                          document.querySelector<HTMLElement>(`#pg-drop-${id} a`)?.focus(),
                        );
                      }
                    }}
                  >
                    <RollLabel>{item.label}</RollLabel>
                  </button>
                  <div className="pg-drop" id={`pg-drop-${id}`} hidden={!expanded}>
                    <div className="pg-drop__panel">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`pg-drop__item${pathname === child.href ? " is-current" : ""}`}
                          onClick={() => setOpenDrop(null)}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={child.thumb ?? "/img/pg/hero-home.jpg"} alt="" loading="lazy" />
                          <span>{child.label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <svg
            className="pg-header__curve pg-header__curve--right"
            viewBox="0 0 88 41"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path d={CURVE} />
          </svg>
        </nav>

        <div className="pg-header__actions">
          <HeaderAuthLinks />
          <PillCta href="/contact?intent=quote" tone="header" className="pg-header__cta">
            Get a Quote
          </PillCta>
          <button
            type="button"
            className="pg-header__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="pg-mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="pg-mobile-menu" id="pg-mobile-menu" hidden={!open}>
        <nav aria-label="Mobile navigation">
          <ul className="pg-mobile-menu__list">
            {nav.map((item) => {
              if (!item.children) {
                const href = item.href!;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`pg-mobile-menu__link${pathMatches(pathname, href) ? " is-active" : ""}`}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const id = item.id!;
              const expanded = mobileDrop === id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    className={`pg-mobile-menu__link${groupActive(pathname, item.children) ? " is-active" : ""}`}
                    aria-expanded={expanded}
                    onClick={() => setMobileDrop(expanded ? null : id)}
                  >
                    {item.label}
                    <i className="fas fa-chevron-down" aria-hidden />
                  </button>
                  {expanded ? (
                    <ul className="pg-mobile-menu__sub">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={pathname === child.href ? "is-current" : undefined}
                            onClick={() => setOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="pg-mobile-menu__foot">
          <div className="pg-mobile-menu__actions">
            <PillCta href="/contact?intent=quote" onClick={() => setOpen(false)}>
              Get a Quote
            </PillCta>
            <HeaderAuthLinks className="pg-mobile-menu__portal" onNavigate={() => setOpen(false)} />
          </div>
          <div className="pg-mobile-menu__meta">
            <a href={`tel:${siteConfig.phone.replace(/[\s-]/g, "")}`}>{siteConfig.phoneDisplay}</a>
            <FontSizeToggle />
          </div>
          <SocialLinks className="pg-mobile-menu__social" alwaysShow />
        </div>
      </div>
    </header>
  );
}
