import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";

const SITE_URL = "https://aether.studio";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AETHER — Creative Technology Studio",
    template: "%s — AETHER",
  },
  description:
    "AETHER is a creative technology studio crafting digital experiences at the intersection of design, engineering, and human emotion. We build products, platforms, and brands for the world's most ambitious companies.",
  keywords: [
    "creative technology studio",
    "digital experience design",
    "web development",
    "brand design",
    "UX design",
    "product design",
    "AETHER",
  ],
  authors: [{ name: "AETHER Studio" }],
  creator: "AETHER Studio",
  publisher: "AETHER Studio",
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "AETHER",
    title: "AETHER — Creative Technology Studio",
    description:
      "Crafting digital experiences at the intersection of design, engineering, and human emotion.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "AETHER — Creative Technology Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AETHER — Creative Technology Studio",
    description:
      "Crafting digital experiences at the intersection of design, engineering, and human emotion.",
    images: ["/og-image.svg"],
    creator: "@aetherstudio",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: { canonical: SITE_URL },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.svg", type: "image/svg+xml", sizes: "192x192" },
      { url: "/icon-512.svg", type: "image/svg+xml", sizes: "512x512" },
    ],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06060a" },
    { media: "(prefers-color-scheme: light)", color: "#f8f8f4" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function() {
  try {
    var s = localStorage.getItem('aether-theme');
    if (s === 'light') document.documentElement.setAttribute('data-theme', 'light');
    else if (s === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else if (window.matchMedia('(prefers-color-scheme: light)').matches) document.documentElement.setAttribute('data-theme', 'light');
  } catch(e) {}
})();
`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AETHER Studio",
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.svg`,
  description:
    "AETHER is a creative technology studio crafting digital experiences at the intersection of design, engineering, and human emotion.",
  foundingDate: "2019",
  sameAs: [
    "https://twitter.com/aetherstudio",
    "https://linkedin.com/company/aetherstudio",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "hello@aether.studio",
      areaServed: "Worldwide",
      availableLanguage: ["en"],
    },
  ],
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Rua das Janelas Verdes 12",
      addressLocality: "Lisbon",
      addressCountry: "PT",
      postalCode: "1200-690",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "2-1-1 Nishi-Shinjuku, Shinjuku",
      addressLocality: "Tokyo",
      addressCountry: "JP",
      postalCode: "163-8001",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <div className="noise-overlay" aria-hidden="true" />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
