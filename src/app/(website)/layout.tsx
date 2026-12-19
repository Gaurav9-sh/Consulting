import { getSiteSettings } from "@/lib/data-service";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const dynamic = "force-dynamic";

export default async function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#171717] dark:bg-[#0F0F0F] dark:text-[#F5F5F4]">
      <SiteHeader companyName={settings.companyName} logo={settings.logo} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} />
    </div>
  );
}
