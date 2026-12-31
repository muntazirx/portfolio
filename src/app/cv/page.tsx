import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import Section from "@/components/Section";
import {
  certifications,
  contactEmail,
  cvSummary,
  education,
  experiences,
  labs,
  resumeUrl,
  roadmap,
  siteMeta,
  skillGroups,
  socialLinks,
} from "@/data/site";

export const metadata: Metadata = {
  title: `CV · ${siteMeta.name}`,
  description: siteMeta.bio,
  alternates: { canonical: "/cv" },
  openGraph: {
    title: `CV · ${siteMeta.name}`,
    description: siteMeta.bio,
    type: "profile",
    url: "https://muntazirmehdi.com/cv",
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: `CV — ${siteMeta.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `CV · ${siteMeta.name}`,
    description: siteMeta.bio,
    images: ["/og/home.png"],
  },
};

const stripProtocol = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function CvPage() {
  const github = socialLinks.find((s) => s.name === "GitHub");
  const linkedin = socialLinks.find((s) => s.name === "LinkedIn");
  const htb = socialLinks.find((s) => s.name === "HackTheBox");

  return (
    <div className="cv-page page">
      <header className="page-header">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="heading-display">{siteMeta.name}</h1>
            <p className="mt-1 text-copy text-muted">{siteMeta.location}</p>
          </div>

          <a
            href={resumeUrl}
            download="Muntazir_Mehdi_CV.pdf"
            className="print:hidden unstyled btn"
          >
            <Download className="size-4" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>

        <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-meta">
          <li>
            <a
              href={`mailto:${contactEmail}`}
              className="unstyled hover:text-heading transition-colors"
            >
              {contactEmail}
            </a>
          </li>
          {github && (
            <li>
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="unstyled inline-flex items-center gap-1 hover:text-heading transition-colors"
              >
                <span>{stripProtocol(github.href)}</span>
                <ArrowUpRight className="print:hidden size-3" aria-hidden="true" />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          )}
          {linkedin && (
            <li>
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="unstyled inline-flex items-center gap-1 hover:text-heading transition-colors"
              >
                <span>{stripProtocol(linkedin.href)}</span>
                <ArrowUpRight className="print:hidden size-3" aria-hidden="true" />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          )}
          {htb && (
            <li>
              <a
                href={htb.href}
                target="_blank"
                rel="noopener noreferrer"
                className="unstyled inline-flex items-center gap-1 hover:text-heading transition-colors"
              >
                <span>Hack The Box</span>
                <ArrowUpRight className="print:hidden size-3" aria-hidden="true" />
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </li>
          )}
        </ul>
      </header>

      <Section title="Summary">
        <p className="text-copy">{cvSummary}</p>
      </Section>

      <Section title="Experience">
        <div className="space-y-8">
          {experiences.map((job) => {
            const [org, location] = job.company.split(" · ");
            return (
              <article key={`${job.company}-${job.start}`} className="split-row">
                <div className="text-meta sm:pt-1">
                  <div>
                    {job.start} – {job.end}
                  </div>
                  {location && <div className="mt-1">{location}</div>}
                </div>

                <div>
                  <h3 className="row-title">
                    {job.role}
                    <span className="text-muted font-normal"> · {org}</span>
                  </h3>
                  {job.bullets && (
                    <ul className="mt-2 space-y-2 text-copy">
                      {job.bullets.map((b) => (
                        <li key={b} className="cv-bullet pl-4 relative">
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section title="Certifications">
        <ul className="space-y-3">
          {certifications.map((c) => (
            <li key={c.shortName} className="split-row">
              <div className="text-meta sm:pt-1">
                <span className="text-heading font-medium">{c.shortName}</span>
                {c.date && <span> · {c.date}</span>}
                {c.status && <span className="block">{c.status}</span>}
              </div>

              <div className="text-copy">
                {c.href ? (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="unstyled inline-flex items-center gap-1 text-heading font-medium hover:text-accent transition-colors"
                  >
                    <span>{c.title}</span>
                    <ArrowUpRight
                      className="print:hidden size-3 text-muted"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                ) : (
                  <span className="text-heading font-medium">{c.title}</span>
                )}
                <span className="text-muted"> · {c.issuer}</span>
                {c.note && <p className="mt-1 text-meta">{c.note}</p>}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Labs">
        <ul className="space-y-6">
          {labs.map((lab) => {
            const isInternal = lab.href?.startsWith("/") ?? false;
            const platformLabel = lab.platform.replace(" Pro Labs", "");

            return (
              <li key={lab.name} className="split-row">
                <div className="text-meta sm:pt-1">{platformLabel}</div>

                <div>
                  {lab.href ? (
                    isInternal ? (
                      <Link
                        href={lab.href}
                        className="unstyled inline-flex items-center gap-1 row-title hover:text-accent transition-colors"
                      >
                        <span>{lab.name}</span>
                        <ArrowRight
                          className="print:hidden size-3 text-muted"
                          aria-hidden="true"
                        />
                      </Link>
                    ) : (
                      <a
                        href={lab.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="unstyled inline-flex items-center gap-1 row-title hover:text-accent transition-colors"
                      >
                        <span>{lab.name}</span>
                        <ArrowUpRight
                          className="print:hidden size-3 text-muted"
                          aria-hidden="true"
                        />
                        <span className="sr-only"> (opens in new tab)</span>
                      </a>
                    )
                  ) : (
                    <span className="row-title">{lab.name}</span>
                  )}
                  {lab.note && <p className="mt-1 text-copy">{lab.note}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Skills">
        <dl className="space-y-3">
          {skillGroups.map((group) => (
            <div key={group.label} className="split-row">
              <dt className="text-meta sm:pt-1">{group.label}</dt>
              <dd className="text-copy">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Education">
        <div className="space-y-6">
          <div className="split-row">
            <div className="text-meta sm:pt-1">
              {education.period.replace(" to ", " – ")}
            </div>
            <div>
              <div className="row-title">{education.degree}</div>
              <div className="mt-1 text-copy">
                {education.school}, {education.location}
              </div>
              {education.awardedBy && (
                <div className="mt-1 text-meta">
                  Dual award with {education.awardedBy}
                  {education.awardedByLocation
                    ? `, ${education.awardedByLocation}`
                    : ""}
                </div>
              )}
            </div>
          </div>

          <div className="split-row">
            <div className="text-meta sm:pt-1">In progress</div>
            <div className="text-copy">
              {roadmap.map((r) => `${r.label} (${r.detail})`).join(" · ")}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
