"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { href: "/portal", label: "Dashboard", exact: true },
  { href: "/portal/onboarding", label: "Onboarding" },
  { href: "/portal/projects", label: "Projects" },
  { href: "/portal/documents", label: "Documents" },
  { href: "/portal/messages", label: "Messages" },
  { href: "/portal/tickets", label: "Tickets" },
  { href: "/portal/billing", label: "Billing" },
  { href: "/portal/notifications", label: "Notifications" },
  { href: "/portal/snags", label: "Snags" },
  { href: "/portal/knowledge", label: "Knowledge" },
  { href: "/portal/referrals", label: "Referrals" },
  { href: "/portal/request-project", label: "Request project" },
  { href: "/portal/settings", label: "Settings" },
  { href: "/portal/profile", label: "Profile" },
];

function isActive(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PortalNav({
  title = "Client portal",
  unreadNotifications = 0,
}: {
  title?: string;
  unreadNotifications?: number;
}) {
  const pathname = usePathname();
  const router = useRouter();

  function signOut() {
    router.push("/logout");
  }

  return (
    <aside className="philgen-app-nav">
      <div className="philgen-app-nav__brand">
        <Link href="/">Philgen</Link>
        <p>{title}</p>
      </div>
      <nav className="philgen-app-nav__links">
        {links.map((link) => {
          const isNotifications = link.href === "/portal/notifications";
          const active = isActive(pathname, link.href, link.exact);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={[
                active ? "active" : undefined,
                isNotifications ? "philgen-app-nav__bell" : undefined,
              ]
                .filter(Boolean)
                .join(" ") || undefined}
            >
              {isNotifications ? (
                <>
                  <span className="philgen-app-nav__bell-icon" aria-hidden>
                    🔔
                  </span>
                  <span>{link.label}</span>
                  {unreadNotifications > 0 ? (
                    <span className="philgen-app-nav__badge" aria-label={`${unreadNotifications} unread`}>
                      {unreadNotifications > 99 ? "99+" : unreadNotifications}
                    </span>
                  ) : null}
                </>
              ) : (
                link.label
              )}
            </Link>
          );
        })}
        <button type="button" onClick={signOut} className="philgen-app-nav__out">
          Sign out
        </button>
      </nav>
    </aside>
  );
}