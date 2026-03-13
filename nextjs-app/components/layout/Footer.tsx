export function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t border-border py-8 text-center text-sm text-muted">
      <div className="mx-auto max-w-5xl px-6">
        <p>
          &copy; {new Date().getFullYear()} {name}. Built with Next.js
          &amp; Sanity.
        </p>
      </div>
    </footer>
  );
}
