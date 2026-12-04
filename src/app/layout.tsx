import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { company } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const title = `${company.name} — ${company.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${company.name}` },
  description: company.description,
  applicationName: company.name,
  keywords: [
    "software development company",
    "web development",
    "Next.js development",
    "React development",
    "Laravel development",
    "mobile app development",
    "custom software development",
    "e-commerce development",
    "API integration",
    "UI/UX design",
    "business automation",
    "Auvrion Technologies",
  ],
  alternates: { canonical: "/" },
  icons: { icon: "/brand/favicon-32x32.png", apple: "/brand/icon-192.png" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: company.name,
    title,
    description: company.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description: company.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#071422",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.legalName,
  alternateName: company.name,
  slogan: company.tagline,
  description: company.description,
  url: siteUrl,
  logo: `${siteUrl}/brand/icon-192.png`,
  email: company.email,
  address: { "@type": "PostalAddress", addressCountry: "PK" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
