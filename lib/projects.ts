import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface Project {
  slug: string;
  title: string;
  description: string;
  problem: string;
  approach: string;
  techStack: string[];
  impact: string[];
  github?: string;
  liveUrl?: string;
  coverImage?: string;
  order: number;
}

const projectsDirectory = path.join(process.cwd(), "content", "projects");

export function getAllProjects(): Project[] {
  if (!fs.existsSync(projectsDirectory)) return [];
  const files = fs.readdirSync(projectsDirectory);
  const projects = files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const filePath = path.join(projectsDirectory, file);
      const fileContents = fs.readFileSync(filePath, "utf8");
      const { data } = matter(fileContents);
      return {
        slug,
        title: data.title || "",
        description: data.description || "",
        problem: data.problem || "",
        approach: data.approach || "",
        techStack: data.techStack || [],
        impact: data.impact || [],
        github: data.github || "",
        liveUrl: data.liveUrl || "",
        coverImage: data.coverImage || "",
        order: data.order || 0,
      } as Project;
    })
    .sort((a, b) => a.order - b.order);
  return projects;
}

export function getProjectBySlug(
  slug: string,
): { project: Project; content: string } | null {
  const filePath = path.join(projectsDirectory, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileContents);
  return {
    project: {
      slug,
      title: data.title || "",
      description: data.description || "",
      problem: data.problem || "",
      approach: data.approach || "",
      techStack: data.techStack || [],
      impact: data.impact || [],
      github: data.github || "",
      liveUrl: data.liveUrl || "",
      coverImage: data.coverImage || "",
      order: data.order || 0,
    },
    content,
  };
}
