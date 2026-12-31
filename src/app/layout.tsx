import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import AppShell from "@/components/AppShell";
import Analytics from "@/components/Analytics";
import { contactEmail, siteMeta, socialLinks } from "@/data/site";
import { getAllPosts } from "@/lib/mdx";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteMeta.name} · Security notes and labs`,
  description: siteMeta.bio,
  keywords: [
    "cybersecurity",
    "security labs",
    "Active Directory",
    "pivoting",
    "CRTO",
    "CPTS",
    "BTL1",
    "eJPT",
    "Hack The Box",
    "Windows internals",
  ],
  metadataBase: new URL("https://muntazirmehdi.com"),
  alternates: {
    canonical: "./",
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    title: `${siteMeta.name} · Security notes and labs`,
    description: siteMeta.bio,
    type: "website",
    url: "https://muntazirmehdi.com",
    siteName: siteMeta.name,
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: siteMeta.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteMeta.name} · Security notes and labs`,
    description: siteMeta.bio,
    images: ["/og/home.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0c0d0e",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const posts = await getAllPosts();
  const commandPosts = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    year: p.year,
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteMeta.name,
    description: siteMeta.bio,
    email: contactEmail,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Al Khobar",
      addressCountry: "SA",
    },
    url: "https://muntazirmehdi.com",
    sameAs: socialLinks
      .filter((s) => s.name !== "Email")
      .map((s) => s.href),
  };

  return (
    <html lang="en" className="bg-background">
      <body
        className={`${geist.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="unstyled sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-3 focus:py-2 focus:bg-elevated focus:text-heading focus:border focus:border-border-default rounded-sm z-50 text-meta"
        >
          Skip to content
        </a>
        <AppShell posts={commandPosts}>{children}</AppShell>
        <Analytics />
      </body>
    </html>
  );
}
