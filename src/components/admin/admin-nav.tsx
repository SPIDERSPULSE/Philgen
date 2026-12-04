"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/leads", label: "CRM / Leads" },
  { href: "/admin/clients", label: "Clients" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/invoices", label: "Invoices" },
  { href: "/admin/quotes", label: "Quotes" },
  { href: "/admin/expenses", label: "Expenses" },
  { href: "/admin/tickets", label: "Tickets" },
  { href: "/admin/canned-replies", label: "Canned replies" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/content", label: "Content" },
  { href: "/admin/team", label: "Team" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/blog/calendar", label: "Blog calendar" },
  { href: "/admin/media", label: "Media" },
  { href: "/admin/analytics", label: "Analytics" },
  { href: "/admin/vendors", label: "Vendors" },
  { href: "/admin/redirects", label: "Redirects" },
  { href: "/admin/notifications", label: "Notifications" },
  { href: "/admin/settings", label: "Settings" },
  { href: "/admin/audit", label: "Audit log" },
  { href: "/admin/users", label: "Users" },
];

function isActive(pathname: string, href: string) {
  if (href === "/admin") return pathname === "/admin";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminNav({
  unreadNotifications = 0,
}: {
  unreadNotifications?: number;
}) {
  const pathname = usePathname();
  const router = useRouter();

  function signOut() {
    router.push("/logout");
  }

  return (
    <aside className="philgen-app-nav philgen-app-nav--admin">
      <div className="philgen-app-nav__brand">
        <Link href="/">Philgen</Link>
        <p>Admin</p>
      </div>
      <nav className="philgen-app-nav__links">
        {links.map((link) => {
          const isNotifications = link.href === "/admin/notifications";
          return (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(pathname, link.href) ? "active" : undefined}
            >
              {link.label}
              {isNotifications && unreadNotifications > 0 ? (
                <span className="ml-2 inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-orange px-1.5 text-[10px] font-bold text-white">
                  {unreadNotifications > 99 ? "99+" : unreadNotifications}
                </span>
              ) : null}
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
