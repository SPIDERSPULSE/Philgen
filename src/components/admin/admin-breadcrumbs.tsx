"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function titleCase(segment: string) {
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function AdminBreadcrumbs() {
  const pathname = usePathname();
  const parts = pathname.split("/").filter(Boolean);
  // ["admin", section?, ...]
  const section = parts[1];
  const rest = parts.slice(2);

  const sectionLabel = section ? titleCase(section) : "Dashboard";

  return (
    <nav
      aria-label="Breadcrumb"
      className="admin-breadcrumbs mb-4 text-sm text-muted"
    >
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/admin" className="font-medium text-orange hover:underline">
            Home
          </Link>
        </li>
        <li aria-hidden className="px-1">
          /
        </li>
        <li className="text-navy">
          {rest.length === 0 ? (
            <span aria-current="page">{sectionLabel}</span>
          ) : (
            <Link
              href={`/admin/${section}`}
              className="font-medium text-orange hover:underline"
            >
              {sectionLabel}
            </Link>
          )}
        </li>
        {rest.map((seg, i) => {
          const isLast = i === rest.length - 1;
          return (
            <li key={`${seg}-${i}`} className="flex items-center gap-1">
              <span aria-hidden className="px-1">
                /
              </span>
              <span
                className="text-navy"
                aria-current={isLast ? "page" : undefined}
              >
                {titleCase(seg)}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
