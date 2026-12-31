import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { AboveFoldCta } from "@/components/marketing/above-fold-cta";
import { PageHeader } from "@/components/marketing/page-header";
import {
  fallbackLocations,
  fallbackSpecialties,
  fallbackToolkit,
} from "@/lib/marketing-content";
import { coreServices } from "@/lib/site";

export const metadata = pageMeta("/html-sitemap");

export default function HtmlSitemapPage() {
  return (
    <>
      <PageHeader title="Sitemap" crumb="Sitemap" />
      <AboveFoldCta
        title="Every public page in one place"
        body="XML sitemap at /sitemap.xml for crawlers."
        primaryHref="/sitemap.xml"
        primaryLabel="XML sitemap"
      />
      <div className="about">
        <div className="container">
          <h3 style={{ color: "#0c0c0d" }}>Company</h3>
          <p>
            <Link href="/">Home</Link> · <Link href="/about">About</Link> ·{" "}
            <Link href="/team">Team</Link> · <Link href="/careers">Careers</Link> ·{" "}
            <Link href="/contact">Contact</Link> ·{" "}
            <Link href="/why-philgen">Why Philgen</Link> ·{" "}
            <Link href="/testimonials">Testimonials</Link> · <Link href="/faq">FAQ</Link>
          </p>
          <h3 style={{ color: "#0c0c0d" }}>Services</h3>
          <p>
            <Link href="/services">All services</Link>
            {coreServices.map((s) => (
              <span key={s.slug}>
                {" · "}
                <Link href={`/services/${s.slug}`}>{s.title}</Link>
              </span>
            ))}
            {" · "}
            <Link href="/specialties">Specialties</Link>
          </p>
          <h3 style={{ color: "#0c0c0d" }}>Specialties</h3>
          <p>
            {fallbackSpecialties.map((s, i) => (
              <span key={s.slug}>
                {i > 0 ? " · " : ""}
                <Link href={`/specialties/${s.slug}`}>{s.title}</Link>
              </span>
            ))}
          </p>
          <h3 style={{ color: "#0c0c0d" }}>For you</h3>
          <p>
            <Link href="/for-homeowners">Homeowners</Link> ·{" "}
            <Link href="/for-businesses">Businesses</Link> ·{" "}
            <Link href="/for-developers">Developers</Link> ·{" "}
            <Link href="/build-in-kenya-from-abroad">Building from abroad</Link> ·{" "}
            <Link href="/construction-cost-kenya">Cost of building in Kenya</Link>
          </p>
          <h3 style={{ color: "#0c0c0d" }}>Portfolio & locations</h3>
          <p>
            <Link href="/portfolio">Projects</Link>
            {fallbackLocations.map((l) => (
              <span key={l.slug}>
                {" · "}
                <Link href={`/locations/${l.slug}`}>{l.city}</Link>
              </span>
            ))}
          </p>
          <h3 style={{ color: "#0c0c0d" }}>Resources</h3>
          <p>
            <Link href="/resources">Resources hub</Link> · <Link href="/blog">Blog</Link> ·{" "}
            <Link href="/toolkit">Toolkit</Link> · <Link href="/estimator">Estimator</Link> ·{" "}
            <Link href="/process">Process</Link> · <Link href="/guarantee">Guarantee</Link>
          </p>
          <h3 style={{ color: "#0c0c0d" }}>Toolkit</h3>
          <p>
            {fallbackToolkit.map((t, i) => (
              <span key={t.slug}>
                {i > 0 ? " · " : ""}
                <Link href={`/toolkit/${t.slug}`}>{t.title}</Link>
              </span>
            ))}
          </p>
          <h3 style={{ color: "#0c0c0d" }}>Legal</h3>
          <p>
            <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> ·{" "}
            <Link href="/cookies">Cookies</Link> · <Link href="/accessibility">Accessibility</Link>
          </p>
        </div>
      </div>
    </>
  );
}