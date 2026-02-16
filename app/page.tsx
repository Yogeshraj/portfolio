import Link from "next/link";
import { getAllProjects } from "@/lib/projects";
import { getAllPosts } from "@/lib/blog";
import { EXPERTISE, SITE_CONFIG } from "@/lib/constants";
import { TextReveal } from "@/components/TextReveal";
import { MetricItem } from "@/components/MetricItem";
import ArchitectIllustration from "@/components/ArchitectIllustration";

export default function HomePage() {
  const projects = getAllProjects();
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-linear-to-br from-accent/5 via-transparent to-transparent" />
        {/* <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 select-none pointer-events-none opacity-[0.02] text-[20vw] font-black mono leading-none transform -rotate-12">
          YOGESH
        </div> */}
        {/* <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32 lg:py-40 flex"> */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center z-10 relative mx-auto max-w-6xl px-6 py-14 md:py-24 lg:py-32">
          <div className="lg:col-span-7 transition-all duration-1000 transform">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Available for selective consulting
            </div>
            {/* <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Building scalable, high-performance web applications{" "}
              <span className="text-accent">with precision.</span>
            </h1> */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-px bg-(--accent)" />
              <span className="mono text-xs uppercase tracking-[0.3em] font-bold text-(--accent)">
                <TextReveal text="Senior Frontend Developer" delay={200} />
              </span>
            </div>
            <h1 className="leading-[0.85] mb-12">
              <TextReveal text="BUILDING" delay={400} /> <br />
              <span
                className="text-outline text-transparent opacity-80"
                style={{ WebkitTextStroke: "2px var(--foreground)" }}
              >
                <TextReveal text="RESILIENT" delay={600} />
              </span>{" "}
              <br />
              <TextReveal text="SYSTEMS." delay={800} />
            </h1>
            {/* <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Senior Frontend Engineer specializing in React, Next.js &
              TypeScript. I design systems that are fast, maintainable, and
              built for scale.
            </p> */}
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              I architect high-performance React ecosystems and design systems{" "}
              {/* <br /> */}
              that scale. Engineering clarity from industrial complexity.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                View Projects
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/consulting"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted"
              >
                Let&apos;s Connect
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            {/* Final */}
            {/* <ResilientGrid /> */}
            {/* <CircuitFlowIllustration /> */}
            {/* <SystemBlueprint /> */}
            <ArchitectIllustration />
          </div>
        </div>
        {/* <div
          className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-opacity duration-1000 delay-1000`}
        >
          <a
            href="#projects"
            className="flex flex-col items-center gap-4 mono text-[10px] opacity-40 hover:opacity-100 transition-opacity uppercase tracking-[0.5em] group"
          >
            <span className="[writing-mode:vertical-lr]">SCROLL</span>
            <div className="w-px h-16 bg-linear-to-b from-accent to-transparent group-hover:h-24 transition-all duration-500" />
          </a>
        </div> */}
      </section>

      {/* <MetricsBand /> */}

      {/* ===== ABOUT SNAPSHOT ===== */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-2 md:items-center grid-cols-1 lg:grid-cols-12 lg:gap-24 items-center ">
            <div className="lg:col-span-7">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">
                About
              </h2>
              <p className="mt-4 text-3xl font-bold tracking-tight">
                Engineer at heart, architect by practice.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                With 8+ years in frontend engineering, I&apos;ve shipped
                products used by millions. Currently working as a Programmer
                Analyst on a large-scale e-commerce platform, I focus on
                performance, scalable architecture, and developer experience.
              </p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                My trajectory: Senior Engineer → Tech Lead → Principal Engineer.
                I write about JavaScript, React patterns, and the future of web
                development.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors hover:underline"
              >
                Read my full story →
              </Link>
            </div>
            <div className="relative lg:col-span-5 ">
              <div className="border border-(--divider) bg-(--background)/40 backdrop-blur-xl p-1">
                <div className="border border-(--divider) divide-y divide-(--divider)">
                  <MetricItem label="Experience" value="08+" unit="YRS" />
                  <MetricItem label="Performance Gain" value="40%" unit="INC" />
                  <MetricItem
                    label="Primary Stack"
                    value="React / Next.js"
                    unit="SYS"
                  />
                  <MetricItem label="Availability" value="ACTIVE" unit="STTS" />
                </div>
              </div>

              <div className="mt-8 flex justify-between items-center px-2">
                <div className="flex items-center gap-4">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                  <span className="mono text-[10px] opacity-40 uppercase tracking-widest">
                    Global Node Sync
                  </span>
                </div>
                <span className="mono text-[10px] opacity-40 uppercase tracking-widest">
                  v.2026.02
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CORE EXPERTISE ===== */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Expertise
            </h2>
            <p className="mt-4 text-3xl font-bold tracking-tight">
              Core engineering pillars.
            </p>
            <p className="mt-3 text-muted-foreground">
              Four areas where I deliver the most impact and continue to deepen
              my expertise.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {EXPERTISE.map((item) => (
              <div
                key={item.title}
                className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/30 hover:bg-accent/5"
              >
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SELECTED PROJECTS ===== */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">
                Projects
              </h2>
              <p className="mt-4 text-3xl font-bold tracking-tight">
                Selected case studies.
              </p>
            </div>
            <Link
              href="/projects"
              className="hidden text-sm font-medium text-accent hover:underline md:inline-flex"
            >
              View all projects →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:bg-accent/5"
              >
                <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link
              href="/projects"
              className="text-sm font-medium text-accent hover:underline"
            >
              View all projects →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FREELANCE TEASER ===== */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Consulting
            </h2>
            <p className="mt-4 text-3xl font-bold tracking-tight">
              Need expert frontend help?
            </p>
            <p className="mt-4 text-muted-foreground">
              I take on selective consulting projects — React/Next.js
              development, performance audits, architecture reviews, and
              frontend system design. Currently working full-time, available for
              focused engagements.
            </p>
            <Link
              href="/consulting"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              Learn More
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WRITING & INSIGHTS ===== */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">
                Blog
              </h2>
              <p className="mt-4 text-3xl font-bold tracking-tight">
                Writing & insights.
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden text-sm font-medium text-accent hover:underline md:inline-flex"
            >
              All articles →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:bg-accent/5"
              >
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <time>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                  <span>·</span>
                  <span>{post.readingTime}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {post.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link
              href="/blog"
              className="text-sm font-medium text-accent hover:underline"
            >
              All articles →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="mb-12">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Testimonials
            </h2>
            <p className="mt-4 text-3xl font-bold tracking-tight">
              What people say.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  "Yogesh's performance optimization work was exceptional. Our Lighthouse scores went from the 40s to consistently above 90. The impact on conversion rates was measurable within weeks.",
                name: "Priya Sharma",
                role: "Engineering Manager, E-Commerce Platform",
              },
              {
                quote:
                  "A rare engineer who combines deep technical skill with strong communication. Yogesh's architecture reviews are thorough, actionable, and always delivered with context that helps the team learn.",
                name: "Rahul Mehta",
                role: "CTO, SaaS Startup",
              },
              {
                quote:
                  "Working with Yogesh on our design system was a turning point. He brought structure and scalability to our component library that has paid dividends across every product team.",
                name: "Sarah Chen",
                role: "Head of Product Design",
              },
            ].map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-xl border border-border bg-background p-6"
              >
                <svg
                  className="h-8 w-8 text-accent/30"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
                </svg>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {testimonial.quote}
                </p>
                <div className="mt-4 border-t border-border pt-4">
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section>
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-accent/10 via-card to-card p-12 text-center md:p-16">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Let&apos;s build something{" "}
              <span className="text-accent">great</span> together.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Whether you need a performance audit, architecture review, or a
              full-stack web application — I&apos;m here to help.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={`mailto:${SITE_CONFIG.links.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                Get in Touch
              </a>
              <a
                href={SITE_CONFIG.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
