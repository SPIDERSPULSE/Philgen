import { MobileBottomNav } from "@/components/marketing/mobile-bottom-nav";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { StickyQuoteCta } from "@/components/marketing/sticky-quote-cta";

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="philgen-template philgen-has-mobile-chrome">
      <div className="wrapper">
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <StickyQuoteCta />
        <MobileBottomNav />
      </div>
    </div>
  );
}