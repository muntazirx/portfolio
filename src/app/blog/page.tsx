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
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "Muntazir Mehdi — Writing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing · Muntazir Mehdi",
    description,
    images: ["/og/home.png"],
  },
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <div className="page">
      <header className="page-header flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="heading-page">Writing</h1>
          <p className="mt-2 text-copy text-muted">
            Lab reviews, exam notes, and writeups from VMs I&apos;ve been testing.
          </p>
        </div>

        <a
          href="/feed.xml"
          className="unstyled text-meta hover:text-heading inline-flex items-center gap-1 transition-colors shrink-0"
        >
          <Rss className="size-3" aria-hidden="true" />
          <span>RSS</span>
        </a>
      </header>

      <PostList posts={posts} headingLevel="h2" />
    </div>
  );
}
