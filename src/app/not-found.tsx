import Link from "next/link";
import { PageHeader } from "@/components/marketing/page-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export default function NotFound() {
  return (
    <div className="philgen-template">
      <div className="wrapper">
        <SiteHeader />
        <main id="main-content">
          <PageHeader title="Page not found" crumb="404" />
          <div className="about">
            <div className="container">
              <div className="philgen-empty-state">
                <h3>We couldn&apos;t find that page</h3>
                <p>
                  The link may be outdated or the page may have moved. Try the HTML
                  sitemap or contact us if you need help finding something.
                </p>
                <div className="philgen-convert__cta-row">
                  <Link className="btn" href="/">
                    Back to home
                  </Link>
                  <Link className="btn philgen-btn-secondary" href="/html-sitemap">
                    View sitemap
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
