import type { Metadata } from "next";
import { Download } from "lucide-react";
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
    <div className="cv-page max-w-[700px] mx-auto px-5 sm:px-6 pt-12 sm:pt-16 pb-20">
      {/* Header */}
      <header className="pb-10 mb-10 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-[1.9rem] font-medium tracking-[-0.025em] text-heading leading-tight">
              {siteMeta.name}
            </h1>
            <p className="mt-1.5 text-sm text-muted">
              {siteMeta.location}
            </p>
          </div>

          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Muntazir_Mehdi_CV.pdf"
            className="print:hidden unstyled inline-flex items-center gap-2 mono text-xs text-heading bg-[var(--surface)] border border-[var(--border-strong)] px-3.5 py-2 rounded-md hover:border-foreground/30 transition-colors"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </div>

        <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1.5 mono text-xs text-muted">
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
                className="unstyled hover:text-heading transition-colors"
              >
                {stripProtocol(github.href)}
              </a>
            </li>
          )}
          {linkedin && (
            <li>
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="unstyled hover:text-heading transition-colors"
              >
                {stripProtocol(linkedin.href)}
              </a>
            </li>
          )}
          {htb && (
            <li>
              <a
                href={htb.href}
                target="_blank"
                rel="noopener noreferrer"
                className="unstyled hover:text-heading transition-colors"
              >
                hackthebox / muntazir
              </a>
            </li>
          )}
        </ul>
      </header>

      {/* Summary */}
      <CvSection title="Overview">
        <p className="text-[0.92rem] text-foreground leading-relaxed">
          {cvSummary}
        </p>
      </CvSection>

      {/* Experience */}
      <CvSection title="Experience">
        <div className="space-y-8">
          {experiences.map((job) => (
            <article key={`${job.company}-${job.start}`}>
              <header className="mb-2.5">
                <div className="flex items-baseline justify-between gap-4 flex-wrap">
                  <h3 className="text-[0.95rem] font-medium text-heading">
                    {job.role}
                    <span className="text-muted font-normal">
                      {" "}· {job.company.split(" · ")[0]}
                    </span>
                  </h3>
                  <div className="mono text-xs text-muted whitespace-nowrap">
                    {job.start} to {job.end}
                  </div>
                </div>
                {job.company.includes(" · ") && (
                  <div className="mono text-xs text-muted mt-0.5">
                    {job.company.split(" · ")[1]}
                  </div>
                )}
              </header>
              {job.bullets && (
                <ul className="space-y-1.5 text-[0.88rem] text-foreground leading-relaxed">
                  {job.bullets.map((b) => (
                    <li key={b} className="cv-bullet pl-4 relative">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </CvSection>

      {/* Certifications */}
      <CvSection title="Credentials">
        <ul className="space-y-2.5 text-[0.89rem]">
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
                    className="unstyled text-heading hover:text-accent transition-colors"
                  >
                    {c.title}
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
      </CvSection>

      {/* Labs */}
      <CvSection title="Labs & Experiments">
        <ul className="space-y-4 text-[0.88rem]">
          {labs.map((lab) => (
            <li key={lab.name}>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-heading font-medium">{lab.name}</span>
                <span className="mono text-xs text-muted">{lab.platform}</span>
              </div>
              {lab.note && (
                <p className="text-foreground leading-relaxed mt-1">
                  {lab.note}
                </p>
              )}
            </li>
          ))}
        </ul>
      </CvSection>

      {/* Currently */}
      <CvSection title="Currently Learning">
        <ul className="space-y-2 text-[0.88rem]">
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
      </CvSection>

      {/* Skills */}
      <CvSection title="Technical Stack">
        <dl className="space-y-3 text-[0.88rem]">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-4"
            >
              <dt className="mono text-xs text-muted pt-0.5">{group.label}</dt>
              <dd className="text-foreground leading-relaxed">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </CvSection>

      {/* Education */}
      <CvSection title="Education">
        <div className="text-[0.89rem]">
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
      </CvSection>
    </div>
  );
}

function CvSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-11 last:mb-0">
      <h2 className="section-label mb-4 pb-2 border-b border-[var(--border)]">
        {title}
      </h2>
      {children}
    </section>
  );
}
