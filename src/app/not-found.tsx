import Link from "next/link";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export default function NotFound() {
  return (
    <div className="philgen-template">
      <div className="wrapper">
        <SiteHeader />
        <div className="page-header">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h2>Page not found</h2>
              </div>
              <div className="col-12">
                <Link href="/">Home</Link>
                <Link href="#">404</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="about">
          <div className="container">
            <div className="philgen-empty-state">
              <h3>We couldn&apos;t find that page</h3>
              <p>
                The link may be outdated or the page may have moved. Try the HTML
                sitemap or contact us if you need help finding something.
              </p>
              <Link className="btn" href="/">
                Back to home
              </Link>{" "}
              <Link className="btn" href="/sitemap">
                View sitemap
              </Link>
            </div>
          </div>
        </div>
        <SiteFooter />
      </div>
    </div>
  );
}