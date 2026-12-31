import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/site";

const CRUMB_ROUTES: Record<string, { href: string; label: string }> = {
  Projects: { href: "/projects", label: "Projects" },
  Project: { href: "/projects", label: "Projects" },
  Service: { href: "/services", label: "Services" },
  Team: { href: "/team", label: "Team" },
  Blog: { href: "/blog", label: "Blog" },
  Specialty: { href: "/specialties", label: "Specialties" },
  Toolkit: { href: "/toolkit", label: "Toolkit" },
};

export function PageHeader({
  title,
  crumb,
  as: Heading = "h1",
}: {
  title: string;
  crumb?: string;
  as?: "h1" | "p";
}) {
  const parent = crumb && crumb !== title ? CRUMB_ROUTES[crumb] : undefined;

  const trail = [
    { name: "Home", href: "/" },
    ...(parent ? [{ name: parent.label, href: parent.href }] : []),
    { name: parent ? title : crumb || title, href: undefined },
  ];

  return (
    <div className="pg-pagehead" data-header="dark">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((t, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: t.name,
            ...(t.href ? { item: `${siteConfig.url}${t.href}` } : {}),
          })),
        }}
      />
      <div className="pg-shell pg-pagehead__inner">
        <nav className="pg-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden>/</span>
          {parent ? (
            <>
              <Link href={parent.href}>{parent.label}</Link>
              <span aria-hidden>/</span>
              <span aria-current="page">{title}</span>
            </>
          ) : (
            <span aria-current="page">{crumb || title}</span>
          )}
        </nav>
        <Heading className="pg-pagehead__title">{title}</Heading>
      </div>
    </div>
  );
}
