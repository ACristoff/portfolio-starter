import { client } from "@/sanity/lib/client";
import { personQuery, featuredProjectsQuery, settingsQuery } from "@/sanity/lib/queries";
import { Hero } from "@/components/home/Hero";
import { ProjectsCarousel } from "@/components/home/ProjectsCarousel";
import type { Metadata } from "next";

export const revalidate = 300;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(settingsQuery);
  return {
    openGraph: {
      url: siteUrl,
      siteName: settings?.siteTitle ?? "Portfolio",
    },
    alternates: { canonical: siteUrl },
  };
}

export default async function HomePage() {
  const [person, projects] = await Promise.all([
    client.fetch(personQuery),
    client.fetch(featuredProjectsQuery),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person?.name,
    url: siteUrl,
    sameAs: person?.socials?.map((s: { url: string }) => s.url) ?? [],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero name={person?.name} roles={person?.roles} />
      {projects?.length > 0 && (
        <ProjectsCarousel projects={projects} />
      )}
    </>
  );
}
