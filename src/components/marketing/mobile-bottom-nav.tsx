"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";

const telHref = `tel:${siteConfig.phone.replace(/\s/g, "")}`;

const items = [
  { href: "/", label: "Home", icon: "fa-home", type: "link" as const },
  { href: "/services", label: "Services", icon: "fa-tools", type: "link" as const },
  { href: telHref, label: "Call", icon: "fa-phone-alt", type: "tel" as const },
  { href: "/contact", label: "Contact", icon: "fa-envelope", type: "link" as const },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="philgen-mobile-bottom-nav d-lg-none" aria-label="Mobile site navigation">
      {items.map((item) => {
        if (item.type === "tel") {
          return (
            <a key={item.label} href={item.href} className="philgen-bottom-call">
              <i className={`fas ${item.icon}`} aria-hidden />
              <span>{item.label}</span>
            </a>
          );
        }
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={active ? "is-active" : undefined}
          >
            <i className={`fas ${item.icon}`} aria-hidden />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
