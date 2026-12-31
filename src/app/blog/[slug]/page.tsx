import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BlogToc from "@/components/BlogToc";
import ViewCounter from "@/components/ViewCounter";
import { siteMeta } from "@/data/site";
import { compactReadTime, formatPostDate } from "@/lib/format";
import { getPublicImageSize } from "@/lib/images";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";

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
  const shareImage = post.ogImage ?? post.imageSrc;
  const shareSize = shareImage ? getPublicImageSize(shareImage) : null;
  const useLargeCard = shareSize
    ? shareSize.width >= 600 && shareSize.width > shareSize.height
    : false;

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
      images: shareImage
        ? [
            {
              url: `https://muntazirmehdi.com${shareImage}`,
              ...(shareSize ?? {}),
              alt: post.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: useLargeCard ? "summary_large_image" : "summary",
      title: post.title,
      description,
      images: shareImage ? [`https://muntazirmehdi.com${shareImage}`] : undefined,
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
  const readTime = compactReadTime(post.readingTime);

  const shareImage = post.ogImage ?? post.imageSrc;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: `https://muntazirmehdi.com/blog/${slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://muntazirmehdi.com/blog/${slug}`,
    },
    datePublished: post.date ?? `${post.year}-01-01`,
    dateModified: post.date ?? `${post.year}-01-01`,
    author: {
      "@type": "Person",
      name: siteMeta.name,
      url: "https://muntazirmehdi.com",
    },
    image: shareImage
      ? `https://muntazirmehdi.com${shareImage}`
      : undefined,
    keywords: post.keywords?.join(", "),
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
      <div className="page article-shell">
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

        <article className="article-body">
          <BackToWriting className="lg:hidden mb-6" />

          <header className="article-header">
            <div className="text-meta">
              {[formattedDate, readTime].filter(Boolean).join(" · ")}
              <ViewCounter slug={slug} />
            </div>

            <h1 className="mt-3 heading-display">{post.title}</h1>

            {post.description && (
              <p className="mt-3 text-prose text-muted">{post.description}</p>
            )}
          </header>

          <div className="prose-blog">{post.content}</div>

          <nav
            aria-label="Post navigation"
            className="mt-12 pt-12 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-6"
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
      className={`unstyled group inline-flex items-center gap-1 text-meta hover:text-heading transition-colors ${className}`}
    >
      <ArrowLeft className="size-3" aria-hidden="true" />
      <span>All writing</span>
    </Link>
  );
}

async function PrevNext({ slug }: { slug: string }) {
  const posts = await getAllPosts();
  const index = posts.findIndex((w) => w.slug === slug);
  // Posts are newest first: "Previous" is the older post (index + 1) and
  // "Next" is the newer one (index - 1), matching standard blog navigation.
  const prev =
    index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined;
  const next = index > 0 ? posts[index - 1] : undefined;
  return (
    <>
      <div className="min-w-0">
        {prev && (
          <Link href={`/blog/${prev.slug}`} className="unstyled group block">
            <span className="eyebrow inline-flex items-center gap-1 group-hover:text-heading transition-colors">
              <ArrowLeft className="size-3" aria-hidden="true" />
              <span>Previous</span>
            </span>
            <span className="mt-2 block row-title group-hover:text-accent transition-colors">
              {prev.title}
            </span>
          </Link>
        )}
      </div>
      <div className="min-w-0 sm:text-right">
        {next && (
          <Link href={`/blog/${next.slug}`} className="unstyled group block">
            <span className="eyebrow inline-flex items-center sm:justify-end gap-1 group-hover:text-heading transition-colors">
              <span>Next</span>
              <ArrowRight className="size-3" aria-hidden="true" />
            </span>
            <span className="mt-2 block row-title group-hover:text-accent transition-colors">
              {next.title}
            </span>
          </Link>
        )}
      </div>
    </>
  );
}
