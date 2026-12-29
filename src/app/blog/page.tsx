import type { Metadata } from "next";
import { Rss } from "lucide-react";
import PostList from "@/components/PostList";
import { getAllPosts } from "@/lib/mdx";

const description = "Lab reviews, exam writeups, and security notes by Muntazir Mehdi.";

export const metadata: Metadata = {
  title: "Writing · Muntazir Mehdi",
  description,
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
    description,
    type: "website",
    url: "https://muntazirmehdi.com/blog",
  },
  twitter: {
    card: "summary",
    title: "Writing · Muntazir Mehdi",
    description,
    images: ["/profile.png"],
  },
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <div className="page">
      <header className="page-header flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-medium text-heading tracking-[-0.025em]">
            Writing
          </h1>
          <p className="mt-2 text-sm text-muted max-w-lg leading-relaxed">
            Lab reviews, exam notes, and writeups from VMs I&apos;ve been testing.
          </p>
        </div>

        <a
          href="/feed.xml"
          className="unstyled mono text-xs text-muted hover:text-heading inline-flex items-center gap-1.5 transition-colors shrink-0"
        >
          <Rss className="h-3 w-3" aria-hidden="true" />
          <span>RSS</span>
        </a>
      </header>

      <PostList posts={posts} headingLevel="h2" />
    </div>
  );
}
