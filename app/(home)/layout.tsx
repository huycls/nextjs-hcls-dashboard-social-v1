import type { Metadata } from "next";
import { BLOG_DESCRIPTION } from "@/lib/blog/config";
import { SERVICES_ENABLED } from "@/lib/site-config";
import { MarketingLayout } from "@/components/templates/marketing/marketing-layout";

export const metadata: Metadata = SERVICES_ENABLED
  ? {
      title: "Avispark — Tự động hóa workflow",
      description:
        "Xây dựng, giám sát và mở rộng workflow tự động hóa trên một nền tảng",
    }
  : {
      title: "Avispark — AI and technology news",
      description: BLOG_DESCRIPTION,
    };

export default function HomeRouteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <MarketingLayout>{children}</MarketingLayout>;
}
