import { SiteFooter } from "@/components/common/site-footer";
import { PageTransition } from "@/components/common/page-transition";
import { SiteNavigation } from "@/components/common/site-navigation";
import { Metadata } from "next";
import { pagesConfig } from "@/config/pages";
import { siteConfig } from "@/config/site";
interface MarketingLayoutProps {
  children: React.ReactNode;
}
export const metadata: Metadata = {
  title: "Shiven Goomer",
  description: pagesConfig.home.metadata.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <div className="portfolio-shell relative flex min-h-screen flex-col overflow-x-clip">
      <SiteNavigation />
      <PageTransition />

      <main className="relative flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
