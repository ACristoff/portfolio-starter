import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/utils";

interface Project {
  title: string;
  slug: { current: string };
  excerpt?: string;
  coverImage?: any;
  tags?: string[];
}

const MAX_VISIBLE_TAGS = 3;

export function ProjectCard({ project }: { project: Project }) {
  const { title, slug, excerpt, coverImage, tags } = project;
  const visibleTags = tags?.slice(0, MAX_VISIBLE_TAGS) ?? [];
  const overflow = (tags?.length ?? 0) - MAX_VISIBLE_TAGS;

  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/40">
      <Link href={`/projects/${slug.current}`}>
        {coverImage?.asset && (
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={urlFor(coverImage).width(800).height(450).quality(80).url()}
              alt={coverImage.alt ?? title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 320px, 360px"
            />
          </div>
        )}
        <div className="p-4">
          <h3 className="font-heading text-lg font-semibold">{title}</h3>
          {excerpt && (
            <p className="mt-1 line-clamp-2 text-sm text-muted">
              {excerpt}
            </p>
          )}
          {visibleTags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {visibleTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-elevated px-2.5 py-0.5 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
              {overflow > 0 && (
                <span className="rounded-full bg-elevated px-2.5 py-0.5 text-xs text-muted">
                  +{overflow}
                </span>
              )}
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
