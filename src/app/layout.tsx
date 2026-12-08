import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_META } from "@/data/portfolio";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { SkipLink } from "@/components/SkipLink";
import { SiteNav } from "@/components/SiteNav";
import { FooterSection } from "@/components/FooterSection";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.url),
  title: SITE_META.title,
  description: SITE_META.description,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/logo.svg?v=5", type: "image/svg+xml" },
      { url: "/favicon-32x32.png?v=5", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico?v=5", sizes: "any" },
    ],
    shortcut: "/favicon.ico?v=5",
    apple: "/apple-touch-icon.png?v=5",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={plusJakarta.variable}>
      <body className={`${plusJakarta.className} bg-paper text-ink antialiased`}>
        <ThemeProvider>
          <LanguageProvider>
            <SkipLink />
            <SiteNav />
            {children}
            <FooterSection />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
