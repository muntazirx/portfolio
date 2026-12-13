import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import { getAllPosts } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Writing · Muntazir Mehdi",
  description:
    "Notes and writeups by Muntazir Mehdi on labs, exams and security experiments.",
  keywords: [
    "cybersecurity blog",
    "security labs",
    "CRTO",
    "CPTS",
    "BTL1",
    "Active Directory",
    "pivoting",
  ],
  alternates: {
    canonical: "https://muntazirmehdi.com/blog",
  },
  openGraph: {
    title: "Writing · Muntazir Mehdi",
    description:
      "Notes and writeups by Muntazir Mehdi on labs, exams and security experiments.",
    type: "website",
    url: "https://muntazirmehdi.com/blog",
  },
  twitter: {
    card: "summary",
    title: "Writing · Muntazir Mehdi",
    description:
      "Notes and writeups by Muntazir Mehdi on labs, exams and security experiments.",
    images: ["/profile.png"],
  },
};

function formatFullDate(date?: string, year?: string): string {
  if (!date) return year ?? "";
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return year ?? date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function compactReadTime(rt?: string): string {
  if (!rt) return "";
  return rt.replace(/\s*read$/i, "");
}

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <div className="max-w-[700px] mx-auto px-5 sm:px-6 pt-12 sm:pt-16 pb-20">
      <header className="pb-10 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-medium text-heading tracking-[-0.025em]">
            Writing
          </h1>
          <p className="mt-2 text-sm text-muted max-w-lg leading-relaxed">
            Notes from labs, exams, and mistakes I do not want to repeat.
          </p>
        </div>

        <a
          href="/feed.xml"
          className="unstyled mono text-xs text-muted hover:text-heading inline-flex items-center gap-1.5 transition-colors shrink-0"
        >
          <Rss className="h-3.5 w-3.5" aria-hidden="true" />
          <span>RSS</span>
        </a>
      </header>

      <div className="pt-10">
        {posts.length === 0 ? (
          <p className="text-sm text-muted">No posts yet.</p>
        ) : (
          <ul className="index-list space-y-8">
            {posts.map((post) => {
              const dateLabel = formatFullDate(post.date, post.year);
              const rt = compactReadTime(post.readingTime);
              const meta = [dateLabel, rt].filter(Boolean).join(" · ");

              return (
                <li key={post.slug} className="index-item">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="unstyled group block"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                      <h2 className="text-[1rem] font-medium text-heading group-hover:text-accent transition-colors leading-snug">
                        {post.title}
                      </h2>
                      <span
                        className="hidden sm:block leader-line min-w-[24px]"
                        aria-hidden="true"
                      />
                      <span className="mono text-xs text-muted shrink-0">
                        {meta}
                      </span>
                    </div>
                    {post.description && (
                      <p className="mt-2 text-[0.89rem] text-foreground leading-relaxed max-w-[62ch]">
                        {post.description}
                      </p>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
