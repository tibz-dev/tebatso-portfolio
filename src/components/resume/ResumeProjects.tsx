import { PROJECTS } from "@/lib/data/projects";
import { Section } from "./Section";

const CV_PROJECT_IDS = ["quotesnap", "conference-management-tool", "payrail", "branchguard", "cpu-scheduling"];

export function ResumeProjects() {
  const projects = CV_PROJECT_IDS.flatMap((id) => PROJECTS.filter((project) => project.id === id));
  return (
    <Section title="Software Engineering Projects">
      <div className="space-y-4">
        {projects.map((project) => (
          <article key={project.id} className="min-w-0 break-inside-avoid">
            <h3 className="text-sm font-semibold print:text-black">{project.title} · {project.status}</h3>
            <p className="mt-1 text-sm text-[var(--color-text-muted)] print:text-gray-700">{project.overview}</p>
            <p className="mt-1 text-xs text-[var(--color-text-muted)] print:text-gray-700">{project.technologies.join(", ")}</p>
            <div className="mt-1 flex flex-wrap gap-3 text-xs">
              {project.githubUrl && <a className="underline" href={project.githubUrl}>Source code</a>}
              {project.apiUrl && <a className="underline" href={project.apiUrl}>Backend API</a>}
              {project.liveUrl && <a className="underline" href={project.liveUrl}>Live project</a>}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
