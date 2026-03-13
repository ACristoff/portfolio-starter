import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import {
  projectBySlugQuery,
  projectSlugsQuery,
  settingsQuery,
} from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/utils";
import { PortableTextBody } from "@/components/portable-text/PortableTextComponents";
import type { Metadata } from "next";

export const revalidate = 60;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs: string[] = await client.fetch(projectSlugsQuery);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [project, settings] = await Promise.all([
    client.fetch(projectBySlugQuery, { slug }),
    client.fetch(settingsQuery),
  ]);
  if (!project) return {};

  return {
    title: project.title,
    description: project.excerpt ?? "",
    openGraph: {
      url: `${siteUrl}/projects/${slug}`,
      siteName: settings?.siteTitle ?? "Portfolio",
      title: project.title,
      description: project.excerpt ?? "",
    },
    alternates: { canonical: `${siteUrl}/projects/${slug}` },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await client.fetch(projectBySlugQuery, { slug });
  if (!project) notFound();

  const publishedDate = project.publishedAt
    ? new Date(project.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <Link
        href="/projects"
        className="text-sm text-muted hover:text-accent transition-colors"
      >
        &larr; All projects
      </Link>

      {project.coverImage?.asset && (
        <div className="relative mt-8 aspect-video overflow-hidden rounded-xl">
          <Image
            src={urlFor(project.coverImage)
              .width(1200)
              .height(675)
              .quality(85)
              .url()}
            alt={project.coverImage.alt ?? project.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>
      )}

      <div className="mt-8">
        <h1 className="font-heading text-3xl font-bold sm:text-4xl">
          {project.title}
        </h1>

        {publishedDate && (
          <time
            dateTime={project.publishedAt}
            className="mt-2 block text-sm text-muted"
          >
            {publishedDate}
          </time>
        )}

        {project.tags && project.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag: string) => (
              <span
                key={tag}
                className="rounded-full bg-elevated px-3 py-1 text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-4 flex gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent hover:text-accent-hover"
              >
                Live site &rarr;
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent hover:text-accent-hover"
              >
                Source code &rarr;
              </a>
            )}
          </div>
        )}

        {project.excerpt && (
          <p className="mt-6 text-lg text-muted">{project.excerpt}</p>
        )}
      </div>

      {project.body && (
        <div className="mt-10 border-t border-border pt-10">
          <PortableTextBody value={project.body} />
        </div>
      )}

      {/* Prev / Next navigation */}
      {(project.prev || project.next) && (
        <nav
          aria-label="Project navigation"
          className="mt-16 flex justify-between border-t border-border pt-8"
        >
          {project.prev ? (
            <Link
              href={`/projects/${project.prev.slug}`}
              className="text-sm text-muted hover:text-accent"
            >
              &larr; {project.prev.title}
            </Link>
          ) : (
            <span />
          )}
          {project.next ? (
            <Link
              href={`/projects/${project.next.slug}`}
              className="text-sm text-muted hover:text-accent text-right"
            >
              {project.next.title} &rarr;
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </article>
  );
}
