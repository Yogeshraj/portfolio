import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about my journey as a Senior Frontend Engineer — 8+ years building scalable web applications with React, Next.js, and TypeScript.",
  openGraph: {
    title: "About | Yogesh Raj Kabilan",
    description:
      "Learn about my journey as a Senior Frontend Engineer — 8+ years building scalable web applications with React, Next.js, and TypeScript.",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      {/* Header */}
      <div className="mb-16">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          About <span className="text-accent">me.</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The short version: I build fast, scalable web applications. The long
          version is below.
        </p>
      </div>

      {/* Story */}
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold tracking-tight">
            Professional Story
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I&apos;m a Senior Frontend Engineer with over 8 years of
              experience building web applications that prioritize performance,
              accessibility, and developer experience. My journey started with
              vanilla JavaScript and jQuery, evolved through the Angular and
              React revolutions, and now focuses on the cutting edge of Next.js,
              TypeScript, and modern web architecture.
            </p>
            <p>
              Currently, I work full-time as a Programmer Analyst on a
              large-scale e-commerce platform, where I lead frontend
              architecture decisions, optimize Core Web Vitals for millions of
              users, and mentor junior engineers. It&apos;s the kind of work
              where every millisecond matters and every architectural decision
              compounds over time.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight">Career Journey</h2>
          <div className="mt-6 space-y-6">
            {[
              {
                period: "2022 — Present",
                role: "Programmer Analyst",
                company: "E-Commerce Platform",
                description:
                  "Leading frontend architecture for a platform serving 2M+ monthly users. Driving performance optimization initiatives, mentoring team members, and establishing code quality standards.",
              },
              {
                period: "2019 — 2022",
                role: "Senior Frontend Developer",
                company: "Enterprise SaaS Company",
                description:
                  "Built and maintained a React-based enterprise dashboard used by 500+ organizations. Introduced TypeScript migration, component library, and automated testing practices.",
              },
              {
                period: "2017 — 2019",
                role: "Frontend Developer",
                company: "Digital Agency",
                description:
                  "Delivered 15+ client projects ranging from marketing websites to complex web applications. This is where I developed my obsession with performance and clean code.",
              },
            ].map((role) => (
              <div
                key={role.period}
                className="flex gap-6 rounded-xl border border-border bg-card p-6"
              >
                <div className="hidden w-36 flex-shrink-0 md:block">
                  <span className="text-sm font-mono text-accent">
                    {role.period}
                  </span>
                </div>
                <div>
                  <span className="text-sm font-mono text-accent md:hidden">
                    {role.period}
                  </span>
                  <h3 className="text-lg font-semibold mt-1 md:mt-0">
                    {role.role}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {role.company}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {role.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight">
            Engineering Philosophy
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I believe great software is built on three pillars:{" "}
              <strong className="text-foreground">performance</strong>,{" "}
              <strong className="text-foreground">simplicity</strong>, and{" "}
              <strong className="text-foreground">empathy</strong>.
            </p>
            <p>
              Performance because users deserve fast experiences. Simplicity
              because maintainable code is the foundation of sustainable
              velocity. Empathy because we build for humans — both the end users
              and the engineers who will maintain the code after us.
            </p>
            <p>
              I avoid premature abstraction, write tests for behavior rather
              than implementation, and prefer boring technology stacks that let
              teams ship with confidence. The best code is often the code you
              don&apos;t write.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight">
            What&apos;s Next
          </h2>
          <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              My career trajectory is clear:{" "}
              <strong className="text-foreground">
                Tech Lead → Principal Engineer
              </strong>
              . I&apos;m focused on deepening my expertise in system design,
              cross-team technical leadership, and building engineering cultures
              that attract and retain top talent.
            </p>
            <p>
              I also write regularly about frontend engineering on LinkedIn and
              my blog, sharing the lessons I learn along the way. Teaching is
              the best way to solidify understanding.
            </p>
          </div>
        </section>

        {/* Tech Stack */}
        <section>
          <h2 className="text-2xl font-bold tracking-tight">Tech Stack</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              {
                category: "Frontend",
                items: [
                  "React",
                  "Next.js",
                  "TypeScript",
                  "JavaScript",
                  "Tailwind CSS",
                ],
              },
              {
                category: "State & Data",
                items: ["React Query", "Zustand", "Redux", "GraphQL", "REST"],
              },
              {
                category: "Testing",
                items: [
                  "Jest",
                  "React Testing Library",
                  "Cypress",
                  "Playwright",
                ],
              },
              {
                category: "Tools & Infra",
                items: ["Git", "Vercel", "Docker", "CI/CD", "Figma"],
              },
            ].map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-border bg-card p-5"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-muted px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Resume Download */}
        <div className="flex flex-wrap gap-4 border-t border-border pt-8">
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Resume
          </a>
          <Link
            href="/consulting"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted"
          >
            Work with me →
          </Link>
        </div>
      </div>
    </div>
  );
}
