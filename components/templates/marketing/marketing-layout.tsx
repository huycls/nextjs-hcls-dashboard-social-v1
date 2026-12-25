import { BlogFooter } from "@/components/molecules/BlogFooter";
import { BlogHeader } from "@/components/molecules/BlogHeader";
import { HomeFooter } from "@/components/molecules/Footer";
import { HomeNavbar } from "@/components/molecules/Header";
import { SERVICES_ENABLED } from "@/lib/site-config";

export function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (!SERVICES_ENABLED) {
    return (
      <div
        data-scope="blog"
        className="flex min-h-screen flex-col bg-background text-foreground">
        <BlogHeader />
        <main className="flex-1">{children}</main>
        <BlogFooter />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <HomeNavbar />
      <main className="flex-1">{children}</main>
      <HomeFooter />
    </div>
  );
}
