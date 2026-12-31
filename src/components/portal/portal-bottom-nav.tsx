"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/portal", label: "Home", icon: "fa-home", match: (p: string) => p === "/portal" },
  {
    href: "/portal/projects",
    label: "Projects",
    icon: "fa-hard-hat",
    match: (p: string) => p.startsWith("/portal/projects"),
  },
  {
    href: "/portal/messages",
    label: "Messages",
    icon: "fa-comments",
    match: (p: string) => p.startsWith("/portal/messages"),
  },
  {
    href: "/portal/billing",
    label: "Billing",
    icon: "fa-file-invoice-dollar",
    match: (p: string) => p.startsWith("/portal/billing"),
  },
];

export function PortalBottomNav({
  messagesBadge,
}: {
  messagesBadge?: number;
}) {
  const pathname = usePathname();

  return (
    <nav className="portal-bottom-nav md:hidden" aria-label="Portal navigation">
      {links.map((link) => {
        const badge =
          link.href === "/portal/messages" && messagesBadge && messagesBadge > 0
            ? messagesBadge
            : undefined;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={link.match(pathname) ? "active" : undefined}
          >
            <i className={`fas ${link.icon}`} aria-hidden />
            <span className="portal-bottom-nav__label">{link.label}</span>
            {badge ? (
              <span className="portal-bottom-nav__badge" aria-label={`${badge} new`}>
                {badge > 9 ? "9+" : badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}