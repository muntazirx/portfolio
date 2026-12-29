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

        <h1 className="mt-4 text-[1.32rem] sm:text-[1.52rem] leading-[1.45] font-normal text-heading tracking-[-0.022em]">
          {siteMeta.intro}
        </h1>

        <div className="mt-4 space-y-4 text-[0.93rem] leading-[1.76] text-foreground">
          {aboutParagraphs.map((p, i) => (
            <p key={i}>{highlightText(p)}</p>
          ))}
        </div>

        <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.83rem]">
          {externalSocials.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="unstyled inline-flex items-center gap-1 text-muted hover:text-heading transition-colors"
              >
                <span>{link.name === "HackTheBox" ? "Hack The Box" : link.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${contactEmail}`}
              className="unstyled text-muted hover:text-heading transition-colors"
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
            className="unstyled mono text-xs text-muted hover:text-heading inline-flex items-center gap-1 transition-colors"
          >
            <span>All writing ({posts.length})</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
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
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <h3 className="text-[0.95rem] font-medium text-heading group-hover:text-accent transition-colors leading-snug">
                        {lab.name}
                      </h3>
                      <span className="mono text-xs text-muted">{lab.platform}</span>
                    </div>

                    <span className="hidden sm:block leader-line" aria-hidden="true" />

                    <span className="mono text-xs text-muted group-hover:text-heading transition-colors shrink-0 inline-flex items-center gap-1">
                      {lab.href ? (
                        <>
                          <span>{lab.linkLabel ?? (isInternal ? "Read" : "Proof")}</span>
                          <Arrow className="h-3 w-3" aria-hidden="true" />
                        </>
                      ) : (
                        lab.status
                      )}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-foreground leading-relaxed">{lab.note}</p>

                  <div className="mt-2 mono text-[0.72rem] text-muted">
                    {lab.tags.join(" · ")}
                  </div>
                </RowLink>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="experience" title="Experience">
        <div className="space-y-6">
          {experiences.map((item) => (
            <article
              key={`${item.company}-${item.start}`}
              className="grid grid-cols-1 sm:grid-cols-[var(--label-col)_1fr] gap-1 sm:gap-6"
            >
              <div className="mono text-xs text-muted sm:pt-0.5">
                {item.start} to {item.end}
              </div>

              <div>
                <h3 className="text-[0.95rem] font-medium text-heading leading-snug">
                  {item.role}
                </h3>
                <div className="mt-0.5 text-xs text-muted">{item.company}</div>
                <p className="mt-2 text-sm text-foreground leading-relaxed">
                  {item.summary}
                </p>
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
                <div className="h-8 w-8 shrink-0 rounded-sm border border-border bg-surface flex items-center justify-center overflow-hidden">
                  {cert.logoSrc ? (
                    <Image
                      src={cert.logoSrc}
                      alt=""
                      width={22}
                      height={22}
                      loading="eager"
                      className="h-5 w-5 object-contain"
                    />
                  ) : (
                    <span className="mono text-[0.62rem] font-medium text-accent">
                      {cert.shortName}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
                  <div className="min-w-0 flex flex-wrap items-baseline gap-x-2">
                    <h3 className="text-[0.95rem] font-medium text-heading group-hover:text-accent transition-colors leading-snug">
                      {cert.title}
                    </h3>
                    <span className="mono text-xs text-muted">
                      {cert.shortName} · {cert.issuer}
                    </span>
                  </div>

                  <span className="hidden sm:block leader-line" aria-hidden="true" />

                  <div className="mono text-xs text-muted shrink-0 flex items-center gap-3">
                    {cert.date && <span>{cert.date}</span>}
                    {cert.href && (
                      <span className="inline-flex items-center gap-1 group-hover:text-heading transition-colors">
                        <span>Verify</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </div>
              </RowLink>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
