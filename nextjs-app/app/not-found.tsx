import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span
        aria-hidden
        className="pointer-events-none absolute text-[12rem] font-bold text-foreground/[0.04] select-none sm:text-[16rem]"
      >
        404
      </span>
      <h1 className="relative font-heading text-4xl font-bold">
        Page not found
      </h1>
      <p className="relative mt-4 max-w-md text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="relative mt-8 flex gap-4">
        <Link
          href="/"
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-base transition-colors hover:bg-accent-hover"
        >
          Go home
        </Link>
        <Link
          href="/projects"
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent"
        >
          View projects
        </Link>
      </div>
    </section>
  );
}
