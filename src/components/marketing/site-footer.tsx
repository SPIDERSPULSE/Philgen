import Link from "next/link";
import { BrandMark } from "@/components/marketing/brand-mark";
import { SocialLinks } from "@/components/marketing/social-links";
import { coreServices, siteConfig } from "@/lib/site";

const companyLinks = [
  { href: "/about", label: "Our Story" },
  { href: "/team", label: "Our Team" },
  { href: "/why-philgen", label: "Why Philgen" },
  { href: "/process", label: "Our Process" },
  { href: "/guarantee", label: "Guarantee" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

const projectLinks = [
  { href: "/projects", label: "Overview" },
  { href: "/projects/case-studies", label: "Case Studies" },
  { href: "/projects/current", label: "Current Projects" },
  { href: "/projects/past", label: "Past Projects" },
  { href: "/projects/site-reports", label: "Site Reports" },
  { href: "/projects/quality-assurance", label: "Quality Assurance" },
] as const;

const resourceLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/estimator", label: "Cost Estimator" },
  { href: "/resources", label: "Resources" },
  { href: "/toolkit", label: "Toolkit" },
  { href: "/faq", label: "FAQ" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/locations", label: "Locations" },
  { href: "/html-sitemap", label: "Sitemap" },
] as const;

const legalLinks = [
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/cookies", label: "Cookies" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/for-homeowners", label: "For Homeowners" },
  { href: "/for-businesses", label: "For Businesses" },
  { href: "/for-developers", label: "For Developers" },
  { href: "/maintenance", label: "Maintenance Plans" },
] as const;

export function SiteFooter() {
  const featuredServices = coreServices.filter((s) => s.isCore);

  return (
    <footer className="footer philgen-footer">
      <div className="philgen-footer-cta-band">
        <div className="container">
          <div className="philgen-footer-cta-band__inner">
            <div>
              <p className="philgen-footer-cta-band__eyebrow">Ready to build?</p>
              <h2>Get a clear quote and a site visit plan this week.</h2>
            </div>
            <div className="philgen-footer-cta-band__actions">
              <Link className="btn philgen-footer-cta philgen-footer-cta--primary" href="/contact">
                Request a Quote
              </Link>
              <Link className="btn philgen-footer-cta philgen-footer-cta--ghost" href="/estimator">
                Try Cost Estimator
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container philgen-footer-main">
        <div className="row philgen-footer-grid">
          <div className="col-lg-4 col-12 philgen-footer-brand-col">
            <div className="philgen-footer-brand">
              <BrandMark />
              <p className="philgen-footer-mission">{siteConfig.mission}</p>
              <p className="philgen-footer-area">
                <i className="fas fa-map-marker-alt" aria-hidden /> {siteConfig.serviceArea}
              </p>
              <SocialLinks className="philgen-footer-social" />
            </div>
          </div>

          <div className="col-lg-8 col-12">
            <div className="row philgen-footer-links-row">
              <div className="col-lg-3 col-6 philgen-footer-link-col">
                <div className="footer-link">
                  <h2>Services</h2>
                  <Link href="/services">All Services</Link>
                  {featuredServices.map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`}>
                      {s.title}
                    </Link>
                  ))}
                  <Link href="/specialties">Specialties</Link>
                </div>
              </div>

              <div className="col-lg-3 col-6 philgen-footer-link-col">
                <div className="footer-link">
                  <h2>Projects</h2>
                  {projectLinks.map((l) => (
                    <Link key={l.href} href={l.href}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="col-lg-3 col-6 philgen-footer-link-col">
                <div className="footer-link">
                  <h2>Company</h2>
                  {companyLinks.map((l) => (
                    <Link key={l.href} href={l.href}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="col-lg-3 col-6 philgen-footer-link-col">
                <div className="footer-contact">
                  <h2>Talk to us</h2>
                  <p>
                    <i className="fa fa-phone-alt" /> {siteConfig.phoneDisplay}
                  </p>
                  <p>
                    <i className="fa fa-envelope" /> {siteConfig.email}
                  </p>
                  <p>
                    <i className="fa fa-clock" /> {siteConfig.hours}
                  </p>
                  <p className="philgen-footer-hours">{siteConfig.responseTime}</p>
                  <Link className="btn philgen-footer-cta" href="/contact">
                    Get A Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="philgen-footer-resources">
          <h2>Resources &amp; guides</h2>
          <div className="philgen-footer-resources__grid">
            {resourceLinks.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="container footer-menu philgen-footer-legal">
        <div className="f-menu">
          {legalLinks.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="container copyright philgen-footer-copyright">
        <p className="philgen-footer-copy-line">
          &copy; {new Date().getFullYear()}{" "}
          <Link href="/">{siteConfig.legalName}</Link>. All rights reserved.
        </p>
        <p className="philgen-footer-credit-line">
          {siteConfig.tagline} · Powered by PhilDev
        </p>
      </div>
    </footer>
  );
}
