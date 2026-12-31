"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export type PanelLink = { href: string; label: string; icon: string; badge?: number };
export type PanelGroup = { title?: string; links: PanelLink[] };

/** The most specific link that contains the current page. */
function activeHref(pathname: string, groups: PanelGroup[], root: string) {
  return groups
    .flatMap((g) => g.links.map((l) => l.href))
    .filter((href) => pathname === href || (href !== root && pathname.startsWith(`${href}/`)))
    .sort((a, b) => b.length - a.length)[0];
}

/** Sidebar for the admin panel and client portal. On phones it is a bar with a menu button. */
export function PanelNav({
  label,
  root,
  groups,
}: {
  label: string;
  root: string;
  groups: PanelGroup[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = activeHref(pathname, groups, root);
  const waiting = groups.some((g) => g.links.some((l) => l.badge));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <aside className={`philgen-app-nav${open ? " is-open" : ""}`}>
      <div className="philgen-app-nav__brand">
        <Link href={root} aria-label={`Philgen ${label} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/philgen-horizontal.webp" width={605} height={96} alt="" />
        </Link>
        <p>{label}</p>
        <button
          type="button"
          className="philgen-app-nav__toggle"
          aria-expanded={open}
          aria-controls="panel-links"
          onClick={() => setOpen((v) => !v)}
        >
          <i className={`fas ${open ? "fa-times" : "fa-bars"}`} aria-hidden />
          {open ? "Close" : "Menu"}
          {!open && waiting ? <span className="philgen-app-nav__dot" aria-label="New items" /> : null}
        </button>
      </div>
      <nav className="philgen-app-nav__links" id="panel-links" aria-label={label}>
        {groups.map((group, i) => (
          <div className="philgen-app-nav__group" key={group.title ?? i}>
            {group.title ? <p>{group.title}</p> : null}
            {group.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={active === link.href ? "active" : undefined}
                aria-current={active === link.href ? "page" : undefined}
              >
                <i className={`fas ${link.icon}`} aria-hidden />
                <span>{link.label}</span>
                {link.badge ? (
                  <span className="philgen-app-nav__badge" aria-label={`${link.badge} waiting`}>
                    {link.badge > 99 ? "99+" : link.badge}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
        ))}
        <Link href="/logout" prefetch={false} className="philgen-app-nav__out">
          Sign out
        </Link>
      </nav>
    </aside>
  );
}
