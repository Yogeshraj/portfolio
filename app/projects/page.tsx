import type { Metadata } from "next";
import Link from "next/link";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies and projects showcasing frontend engineering expertise — e-commerce optimization, task management platforms, and mobile applications.",
  openGraph: {
    title: "Projects | Yogesh Raj Kabilan",
    description:
      "Case studies and projects showcasing frontend engineering expertise.",
  },
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <div className="mb-16 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Projects<span className="text-accent">.</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          A collection of projects and case studies that showcase my approach to
          frontend engineering — from performance optimization to building
          products from scratch.
        </p>
      </div>

      <div className="space-y-6">
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group flex flex-col gap-6 rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:bg-accent/5 md:flex-row md:p-8"
          >
            {/* Number */}
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-muted text-lg font-bold text-accent">
              {String(index + 1).padStart(2, "0")}
            </div>

            {/* Content */}
            <div className="flex-1">
              <h2 className="text-xl font-bold group-hover:text-accent transition-colors">
                {project.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {/* Tech */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Impact preview */}
              {project.impact.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-4">
                  {project.impact.slice(0, 2).map((item) => (
                    <span
                      key={item}
                      className="text-xs text-accent font-medium"
                    >
                      ✦ {item}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Arrow */}
            <div className="hidden items-center md:flex">
              <svg
                className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
