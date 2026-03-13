import Link from "next/link";
import { ProjectCard } from "@/components/projects/ProjectCard";

interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  coverImage?: any;
  tags?: string[];
}

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-bold">
            Featured Projects
          </h2>
          <Link
            href="/projects"
            className="text-sm text-accent hover:text-accent-hover"
          >
            View all &rarr;
          </Link>
        </div>
      </div>
      <div
        className="scrollbar-none mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6"
        style={{ scrollPaddingLeft: "1.5rem" }}
      >
        {projects.map((project) => (
          <div
            key={project._id}
            className="w-[320px] flex-shrink-0 snap-start sm:w-[360px]"
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
