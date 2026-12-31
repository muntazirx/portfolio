import { getAllPosts } from "@/lib/mdx";
import { siteMeta } from "@/data/site";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function cdata(value: string): string {
  return `<![CDATA[${value.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
}

export async function GET() {
  const posts = await getAllPosts();
  const siteUrl = "https://muntazirmehdi.com";

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${siteMeta.name} · Writing`)}</title>
    <link>${siteUrl}/blog</link>
    <description>${escapeXml(siteMeta.intro)}</description>
    <language>en</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    ${posts
      .map((post) => {
        const link = `${siteUrl}/blog/${post.slug}`;
        const pubDate = new Date(
          `${post.date ?? `${post.year}-01-01`}T00:00:00Z`
        ).toUTCString();
        return `
      <item>
        <title>${cdata(post.title)}</title>
        <link>${link}</link>
        <guid isPermaLink="true">${link}</guid>
        <pubDate>${pubDate}</pubDate>
        <description>${cdata(post.description || post.title)}</description>
      </item>`;
      })
      .join("")}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
