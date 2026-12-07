"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

const telHref = `tel:${siteConfig.phone.replace(/[\s-]/g, "")}`;
const waHref = whatsappHref("Hi Philgen — I’d like help with a project.");

const items = [
  { href: "/", label: "Home", icon: "fa-home", type: "link" as const },
  { href: "/contact?intent=quote", label: "Quote", icon: "fa-file-invoice", type: "link" as const },
  { href: telHref, label: "Call", icon: "fa-phone-alt", type: "tel" as const },
  { href: waHref, label: "WhatsApp", icon: "fa-brands fa-whatsapp", type: "ext" as const },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="philgen-mobile-bottom-nav d-lg-none" aria-label="Mobile site navigation">
      {items.map((item) => {
        if (item.type === "tel" || item.type === "ext") {
          return (
            <a
              key={item.label}
              href={item.href}
              className={item.type === "tel" ? "philgen-bottom-call" : "philgen-bottom-wa"}
              {...(item.type === "ext"
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <i
                className={
                  item.icon.startsWith("fa-brands")
                    ? item.icon
                    : `fas ${item.icon}`
                }
                aria-hidden
              />
              <span>{item.label}</span>
            </a>
          );
        }
        const pathOnly = item.href.split("?")[0];
        const active =
          pathOnly === "/"
            ? pathname === "/"
            : pathname === pathOnly || pathname.startsWith(`${pathOnly}/`);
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
