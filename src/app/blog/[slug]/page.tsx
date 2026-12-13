import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BlogToc from "@/components/BlogToc";
import ViewCounter from "@/components/ViewCounter";
import { siteMeta } from "@/data/site";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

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

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return {
      title: "Post Not Found",
      description: "The requested blog post could not be found.",
    };
  }
  const title = `${post.title} | ${siteMeta.name}`;
  const description = post.description ?? post.title ?? siteMeta.tagline;
  const url = `https://muntazirmehdi.com/blog/${slug}`;
  const keywords = post.keywords ? post.keywords.join(", ") : undefined;
  const publishedTime = post.date ?? `${post.year}-01-01`;

  return {
    title,
    description,
    keywords,
    authors: [{ name: siteMeta.name }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description,
      type: "article",
      url,
      publishedTime,
      authors: [siteMeta.name],
      tags: post.keywords,
      images: post.imageSrc
        ? [
            {
              url: `https://muntazirmehdi.com${post.imageSrc}`,
              width: 1200,
              height: 630,
              alt: post.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: post.imageSrc
        ? [`https://muntazirmehdi.com${post.imageSrc}`]
        : undefined,
    },
  };
}

export default async function BlogPost({ params }: Params) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const formattedDate = formatFullDate(post.date, post.year);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date ?? `${post.year}-01-01`,
    author: {
      "@type": "Person",
      name: siteMeta.name,
    },
    description: post.description,
    image: post.imageSrc
      ? `https://muntazirmehdi.com${post.imageSrc}`
      : undefined,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://muntazirmehdi.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Writing",
        item: "https://muntazirmehdi.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://muntazirmehdi.com/blog/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="px-5 sm:px-6 pt-10 sm:pt-14 pb-20 max-w-[1040px] mx-auto grid grid-cols-1 lg:grid-cols-[210px_minmax(0,68ch)] lg:justify-center gap-12">
        <aside className="hidden lg:block">
          <div className="sticky top-12 space-y-8">
            <Link
              href="/blog"
              className="unstyled inline-flex items-center gap-1.5 mono text-xs text-muted hover:text-heading transition-colors group"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Writing</span>
            </Link>

            <section>
              <div className="mono text-[0.68rem] uppercase tracking-wider text-muted mb-3">
                Contents
              </div>
              <Suspense fallback={null}>
                <BlogToc />
              </Suspense>
            </section>
          </div>
        </aside>

        <article className="min-w-0 max-w-[68ch] mx-auto lg:mx-0 w-full">
          <Link
            href="/blog"
            className="lg:hidden unstyled inline-flex items-center gap-1.5 mono text-xs text-muted hover:text-heading transition-colors group mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Writing</span>
          </Link>

          <header className="pb-8 border-b border-[var(--border)]">
            <div className="flex flex-wrap items-center gap-2.5 mono text-xs text-muted">
              <span>{formattedDate}</span>
              {post.readingTime && (
                <>
                  <span className="text-foreground/25" aria-hidden="true">
                    ·
                  </span>
                  <span>{post.readingTime}</span>
                </>
              )}
              <ViewCounter slug={slug} />
            </div>

            <h1 className="mt-3 text-2xl sm:text-[1.85rem] font-medium text-heading leading-[1.28] tracking-[-0.025em]">
              {post.title}
            </h1>

            {post.description && (
              <p className="mt-3.5 text-[0.95rem] text-muted leading-relaxed">
                {post.description}
              </p>
            )}
          </header>

          <div className="prose-blog mt-8">{post.content}</div>

          <hr className="my-12 border-[var(--border)]" />
          <nav
            aria-label="Post navigation"
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm"
          >
            <PrevNext slug={slug} />
          </nav>
        </article>
      </div>
    </>
  );
}

async function PrevNext({ slug }: { slug: string }) {
  const posts = await getAllPosts();
  const index = posts.findIndex((w) => w.slug === slug);
  const prev = index > 0 ? posts[index - 1] : undefined;
  const next =
    index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined;
  return (
    <>
      <div className="min-w-0">
        {prev && (
          <Link
            href={`/blog/${prev.slug}`}
            className="unstyled block text-muted hover:text-heading transition-colors"
          >
            <span className="mono text-[0.68rem] uppercase tracking-wider text-muted/75">
              Previous
            </span>
            <span className="mt-1 block text-heading/90 leading-snug">
              ← {prev.title}
            </span>
          </Link>
        )}
      </div>
      <div className="min-w-0 sm:text-right">
        {next && (
          <Link
            href={`/blog/${next.slug}`}
            className="unstyled block text-muted hover:text-heading transition-colors"
          >
            <span className="mono text-[0.68rem] uppercase tracking-wider text-muted/75">
              Next
            </span>
            <span className="mt-1 block text-heading/90 leading-snug">
              {next.title} →
            </span>
          </Link>
        )}
      </div>
    </>
  );
}
