import Link from "next/link";
import { BrandMark } from "@/components/marketing/brand-mark";
import { CopyrightYear } from "@/components/marketing/copyright-year";
import { PillCta } from "@/components/marketing/pill-cta";
import { SocialLinks } from "@/components/marketing/social-links";
import { coreServices, siteConfig } from "@/lib/site";

const columns = [
  {
    title: "Services",
    links: [
      { href: "/services", label: "All Services" },
      ...coreServices
        .filter((s) => s.isCore)
        .map((s) => ({ href: `/services/${s.slug}`, label: s.title })),
      { href: "/specialties", label: "Specialties" },
      { href: "/services/drawings", label: "Project Drawings" },
      { href: "/services/maintenance", label: "Maintenance Plans" },
    ],
  },
  {
    title: "Projects",
    links: [
      { href: "/projects", label: "Overview" },
      { href: "/projects/case-studies", label: "Case Studies" },
      { href: "/projects/current", label: "Current Projects" },
      { href: "/projects/past", label: "Past Projects" },
      { href: "/projects/site-reports", label: "Site Reports" },
      { href: "/projects/quality-assurance", label: "Quality Assurance" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "Our Story" },
      { href: "/team", label: "Our Team" },
      { href: "/why-philgen", label: "Why Philgen" },
      { href: "/process", label: "Our Process" },
      { href: "/guarantee", label: "Guarantee" },
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/estimator", label: "Cost Estimator" },
      { href: "/construction-cost-kenya", label: "Cost of Building in Kenya" },
      { href: "/resources", label: "Resources" },
      { href: "/toolkit", label: "Toolkit" },
      { href: "/faq", label: "FAQ" },
      { href: "/testimonials", label: "Testimonials" },
      { href: "/locations", label: "Locations" },
    ],
  },
];

const legalLinks = [
  { href: "/login", label: "Client portal" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/cookies", label: "Cookies" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/html-sitemap", label: "Sitemap" },
] as const;

export function SiteFooter() {
  const tel = `tel:${siteConfig.phone.replace(/[\s-]/g, "")}`;

  return (
    <footer className="pg-footer" data-header="dark">
      <div className="pg-shell">
        <div className="pg-footer__cta">
          <h2>Tell us about your project. We&apos;ll reply with clear next steps.</h2>
          <div className="pg-footer__cta-actions">
            <PillCta href="/contact?intent=quote" tone="accent">
              Request a Quote
            </PillCta>
            <Link className="pg-textlink pg-textlink--light" href="/estimator">
              Try the cost estimator
            </Link>
            <Link className="pg-textlink pg-textlink--light" href="/login">
              Client portal
            </Link>
          </div>
        </div>

        <div className="pg-footer__grid">
          <div className="pg-footer__brand">
            <BrandMark variant="lockup" />
            <p>{siteConfig.description}</p>
            <ul className="pg-footer__contact">
              <li>
                <a href={tel}>{siteConfig.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>{siteConfig.hours}</li>
              <li>{siteConfig.serviceArea}</li>
            </ul>
            <SocialLinks className="pg-footer__social" alwaysShow />
          </div>

          {columns.map((col) => (
            <nav key={col.title} className="pg-footer__col" aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="pg-footer__audiences">
          <Link href="/login">Client portal</Link>
          <Link href="/for-homeowners">For Homeowners</Link>
          <Link href="/for-businesses">For Businesses</Link>
          <Link href="/for-developers">For Developers</Link>
          <Link href="/build-in-kenya-from-abroad">Building from Abroad</Link>
        </div>

        <div className="pg-footer__base">
          <p>
            &copy; <CopyrightYear /> {siteConfig.legalName}. All rights reserved. Website by
            PhilDev Cloud Labs
          </p>
          <ul>
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
