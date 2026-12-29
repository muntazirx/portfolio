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
  },
  twitter: {
    card: "summary",
    title: `CV · ${siteMeta.name}`,
    description: siteMeta.bio,
    images: ["/profile.png"],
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
            <h1 className="text-2xl sm:text-[1.9rem] font-medium tracking-[-0.025em] text-heading leading-tight">
              {siteMeta.name}
            </h1>
            <p className="mt-1.5 text-sm text-muted">{siteMeta.location}</p>
          </div>

          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Muntazir_Mehdi_CV.pdf"
            className="print:hidden unstyled btn"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>

        <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 mono text-xs text-muted">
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
                <ArrowUpRight className="print:hidden h-3 w-3" aria-hidden="true" />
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
                <ArrowUpRight className="print:hidden h-3 w-3" aria-hidden="true" />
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
                <ArrowUpRight className="print:hidden h-3 w-3" aria-hidden="true" />
              </a>
            </li>
          )}
        </ul>
      </header>

      <Section title="Summary">
        <p className="text-sm text-foreground leading-relaxed">{cvSummary}</p>
      </Section>

      <Section title="Experience">
        <div className="space-y-8">
          {experiences.map((job) => {
            const [org, location] = job.company.split(" · ");
            return (
              <article key={`${job.company}-${job.start}`}>
                <header className="mb-2.5">
                  <div className="flex items-baseline justify-between gap-4 flex-wrap">
                    <h3 className="text-[0.95rem] font-medium text-heading">
                      {job.role}
                      <span className="text-muted font-normal"> · {org}</span>
                    </h3>
                    <div className="mono text-xs text-muted whitespace-nowrap">
                      {job.start} to {job.end}
                    </div>
                  </div>
                  {location && (
                    <div className="mono text-xs text-muted mt-0.5">{location}</div>
                  )}
                </header>
                {job.bullets && (
                  <ul className="space-y-1.5 text-sm text-foreground leading-relaxed">
                    {job.bullets.map((b) => (
                      <li key={b} className="cv-bullet pl-4 relative">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </Section>

      <Section title="Certifications">
        <ul className="space-y-3 text-sm">
          {certifications.map((c) => (
            <li
              key={c.shortName}
              className="grid grid-cols-[3.5rem_1fr_auto] gap-x-3 items-baseline"
            >
              <span className="mono text-xs text-heading font-medium">
                {c.shortName}
              </span>
              <span className="text-foreground">
                {c.href ? (
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="unstyled inline-flex items-baseline gap-1 text-heading hover:text-accent transition-colors"
                  >
                    <span>{c.title}</span>
                    <ArrowUpRight
                      className="print:hidden h-3 w-3 shrink-0 self-center text-muted"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span className="text-heading">{c.title}</span>
                )}
                <span className="text-muted"> · {c.issuer}</span>
              </span>
              <span className="mono text-xs text-muted whitespace-nowrap">
                {c.date ?? ""}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Labs">
        <ul className="space-y-4 text-sm">
          {labs.map((lab) => {
            const isInternal = lab.href?.startsWith("/") ?? false;
            return (
              <li key={lab.name}>
                <div className="flex flex-wrap items-baseline gap-2">
                  {lab.href ? (
                    isInternal ? (
                      <Link
                        href={lab.href}
                        className="unstyled inline-flex items-baseline gap-1 text-heading font-medium hover:text-accent transition-colors"
                      >
                        <span>{lab.name}</span>
                        <ArrowRight
                          className="print:hidden h-3 w-3 shrink-0 self-center text-muted"
                          aria-hidden="true"
                        />
                      </Link>
                    ) : (
                      <a
                        href={lab.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="unstyled inline-flex items-baseline gap-1 text-heading font-medium hover:text-accent transition-colors"
                      >
                        <span>{lab.name}</span>
                        <ArrowUpRight
                          className="print:hidden h-3 w-3 shrink-0 self-center text-muted"
                          aria-hidden="true"
                        />
                      </a>
                    )
                  ) : (
                    <span className="text-heading font-medium">{lab.name}</span>
                  )}
                  <span className="mono text-xs text-muted">{lab.platform}</span>
                </div>
                {lab.note && (
                  <p className="text-foreground leading-relaxed mt-1">{lab.note}</p>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Currently studying">
        <ul className="space-y-2 text-sm">
          {roadmap.map((step) => (
            <li
              key={step.label}
              className="flex items-baseline justify-between gap-4"
            >
              <span>
                <span className="text-heading font-medium">{step.label}</span>
                <span className="text-muted"> · {step.detail}</span>
              </span>
              <span className="mono text-xs text-muted whitespace-nowrap">
                {step.status}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Skills">
        <dl className="space-y-3 text-sm">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 sm:grid-cols-[var(--label-col)_1fr] gap-1 sm:gap-6"
            >
              <dt className="mono text-xs text-muted sm:pt-0.5">{group.label}</dt>
              <dd className="text-foreground leading-relaxed">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Education">
        <div className="text-sm">
          <div className="flex items-baseline justify-between gap-4 flex-wrap">
            <span className="text-heading font-medium">{education.degree}</span>
            <span className="mono text-xs text-muted">{education.period}</span>
          </div>
          <div className="text-xs text-muted mt-1">
            {education.school}, {education.location}
          </div>
          {education.awardedBy && (
            <div className="text-xs text-muted mt-0.5">
              Dual award with {education.awardedBy}
              {education.awardedByLocation
                ? `, ${education.awardedByLocation}`
                : ""}
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
