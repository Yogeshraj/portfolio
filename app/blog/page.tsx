import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical articles on JavaScript, React, Next.js, web performance, and frontend architecture — written by a Senior Frontend Engineer.",
  openGraph: {
    title: "Blog | Yogesh Raj Kabilan",
    description:
      "Technical articles on JavaScript, React, Next.js, web performance, and frontend architecture.",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      <div className="mb-16 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Blog<span className="text-accent">.</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Deep dives into JavaScript, React architecture, web performance, and
          the evolving frontend landscape. Written from 8+ years of hands-on
          experience.
        </p>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:bg-accent/5 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <time>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
                <span>·</span>
                <span>{post.readingTime}</span>
              </div>
              <h2 className="mt-2 text-lg font-bold group-hover:text-accent transition-colors">
                {post.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {post.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <svg
              className="hidden h-5 w-5 flex-shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent md:block"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-16 rounded-xl border border-border bg-card p-8 text-center">
        <p className="text-lg font-semibold">Want more technical insights?</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Follow me on LinkedIn for regular posts on frontend engineering.
        </p>
        <a
          href="https://linkedin.com/in/Yogeshraj kabilan"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
        >
          Connect on LinkedIn
        </a>
      </div>
    </div>
  );
}
