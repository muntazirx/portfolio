import Link from "next/link";
import type { BlogPost } from "@/lib/mdx";
import { compactReadTime, formatPostDate } from "@/lib/format";

type Props = {
  posts: Omit<BlogPost, "content">[];
  /** Heading level for post titles, so the outline stays correct on each page. */
  headingLevel?: "h2" | "h3";
};

/** Post rows shared by the homepage and /blog so both look the same. */
export default function PostList({ posts, headingLevel = "h2" }: Props) {
  const Heading = headingLevel;

  if (posts.length === 0) {
    return <p className="text-sm text-muted">No posts yet.</p>;
  }

  return (
    <ul className="index-list space-y-6">
      {posts.map((post) => {
        const meta = [
          formatPostDate(post.date, post.year),
          compactReadTime(post.readingTime),
        ]
          .filter(Boolean)
          .join(" · ");

        return (
          <li key={post.slug} className="index-item">
            <Link href={`/blog/${post.slug}`} className="unstyled group block">
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                <Heading className="text-[0.95rem] font-medium text-heading group-hover:text-accent transition-colors leading-snug">
                  {post.title}
                </Heading>
                <span className="hidden sm:block leader-line" aria-hidden="true" />
                <span className="mono text-xs text-muted shrink-0">{meta}</span>
              </div>
              {post.description && (
                <p className="mt-2 text-sm text-foreground leading-relaxed max-w-[62ch]">
                  {post.description}
                </p>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
