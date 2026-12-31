import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import LocalClock from "@/components/LocalClock";
import PostList from "@/components/PostList";
import RowLink from "@/components/RowLink";
import Section from "@/components/Section";
import {
  aboutParagraphs,
  certifications,
  contactEmail,
  experiences,
  labs,
  siteMeta,
  socialLinks,
} from "@/data/site";
import { getAllPosts } from "@/lib/mdx";

const highlightPhrases = [
  "Active Directory",
  "Dante",
  "Zephyr",
  "CPTS",
  "CRTO",
  "BTL1",
  "HTB CWES",
  "Windows internals",
];

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const highlightPattern = new RegExp(
  `(${highlightPhrases.map(escapeRegExp).join("|")})`,
  "g"
);
const highlightSet = new Set(highlightPhrases);

function highlightText(text: string) {
  return text.split(highlightPattern).map((part, i) =>
    highlightSet.has(part) ? (
      <span key={i} className="text-heading font-medium">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export default async function Home() {
  const posts = await getAllPosts();
  const externalSocials = socialLinks.filter((s) => s.name !== "Email");

  return (
    <div className="page">
      <section aria-label="Introduction" className="page-header">
        <LocalClock />

        <h1 className="mt-4 heading-intro">{siteMeta.intro}</h1>

        <div className="mt-4 space-y-4 text-prose">
          {aboutParagraphs.map((p, i) => (
            <p key={i}>{highlightText(p)}</p>
          ))}
        </div>

        <ul className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 text-ui text-muted">
          {externalSocials.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="unstyled inline-flex items-center gap-1 py-2 hover:text-heading transition-colors"
              >
                <span>
                  {link.name === "HackTheBox" ? "Hack The Box" : link.name}
                </span>
                <ArrowUpRight className="size-3" aria-hidden="true" />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${contactEmail}`}
              className="unstyled inline-flex items-center py-2 hover:text-heading transition-colors"
            >
              Email
            </a>
          </li>
        </ul>
      </section>

      <Section
        id="writing"
        title="Writing"
        action={
          <Link
            href="/blog"
            className="unstyled text-meta hover:text-heading inline-flex items-center gap-1 transition-colors"
          >
            <span>All writing ({posts.length})</span>
            <ArrowRight className="size-3" aria-hidden="true" />
          </Link>
        }
      >
        <PostList posts={posts.slice(0, 3)} headingLevel="h3" />
      </Section>

      <Section id="labs" title="Labs">
        <ul className="index-list space-y-6">
          {labs.map((lab) => {
            const isInternal = lab.href?.startsWith("/") ?? false;
            const Arrow = isInternal ? ArrowRight : ArrowUpRight;

            return (
              <li key={lab.name} className="index-item">
                <RowLink href={lab.href}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                    <h3 className="row-title group-hover:text-accent transition-colors">
                      {lab.name}
                    </h3>

                    <span className="hidden sm:block leader-line" aria-hidden="true" />

                    <span className="text-meta group-hover:text-heading transition-colors shrink-0 inline-flex items-center gap-1">
                      {lab.href ? (
                        <>
                          <span>
                            {lab.linkLabel ?? (isInternal ? "Writeup" : "Certificate")}
                          </span>
                          <Arrow className="size-3" aria-hidden="true" />
                        </>
                      ) : (
                        lab.status
                      )}
                    </span>
                  </div>

                  <p className="mt-2 text-copy">{lab.note}</p>
                </RowLink>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <div className="space-y-6">
          {experiences.map((item) => (
            <article key={`${item.company}-${item.start}`} className="split-row">
              <div className="text-meta sm:pt-1">
                {item.start} – {item.end}
              </div>

              <div>
                <h3 className="row-title">{item.role}</h3>
                <div className="mt-1 text-meta">{item.company}</div>
                <p className="mt-2 text-copy">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="certifications" title="Certifications">
        <ul className="index-list space-y-3">
          {certifications.map((cert) => (
            <li key={cert.shortName} className="index-item">
              <RowLink href={cert.href} className="flex items-center gap-3">
                <div className="size-8 shrink-0 rounded-sm border border-border bg-surface flex items-center justify-center overflow-hidden">
                  {cert.logoSrc ? (
                    <Image
                      src={cert.logoSrc}
                      alt=""
                      width={16}
                      height={16}
                      className="size-4 object-contain opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                  ) : (
                    <span className="eyebrow text-accent">{cert.shortName}</span>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <div className="min-w-0 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <h3 className="row-title group-hover:text-accent transition-colors">
                      {cert.title}
                    </h3>
                    <span className="text-meta">
                      {cert.shortName} · {cert.issuer}
                    </span>
                  </div>

                  <span className="hidden sm:block leader-line" aria-hidden="true" />

                  <span className="text-meta group-hover:text-heading transition-colors shrink-0 inline-flex items-center gap-1">
                    {cert.date && <span>{cert.date}</span>}
                    {cert.href && (
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    )}
                  </span>
                </div>
              </RowLink>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
