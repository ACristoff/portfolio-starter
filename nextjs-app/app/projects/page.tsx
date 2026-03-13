import { client } from "@/sanity/lib/client";
import { projectsQuery, settingsQuery } from "@/sanity/lib/queries";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import type { Metadata } from "next";

export const revalidate = 300;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(settingsQuery);
  return {
    title: "Projects",
    description: "View all projects.",
    openGraph: {
      url: `${siteUrl}/projects`,
      siteName: settings?.siteTitle ?? "Portfolio",
      title: "Projects",
    },
    alternates: { canonical: `${siteUrl}/projects` },
  };
}

export default async function ProjectsPage() {
  const projects = await client.fetch(projectsQuery);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <header className="mb-12">
        <h1 className="font-heading text-4xl font-bold">Projects</h1>
        <p className="mt-2 text-muted">A collection of things I have built.</p>
      </header>
      <ProjectGrid projects={projects} />
    </section>
  );
}
