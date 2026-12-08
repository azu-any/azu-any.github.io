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
  authors: [{ name: "Azuany Mila", url: SITE_META.url }],
  creator: "Azuany Mila",
  keywords: [
    "Azuany Mila",
    "Software Engineer",
    "Accessibility",
    "Apple Intern",
    "UDLAP",
    "Swift",
    "visionOS",
    "Core ML",
    "AI",
    "Puebla",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: SITE_META.url,
    siteName: "Azuany Mila",
    title: SITE_META.title,
    description: SITE_META.description,
    locale: "en_US",
    alternateLocale: ["es_MX"],
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Azuany Mila — Building the puzzle, one piece at a time.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
    images: ["/og-image.png"],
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

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Azuany Mila",
  url: SITE_META.url,
  image: `${SITE_META.url}/images/portraits/hero.webp`,
  jobTitle: "Software Engineer",
  description: SITE_META.description,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidad de las Américas Puebla (UDLAP)",
  },
  sameAs: [SITE_META.github, SITE_META.linkedin, SITE_META.readmeBlog],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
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
