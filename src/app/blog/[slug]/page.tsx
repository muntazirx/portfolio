import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BlogToc from "@/components/BlogToc";
import ViewCounter from "@/components/ViewCounter";
import { siteMeta } from "@/data/site";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatPostDate } from "@/lib/format";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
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

  const formattedDate = formatPostDate(post.date, post.year);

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
      <div className="page max-w-[1040px] grid grid-cols-1 lg:grid-cols-[13rem_minmax(0,68ch)] lg:justify-center gap-12">
        <aside className="hidden lg:block">
          <div className="sticky top-12 space-y-8">
            <BackToWriting />

            <section>
              <div className="eyebrow mb-3">Contents</div>
              <Suspense fallback={null}>
                <BlogToc />
              </Suspense>
            </section>
          </div>
        </aside>

        <article className="min-w-0 max-w-[68ch] mx-auto lg:mx-0 w-full">
          <BackToWriting className="lg:hidden mb-6" />

          <header className="pb-8 mb-8 border-b border-border">
            <div className="mono text-xs text-muted">
              {[formattedDate, post.readingTime].filter(Boolean).join(" · ")}
              <ViewCounter slug={slug} />
            </div>

            <h1 className="mt-3 text-2xl sm:text-[1.85rem] font-medium text-heading leading-[1.28] tracking-[-0.025em]">
              {post.title}
            </h1>

            {post.description && (
              <p className="mt-3 text-[0.95rem] text-muted leading-relaxed">
                {post.description}
              </p>
            )}
          </header>

          <div className="prose-blog">{post.content}</div>

          <nav
            aria-label="Post navigation"
            className="mt-12 pt-12 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm"
          >
            <PrevNext slug={slug} />
          </nav>
        </article>
      </div>
    </>
  );
}

function BackToWriting({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/blog"
      className={`unstyled group inline-flex items-center gap-1.5 mono text-xs text-muted hover:text-heading transition-colors ${className}`}
    >
      <ArrowLeft
        className="h-3 w-3 transition-transform group-hover:-translate-x-0.5"
        aria-hidden="true"
      />
      <span>All writing</span>
    </Link>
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
            className="unstyled group block text-heading hover:text-accent transition-colors"
          >
            <span className="eyebrow">Previous</span>
            <span className="mt-1 flex items-start gap-1.5 leading-snug">
              <ArrowLeft className="h-3.5 w-3.5 mt-[0.2em] shrink-0" aria-hidden="true" />
              <span>{prev.title}</span>
            </span>
          </Link>
        )}
      </div>
      <div className="min-w-0 sm:text-right">
        {next && (
          <Link
            href={`/blog/${next.slug}`}
            className="unstyled group block text-heading hover:text-accent transition-colors"
          >
            <span className="eyebrow">Next</span>
            <span className="mt-1 flex items-start sm:justify-end gap-1.5 leading-snug">
              <span>{next.title}</span>
              <ArrowRight className="h-3.5 w-3.5 mt-[0.2em] shrink-0" aria-hidden="true" />
            </span>
          </Link>
        )}
      </div>
    </>
  );
}
