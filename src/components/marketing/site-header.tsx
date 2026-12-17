"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/marketing/brand-mark";
import { FontSizeToggle } from "@/components/marketing/font-size-toggle";
import { HeaderAuthLinks } from "@/components/marketing/header-auth-links";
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

function pathMatches(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function groupActive(pathname: string, children: readonly NavChild[]) {
  return children.some((c) => pathMatches(pathname, c.href));
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled(next);
      document.documentElement.classList.toggle("philgen-chrome-scrolled", next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("philgen-chrome-scrolled");
    };
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenDrop(null);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("philgen-menu-open", open);
    return () => document.body.classList.remove("philgen-menu-open");
  }, [open]);

  const overHero = pathname === "/" && !scrolled;
  const nav = mainNav as readonly NavItem[];

  const renderDropdownItems = (children: readonly NavChild[], closeMenu: boolean) =>
    children.map((child) => (
      <Link
        key={child.href}
        href={child.href}
        className={`philgen-drop-item${pathMatches(pathname, child.href) ? " is-current" : ""}`}
        onClick={() => {
          if (closeMenu) setOpen(false);
          setOpenDrop(null);
        }}
      >
        <span className="philgen-drop-item__thumb" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={child.thumb ?? "/img/icon.png"} alt="" />
        </span>
        <span className="philgen-drop-item__label">{child.label}</span>
      </Link>
    ));

  const navLinks = (mobile: boolean) => (
    <>
      {nav.map((item) => {
        if (!("children" in item) || !item.children) {
          const href = item.href!;
          return (
            <Link
              key={href}
              href={href}
              className={`nav-item nav-link philgen-nav-link${pathMatches(pathname, href) ? " active" : ""}`}
              onClick={() => setOpen(false)}
            >
              <i className={`fas ${item.icon} philgen-nav-icon`} aria-hidden />
              <span>{item.label}</span>
            </Link>
          );
        }

        const id = item.id!;
        const isOpen = mobile && openDrop === id;
        const active = groupActive(pathname, item.children);

        return (
          <div
            key={id}
            className={`nav-item philgen-drop${active ? " is-active" : ""}${isOpen ? " is-open" : ""}${
              mobile ? " philgen-drop--mobile" : " philgen-drop--desktop"
            }`}
          >
            <button
              type="button"
              className={`nav-link philgen-drop-toggle${active ? " active" : ""}`}
              aria-expanded={mobile ? isOpen : undefined}
              aria-haspopup="true"
              onClick={() => {
                if (!mobile) return;
                setOpenDrop((v) => (v === id ? null : id));
              }}
            >
              <span className="philgen-drop-toggle__row">
                <i className={`fas ${item.icon} philgen-nav-icon`} aria-hidden />
                <span>{item.label}</span>
              </span>
              <i className="fas fa-chevron-down philgen-drop-caret" aria-hidden />
            </button>
            <div className={`philgen-drop-menu${isOpen ? " is-open" : ""}`}>
              {renderDropdownItems(item.children, mobile)}
            </div>
          </div>
        );
      })}
    </>
  );

  return (
    <header
      className={`philgen-chrome${scrolled ? " is-scrolled" : ""}${
        overHero ? " philgen-chrome--over-hero" : " philgen-chrome--solid"
      }`}
    >
      <div className="top-bar d-none d-lg-block philgen-top-bar">
        <div className="container-fluid">
          <div className="philgen-top-bar__inner philgen-top-bar__inner--meta-only">
            <div className="philgen-top-bar__meta">
              <div className="philgen-top-chip">
                <i className="flaticon-calendar" aria-hidden />
                <div>
                  <span className="philgen-top-chip__label">Hours</span>
                  <span className="philgen-top-chip__value">{siteConfig.hours}</span>
                </div>
              </div>
              <a className="philgen-top-chip" href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                <i className="flaticon-call" aria-hidden />
                <div>
                  <span className="philgen-top-chip__label">Call</span>
                  <span className="philgen-top-chip__value">{siteConfig.phoneDisplay}</span>
                </div>
              </a>
              <a className="philgen-top-chip" href={`mailto:${siteConfig.email}`}>
                <i className="flaticon-send-mail" aria-hidden />
                <div>
                  <span className="philgen-top-chip__label">Email</span>
                  <span className="philgen-top-chip__value">{siteConfig.email}</span>
                </div>
              </a>
              <div className="philgen-top-chip philgen-top-chip--area">
                <i className="fas fa-map-marker-alt" aria-hidden />
                <div>
                  <span className="philgen-top-chip__label">Service area</span>
                  <span className="philgen-top-chip__value">{siteConfig.serviceArea}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`nav-bar philgen-nav-fixed${
          overHero ? " philgen-nav--over-hero" : " philgen-nav--solid"
        }`}
      >
        <div className="container-fluid philgen-nav-shell">
          <nav className="navbar navbar-expand-lg bg-dark navbar-dark philgen-navbar-frame">
            <div className="philgen-mobile-nav-bar d-lg-none">
              <div className="philgen-mobile-nav-bar__brand">
                <BrandMark compact showTagline={false} />
              </div>
              <Link
                className="btn philgen-mobile-nav-bar__cta"
                href="/contact"
                onClick={() => setOpen(false)}
              >
                Quote
              </Link>
              <div className="philgen-mobile-nav-bar__tools">
                <FontSizeToggle />
                <button
                  type="button"
                  className="navbar-toggler philgen-menu-open-btn"
                  aria-label={open ? "Close menu" : "Open menu"}
                  aria-expanded={open}
                  onClick={() => setOpen((v) => !v)}
                >
                  {open ? (
                    <i className="fas fa-times" aria-hidden />
                  ) : (
                    <span className="navbar-toggler-icon" />
                  )}
                </button>
              </div>
            </div>

            <div className="philgen-desktop-nav">
              <div className="philgen-desktop-nav__brand">
                <BrandMark compact showTagline={false} />
              </div>
              <div className="navbar-nav philgen-desktop-nav__links">
                {navLinks(false)}
              </div>
              <div className="philgen-desktop-nav__actions">
                <SocialLinks className="philgen-header-social" />
                <div className="philgen-cta-cluster">
                  <HeaderAuthLinks
                    onNavigate={() => setOpen(false)}
                    variant="parallelogram"
                  />
                  <Link className="btn philgen-header-cta" href="/contact">
                    Get A Quote
                  </Link>
                </div>
              </div>
            </div>

            <div
              className={`navbar-collapse philgen-nav d-lg-none${open ? " is-open" : ""}`}
              id="navbarCollapse"
            >
              <div className="philgen-mobile-menu-panel">
                <div className="navbar-nav philgen-mobile-menu-centered">
                  {navLinks(true)}
                  <HeaderAuthLinks onNavigate={() => setOpen(false)} />
                </div>

                <div className="philgen-mobile-menu-social">
                  <p>Follow Philgen</p>
                  <SocialLinks />
                </div>

                <div className="philgen-nav-cta philgen-nav-cta--pulse">
                  <Link
                    className="btn philgen-menu-cta-btn"
                    href="/contact"
                    onClick={() => setOpen(false)}
                  >
                    Get A Quote
                  </Link>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
