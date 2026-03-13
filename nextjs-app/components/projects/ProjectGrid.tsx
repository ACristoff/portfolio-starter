import { ProjectCard } from "./ProjectCard";

interface Project {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  coverImage?: any;
  tags?: string[];
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  if (!projects || projects.length === 0) {
    return (
      <p className="py-20 text-center text-muted">
        No projects yet. Check back soon.
      </p>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project._id} project={project} />
      ))}
    </div>
  );
}
