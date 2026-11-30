import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import AppShell from "@/components/AppShell";
import Analytics from "@/components/Analytics";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muntazir Mehdi — Cybersecurity Analyst",
  description:
    "Cybersecurity analyst based in Saudi Arabia. CPTS- and CRTO-certified, with hands-on Active Directory practice from HTB Pro Labs Dante and Zephyr, and web application security via HTB CWES.",
  keywords: [
    "cybersecurity",
    "cybersecurity analyst",
    "VAPT",
    "penetration testing",
    "red team",
    "CPTS",
    "CRTO",
    "BTL1",
    "eJPT",
    "Active Directory",
    "Hack The Box",
    "OWASP Top 10",
    "Saudi Arabia cybersecurity",
    "SOC",
    "threat detection",
  ],
  metadataBase: new URL("https://muntazirmehdi.com"),
  alternates: { canonical: "./" },
  icons: { icon: "/profile.png" },
  openGraph: {
    title: "Muntazir Mehdi — Cybersecurity Analyst",
    description:
      "Cybersecurity analyst based in Saudi Arabia. CPTS- and CRTO-certified, hands-on with Active Directory in HTB Pro Labs Dante and Zephyr, and web application security via HTB CWES.",
    type: "website",
    url: "https://muntazirmehdi.com",
    siteName: "Muntazir Mehdi",
    images: [{ url: "/profile.png", width: 400, height: 400, alt: "Muntazir Mehdi" }],
  },
  twitter: {
    card: "summary",
    title: "Muntazir Mehdi — Cybersecurity Analyst",
    description:
      "Cybersecurity analyst based in Saudi Arabia. CPTS- and CRTO-certified, active in Active Directory and web application security.",
    images: ["/profile.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Muntazir Mehdi",
    jobTitle: "Cybersecurity Analyst",
    description:
      "Cybersecurity analyst based in Saudi Arabia. CPTS- and CRTO-certified, with practical HTB Pro Labs and web application security experience.",
    email: "info@muntazirmehdi.com",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Eastern Province",
      addressCountry: "SA",
    },
    url: "https://muntazirmehdi.com",
    sameAs: [
      "https://github.com/muntazirx",
      "https://www.linkedin.com/in/mntzr",
      "https://app.hackthebox.com/users/1843606",
    ],
  };

  return (
    <html lang="en" className="bg-background" suppressHydrationWarning={true}>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:m-2 focus:p-2 focus:bg-background focus:text-foreground focus:ring-2 focus:ring-foreground/40 rounded z-50"
        >
          Skip to content
        </a>
        <AppShell>{children}</AppShell>
        <Analytics />
      </body>
    </html>
  );
}
