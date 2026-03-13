export default function ProjectsLoading() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <header className="mb-12">
        <div className="h-10 w-48 rounded-lg bg-elevated animate-pulse" />
        <div className="mt-3 h-5 w-72 rounded-lg bg-elevated animate-pulse" />
      </header>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="bg-surface rounded-xl overflow-hidden border border-border"
          >
            <div className="aspect-video bg-elevated animate-pulse" />
            <div className="p-4 space-y-3">
              <div className="h-5 w-3/4 rounded bg-elevated animate-pulse" />
              <div className="h-4 w-full rounded bg-elevated animate-pulse" />
              <div className="h-4 w-2/3 rounded bg-elevated animate-pulse" />
              <div className="flex gap-1 pt-1">
                <div className="h-5 w-14 rounded-full bg-elevated animate-pulse" />
                <div className="h-5 w-16 rounded-full bg-elevated animate-pulse" />
                <div className="h-5 w-12 rounded-full bg-elevated animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
