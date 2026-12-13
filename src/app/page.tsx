import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import LocalClock from "@/components/LocalClock";
import JumpButton from "@/components/JumpButton";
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

function formatPostDate(date?: string, year?: string): string {
  if (!date) return year ?? "";
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return year ?? date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function compactReadTime(rt?: string): string {
  if (!rt) return "";
  return rt.replace(/\s*read$/i, "");
}

export default async function Home() {
  const posts = await getAllPosts();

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
  const pattern = new RegExp(
    `(${highlightPhrases.map(escapeRegExp).join("|")})`,
    "g"
  );
  const highlightSet = new Set(highlightPhrases);

  const highlightText = (text: string) => {
    const parts = text.split(pattern);
    return parts.map((part, i) =>
      highlightSet.has(part) ? (
        <span key={i} className="text-heading font-medium">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const externalSocials = socialLinks.filter((s) => s.name !== "Email");

  return (
    <div className="max-w-[700px] mx-auto px-5 sm:px-6 pt-12 sm:pt-16 pb-20">
      {/* Opening Masthead / Personal Note */}
      <section aria-label="Introduction" className="pb-14 border-b border-[var(--border)]">
        <LocalClock />

        <h1 className="mt-5 text-[1.38rem] sm:text-[1.62rem] leading-[1.42] font-normal text-heading tracking-[-0.025em]">
          {siteMeta.intro.includes("until they make sense to me") ? (
            <>
              {siteMeta.intro.split("until they make sense to me")[0]}
              <span className="serif-italic text-heading">
                until they make sense to me
              </span>
              {siteMeta.intro.split("until they make sense to me")[1]}
            </>
          ) : (
            siteMeta.intro
          )}
        </h1>

        <div className="mt-5 space-y-3.5 text-[0.93rem] leading-[1.76] text-foreground">
          {aboutParagraphs.map((p, i) => (
            <p key={i}>{highlightText(p)}</p>
          ))}
        </div>

        <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.83rem]">
          {externalSocials.map((link) => {
            const label =
              link.name === "HackTheBox" ? "Hack The Box" : link.name;
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="unstyled inline-flex items-center gap-1 text-muted hover:text-heading transition-colors"
                >
                  <span>{label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                </a>
              </li>
            );
          })}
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

      {/* 1. Writing */}
      <section id="writing" className="py-14 border-b border-[var(--border)]">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 className="section-label">Writing</h2>
          <Link
            href="/blog"
            className="unstyled mono text-xs text-muted hover:text-heading inline-flex items-center gap-1 transition-colors"
          >
            <span>All posts ({posts.length})</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="text-sm text-muted">No posts yet.</p>
        ) : (
          <ul className="index-list space-y-6">
            {posts.slice(0, 3).map((post) => {
              const dateLabel = formatPostDate(post.date, post.year);
              const rt = compactReadTime(post.readingTime);
              const meta = [dateLabel, rt].filter(Boolean).join(" · ");

              return (
                <li key={post.slug} className="index-item">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="unstyled group block"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                      <h3 className="text-[0.96rem] font-medium text-heading group-hover:text-accent transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <span
                        className="hidden sm:block leader-line min-w-[24px]"
                        aria-hidden="true"
                      />
                      <span className="mono text-xs text-muted shrink-0">
                        {meta}
                      </span>
                    </div>
                    {post.description && (
                      <p className="mt-1.5 text-[0.87rem] text-muted leading-relaxed max-w-[62ch]">
                        {post.description}
                      </p>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* 2. Labs & Experiments */}
      <section id="labs" className="py-14 border-b border-[var(--border)]">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 className="section-label">Labs &amp; Experiments</h2>
          <span className="mono text-xs text-muted">Field notes</span>
        </div>

        <ul className="index-list space-y-7">
          {labs.map((lab) => {
            const isInternal = lab.href?.startsWith("/") ?? false;

            return (
              <li key={lab.name} className="index-item">
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                    <h3 className="text-[0.95rem] font-medium text-heading leading-snug">
                      {lab.href ? (
                        isInternal ? (
                          <Link
                            href={lab.href}
                            className="unstyled hover:text-accent transition-colors"
                          >
                            {lab.name}
                          </Link>
                        ) : (
                          <a
                            href={lab.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="unstyled hover:text-accent transition-colors"
                          >
                            {lab.name}
                          </a>
                        )
                      ) : (
                        lab.name
                      )}
                    </h3>
                    <span className="mono text-xs text-muted">
                      {lab.platform}
                    </span>
                  </div>

                  <span
                    className="hidden sm:block leader-line min-w-[20px]"
                    aria-hidden="true"
                  />

                  <div className="mono text-xs shrink-0">
                    {lab.href ? (
                      isInternal ? (
                        <Link
                          href={lab.href}
                          className="unstyled inline-flex items-center gap-1 text-muted hover:text-heading transition-colors"
                        >
                          <span>{lab.linkLabel ?? "Read"}</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      ) : (
                        <a
                          href={lab.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="unstyled inline-flex items-center gap-1 text-muted hover:text-heading transition-colors"
                        >
                          <span>{lab.linkLabel ?? "Proof"}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )
                    ) : (
                      <span className="text-muted">{lab.status}</span>
                    )}
                  </div>
                </div>

                <p className="mt-1.5 text-[0.87rem] text-foreground leading-relaxed">
                  {lab.note}
                </p>

                <div className="mt-2 mono text-[0.72rem] text-muted">
                  {lab.tags.join(" · ")}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 3. Experience */}
      <section id="experience" className="py-14 border-b border-[var(--border)]">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 className="section-label">Experience</h2>
        </div>

        <div className="space-y-7">
          {experiences.map((item) => (
            <article
              key={`${item.company}-${item.start}`}
              className="grid grid-cols-1 sm:grid-cols-[155px_1fr] gap-1.5 sm:gap-6"
            >
              <div className="mono text-xs text-muted sm:pt-0.5">
                {item.start} to {item.end}
              </div>

              <div>
                <h3 className="text-[0.95rem] font-medium text-heading leading-snug">
                  {item.role}
                </h3>
                <div className="text-xs text-muted mt-0.5">{item.company}</div>
                <p className="mt-2 text-[0.87rem] text-foreground leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Credentials */}
      <section id="certifications" className="py-14">
        <div className="flex items-baseline justify-between gap-4 mb-6">
          <h2 className="section-label">Credentials</h2>
          <span className="mono text-xs text-muted">Verified</span>
        </div>

        <ul className="index-list space-y-3.5">
          {certifications.map((cert) => {
            const metaParts = [cert.date].filter(Boolean);

            return (
              <li key={cert.shortName} className="index-item">
                <div className="group flex items-center gap-3.5">
                  <div className="h-8 w-8 shrink-0 rounded border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center overflow-hidden">
                    {cert.logoSrc ? (
                      <Image
                        src={cert.logoSrc}
                        alt={cert.logoAlt ?? cert.shortName}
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
                      <h3 className="text-[0.91rem] font-medium text-heading leading-snug">
                        {cert.href ? (
                          <a
                            href={cert.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="unstyled group-hover:text-accent transition-colors"
                          >
                            {cert.title}
                          </a>
                        ) : (
                          cert.title
                        )}
                      </h3>
                      <span className="mono text-xs text-muted">
                        {cert.shortName} · {cert.issuer}
                      </span>
                    </div>

                    <span
                      className="hidden sm:block leader-line min-w-[16px]"
                      aria-hidden="true"
                    />

                    <div className="mono text-xs text-muted shrink-0 flex items-center gap-2.5">
                      {metaParts.length > 0 && (
                        <span>{metaParts.join(" · ")}</span>
                      )}
                      {cert.href && (
                        <a
                          href={cert.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="unstyled inline-flex items-center gap-0.5 text-muted hover:text-heading transition-colors"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Minimal Colophon Footer */}
      <footer className="pt-8 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4 mono text-xs text-muted">
        <span>{siteMeta.name}</span>
        <div className="flex items-center gap-4">
          <a
            href="/feed.xml"
            className="unstyled hover:text-heading transition-colors"
          >
            RSS
          </a>
          <JumpButton />
        </div>
      </footer>
    </div>
  );
}
