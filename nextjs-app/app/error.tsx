"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span
        aria-hidden
        className="pointer-events-none absolute text-[10rem] font-bold text-foreground/[0.04] select-none sm:text-[14rem]"
      >
        Oops
      </span>
      <h1 className="relative font-heading text-3xl font-bold">
        Something went wrong
      </h1>
      <p className="relative mt-4 max-w-md text-muted">
        An unexpected error occurred. You can try again or head back to the home
        page.
      </p>
      <div className="relative mt-8 flex gap-4">
        <button
          onClick={reset}
          className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-base transition-colors hover:bg-accent-hover"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent"
        >
          Go home
        </Link>
      </div>
    </section>
  );
}
