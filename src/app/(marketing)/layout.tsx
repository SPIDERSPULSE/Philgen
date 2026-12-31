import { AnnouncementBanner } from "@/components/marketing/announcement-banner";
import { MarketingChrome } from "@/components/marketing/marketing-chrome";
import { MobileBottomNav } from "@/components/marketing/mobile-bottom-nav";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

/** Public pages are cached and refreshed from the database every 10 minutes. */
export const revalidate = 600;

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="philgen-template philgen-has-mobile-chrome">
      <MarketingChrome />
      <div className="wrapper">
        <SiteHeader />
        <AnnouncementBanner />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <MobileBottomNav />
      </div>
    </div>
  );
}
