import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import MdxAnchor from "@/components/MdxAnchor";

const contentDir = path.join(process.cwd(), "content/blog");

type HastNode = {
  type?: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function extractText(node: HastNode): string {
  if (node.type === "text" && typeof node.value === "string") {
    return node.value;
  }
  if (!Array.isArray(node.children)) return "";
  return node.children.map(extractText).join("");
}

function rehypeHeadingIds() {
  return (tree: HastNode) => {
    const counts = new Map<string, number>();

    const visit = (node: HastNode) => {
      if (
        node.type === "element" &&
        (node.tagName === "h2" || node.tagName === "h3")
      ) {
        if (!node.properties?.id) {
          const base = slugifyHeading(extractText(node));
          if (base) {
            const seen = counts.get(base) ?? 0;
            counts.set(base, seen + 1);
            const id = seen === 0 ? base : `${base}-${seen}`;
            node.properties = { ...(node.properties ?? {}), id };
          }
        }
      }
      if (Array.isArray(node.children)) {
        node.children.forEach(visit);
      }
    };

    visit(tree);
  };
}

export type BlogPost = {
  slug: string;
  title: string;
  year: string;
  date?: string;
  readingTime?: string;
  imageSrc?: string;
  /** Optional dedicated 1200x630 social card; falls back to imageSrc. */
  ogImage?: string;
  description?: string;
  keywords?: string[];
  content: React.ReactNode;
};

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const filePath = path.join(contentDir, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const source = fs.readFileSync(filePath, "utf8");

  const { content, frontmatter } = await compileMDX<{
    title: string;
    year: string;
    date?: string;
    readingTime?: string;
    imageSrc?: string;
    ogImage?: string;
    description?: string;
    keywords?: string[];
  }>({
    source,
    components: { Image, pre: CodeBlock, a: MdxAnchor },
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        rehypePlugins: [
          rehypeHeadingIds,
          [
            rehypePrettyCode,
            {
              theme: "github-dark",
              // Use the site surface color so the code area matches its header bar.
              keepBackground: false,
            },
          ],
        ],
      },
    },
  });

  return {
    slug,
    content,
    title: frontmatter.title,
    year: frontmatter.year,
    date: frontmatter.date,
    readingTime: frontmatter.readingTime,
    imageSrc: frontmatter.imageSrc,
    ogImage: frontmatter.ogImage,
    description: frontmatter.description,
    keywords: frontmatter.keywords,
  };
}

export async function getAllPosts(): Promise<Omit<BlogPost, "content">[]> {
  if (!fs.existsSync(contentDir)) {
    return [];
  }

  const files = fs.readdirSync(contentDir);
  const posts = files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const source = fs.readFileSync(path.join(contentDir, file), "utf8");
      const { data } = matter(source);

      return {
        slug,
        title: String(data.title ?? ""),
        year: String(data.year ?? ""),
        date: data.date ? String(data.date) : undefined,
        readingTime: data.readingTime ? String(data.readingTime) : undefined,
        imageSrc: data.imageSrc ? String(data.imageSrc) : undefined,
        ogImage: data.ogImage ? String(data.ogImage) : undefined,
        description: data.description ? String(data.description) : undefined,
        keywords: Array.isArray(data.keywords)
          ? data.keywords.map(String)
          : undefined,
      };
    });

  return posts.sort((a, b) => {
    const aDate = a.date ?? `${a.year}-01-01`;
    const bDate = b.date ?? `${b.year}-01-01`;
    return new Date(bDate).getTime() - new Date(aDate).getTime();
  });
}
