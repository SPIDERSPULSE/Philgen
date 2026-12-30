import Link from "next/link";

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

  return (
    <div className="pg-pagehead" data-header="dark">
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
