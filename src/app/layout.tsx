import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { COMPANY } from "@/lib/site-data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: `${COMPANY.name} — E-Waste Management, Metal Recovery & Refurbishment`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.subheadline,
  keywords: [
    "Arise Green Solutions",
    "e-waste management",
    "metal recycling",
    "resource recovery",
    "electronics refurbishment",
    "IT asset disposal",
    "ITAD",
    "circular economy",
    "corporate e-waste recycling",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY.siteUrl,
    siteName: COMPANY.name,
    title: `${COMPANY.name} — ${COMPANY.tagline}`,
    description: COMPANY.subheadline,
   images: [{ url: "/images/opengraph-image.jpeg", width: 1200, height: 630, alt: "Arise Green Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} — ${COMPANY.tagline}`,
    description: COMPANY.subheadline,
    images: ["/images/opengraph-image.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#123D2D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.legalName,
    url: COMPANY.siteUrl,
    description: COMPANY.positioning,
    slogan: COMPANY.tagline,
    email: COMPANY.provisionalPrimaryEmail,
    sameAs: [],
  };

  return (
    <html lang="en" data-scroll-behaviour="smooth" className={`${sora.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal antialiased">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LYEE5LNL3Q"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-LYEE5LNL3Q');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-copper focus:text-forest-deep focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
