import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cookies } from "next/headers";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ThemeHeadScript } from "@/components/theme/theme-script";
import { getThemeFromCookie, THEME_STORAGE_KEY } from "@/lib/theme";
import { SERVICES_ENABLED } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Avispark",
  description: SERVICES_ENABLED
    ? "Nền tảng tự động hóa quy trình làm việc"
    : "AI and technology news",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const theme = getThemeFromCookie(cookieStore.get(THEME_STORAGE_KEY)?.value);

  return (
    <html
      lang={SERVICES_ENABLED ? "vi" : "en"}
      className={`${inter.variable} ${inter.className} h-full antialiased ${theme}`}
      data-theme={theme}
      suppressHydrationWarning>
      <head>
        <ThemeHeadScript />
      </head>
      <body className="min-h-full bg-background font-sans text-foreground">
        <ThemeProvider initialTheme={theme}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
