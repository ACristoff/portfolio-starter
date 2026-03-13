import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/lib/client";
import { personQuery, settingsQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/utils";
import { PortableTextBody } from "@/components/portable-text/PortableTextComponents";
import type { Metadata } from "next";

export const revalidate = 300;

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(settingsQuery);
  return {
    title: "About",
    description: "Learn more about who I am and what I do.",
    openGraph: {
      url: `${siteUrl}/about`,
      siteName: settings?.siteTitle ?? "Portfolio",
      title: "About",
    },
    alternates: { canonical: `${siteUrl}/about` },
  };
}

export default async function AboutPage() {
  const person = await client.fetch(personQuery);
  if (!person) return null;

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      {/* Avatar + Name */}
      <div className="flex flex-col items-center text-center">
        {person.avatar?.asset && (
          <Image
            src={urlFor(person.avatar).width(200).height(200).quality(85).url()}
            alt={person.avatar.alt ?? person.name}
            width={200}
            height={200}
            className="rounded-full"
            priority
          />
        )}
        <h1 className="mt-6 font-heading text-4xl font-bold">{person.name}</h1>
        {person.roles && person.roles.length > 0 && (
          <p className="mt-2 text-lg text-muted">{person.roles.join(" / ")}</p>
        )}
      </div>

      {/* Bio */}
      {person.bio && (
        <div className="mt-10">
          <PortableTextBody value={person.bio} />
        </div>
      )}

      {/* Socials */}
      {person.socials && person.socials.length > 0 && (
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {person.socials.map((social: { label: string; url: string; newTab?: boolean }) => (
            <a
              key={social.url}
              href={social.url}
              target={social.newTab ? "_blank" : undefined}
              rel={social.newTab ? "noopener noreferrer" : undefined}
              className="rounded-lg border border-border px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
            >
              {social.label}
            </a>
          ))}
        </div>
      )}

      {/* Projects link */}
      <div className="mt-12 text-center">
        <Link
          href="/projects"
          className="text-accent hover:text-accent-hover text-sm"
        >
          View my projects &rarr;
        </Link>
      </div>
    </section>
  );
}
