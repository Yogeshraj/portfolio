import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Consulting",
  description:
    "Frontend consulting services — React/Next.js development, performance optimization, architecture reviews, and UI system design by a Senior Frontend Engineer.",
  openGraph: {
    title: "Consulting | Yogesh Raj Kabilan",
    description:
      "Frontend consulting services — React/Next.js development, performance optimization, architecture reviews, and UI system design.",
  },
};

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  code: (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
  ),
  zap: (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  ),
  layers: (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L12 12.75 6.429 9.75m11.142 0l4.179 2.25-9.75 5.25-9.75-5.25 4.179-2.25" />
    </svg>
  ),
  refresh: (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
    </svg>
  ),
  palette: (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008z" />
    </svg>
  ),
};

export default function ConsultingPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      {/* Header */}
      <div className="mb-16">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Consulting<span className="text-accent">.</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          I take on selective frontend consulting projects alongside my
          full-time role. If you need expert help with React, Next.js,
          performance, or architecture — let&apos;s talk.
        </p>
      </div>

      {/* Availability Notice */}
      <div className="mb-12 rounded-xl border border-accent/20 bg-accent/5 p-6">
        <div className="flex items-start gap-3">
          <span className="relative mt-1 flex h-3 w-3 flex-shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
          </span>
          <div>
            <p className="font-semibold">
              Currently available for selective projects
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              I&apos;m working full-time as a Programmer Analyst. I take on
              consulting projects that are well-scoped and align with my
              expertise. I&apos;m transparent about my availability and
              committed to delivering quality work.
            </p>
          </div>
        </div>
      </div>

      {/* What I Help With */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold tracking-tight">What I Help With</h2>
        <p className="mt-3 text-muted-foreground">
          My consulting work focuses on areas where I can deliver the highest
          impact in the shortest time — leveraging 8+ years of frontend
          engineering experience.
        </p>
      </section>

      {/* Services */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold tracking-tight mb-6">Services</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/30"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                {SERVICE_ICONS[service.icon]}
              </div>
              <h3 className="mt-4 text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Engagement Model */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold tracking-tight">Engagement Model</h2>
        <p className="mt-3 text-muted-foreground">
          I offer flexible engagement formats to fit your needs and timeline.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              model: "Project-Based",
              description:
                "Well-defined deliverables with clear scope, timeline, and milestones. Ideal for audits, reviews, and specific feature builds.",
              tag: "Most Popular",
            },
            {
              model: "Part-Time Retainer",
              description:
                "Ongoing support with a fixed number of hours per week. Best for teams that need consistent architectural guidance.",
              tag: null,
            },
            {
              model: "Weekend Sprints",
              description:
                "Intensive focused sessions to tackle specific challenges or kickstart new projects. Quick turnaround, high impact.",
              tag: null,
            },
          ].map((item) => (
            <div
              key={item.model}
              className="relative rounded-xl border border-border bg-card p-6"
            >
              {item.tag && (
                <span className="absolute -top-2.5 right-4 rounded-full bg-accent px-3 py-0.5 text-xs font-medium text-accent-foreground">
                  {item.tag}
                </span>
              )}
              <h3 className="text-lg font-semibold">{item.model}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold tracking-tight">How It Works</h2>
        <div className="mt-6 space-y-4">
          {[
            {
              step: "01",
              title: "Discovery Call",
              description:
                "We discuss your challenges, goals, and timeline. I'll assess if I'm the right fit.",
            },
            {
              step: "02",
              title: "Proposal",
              description:
                "I provide a clear scope, deliverables, timeline, and pricing. No surprises.",
            },
            {
              step: "03",
              title: "Execution",
              description:
                "I deliver high-quality work with regular check-ins and transparent communication.",
            },
            {
              step: "04",
              title: "Handoff",
              description:
                "Clean documentation, knowledge transfer, and follow-up support to ensure continuity.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex gap-4 rounded-xl border border-border bg-card p-5"
            >
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-accent/10 text-sm font-bold text-accent">
                {item.step}
              </span>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl border border-border bg-gradient-to-br from-accent/10 via-card to-card p-8 text-center md:p-12">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          Have a project in mind?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Let&apos;s discuss how I can help. I typically respond within 24
          hours.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${SITE_CONFIG.links.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
            Get in Touch
          </a>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted"
          >
            View My Work →
          </Link>
        </div>
      </section>
    </div>
  );
}
