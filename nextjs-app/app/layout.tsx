import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { client } from "@/sanity/lib/client";
import { personLayoutQuery, settingsQuery } from "@/sanity/lib/queries";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(settingsQuery);

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings?.siteTitle ?? "Portfolio",
      template: `%s | ${settings?.siteTitle ?? "Portfolio"}`,
    },
    description: settings?.siteDescription ?? "",
    openGraph: {
      type: "website",
      locale: "en_US",
      url: siteUrl,
      siteName: settings?.siteTitle ?? "Portfolio",
      title: settings?.siteTitle ?? "Portfolio",
      description: settings?.siteDescription ?? "",
    },
    alternates: {
      canonical: siteUrl,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [person, settings] = await Promise.all([
    client.fetch(personLayoutQuery),
    client.fetch(settingsQuery),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings?.siteTitle ?? "Portfolio",
    url: siteUrl,
  };

  return (
    <html lang="en" className={`${manrope.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-accent focus:text-base"
        >
          Skip to content
        </a>
        <Header name={person?.name ?? "Portfolio"} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer name={person?.name ?? "Portfolio"} />
      </body>
    </html>
  );
}
