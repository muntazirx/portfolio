import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/mdx";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://muntazirmehdi.com";
  const posts = await getAllPosts();
  const latestPostDate = posts[0]
    ? new Date(posts[0].date ?? `${posts[0].year}-01-01`)
    : undefined;

  const blogPosts = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date ?? `${post.year}-01-01`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: latestPostDate,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: latestPostDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cv`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...blogPosts,
  ];
}
