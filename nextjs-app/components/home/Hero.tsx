import Link from "next/link";

interface HeroProps {
  name?: string;
  roles?: string[];
}

export function Hero({ name, roles }: HeroProps) {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-7xl">
        {name ?? "Your Name"}
      </h1>
      {roles && roles.length > 0 && (
        <p className="mt-4 text-lg text-muted sm:text-xl">
          {roles.join(" / ")}
        </p>
      )}
      <div className="mt-8">
        <Link
          href="/projects"
          className="rounded-lg bg-accent px-6 py-3 text-sm font-medium text-base transition-colors hover:bg-accent-hover"
        >
          See my work
        </Link>
      </div>
    </section>
  );
}
