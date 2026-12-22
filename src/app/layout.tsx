import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_CONFIG } from "@/data/site";
import { buildOrganisationJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.demoBaseUrl),
  ...buildPageMetadata({
    title: "Habitat for Humanity Zambia | Building Strength, Stability and Hope Through Shelter",
    description:
      "Independent digital transformation demonstration for Habitat for Humanity Zambia — showcasing decent affordable housing, WASH, land rights, and community development across Zambia.",
    path: "/",
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = buildOrganisationJsonLd();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
