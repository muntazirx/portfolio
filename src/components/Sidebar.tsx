import SidebarNav from "@/components/SidebarNav";
import SocialIcons from "@/components/SocialIcons";
import Image from "next/image";
import Link from "next/link";
import { contactEmail, contactLinks, siteMeta } from "@/data/site";
import { FileText, MapPin } from "lucide-react";

const contactLabel = (name: string) =>
  name === "Email"
    ? contactEmail
    : name === "LinkedIn"
      ? "linkedin.com/in/mntzr"
      : "github.com/muntazirx";

export default function Sidebar() {
  return (
    <aside className="hidden lg:block lg:fixed lg:top-0 lg:left-0 lg:bottom-0 lg:w-[38%] xl:w-[43%] 2xl:w-[46%]">
      <div className="h-full pr-12 flex items-stretch justify-end">
        <div className="max-w-md w-full flex flex-col justify-between pb-12">
          <div className="mt-24">
            <div className="mono text-xs text-accent mb-3">
              <span className="text-muted">$</span> whoami
            </div>
            <h1
              className="text-[2.25rem] xl:text-[2.6rem] font-semibold tracking-tight text-heading"
              style={{ letterSpacing: "-0.025em" }}
            >
              {siteMeta.name}
            </h1>
            <p className="mt-2 mono text-sm text-accent">{siteMeta.role}</p>
            <p className="mt-1 mono text-xs text-muted flex items-center gap-1.5">
              <MapPin className="h-3 w-3" />
              {siteMeta.location}
            </p>

            <p className="mt-6 text-foreground/80 leading-relaxed">
              {siteMeta.tagline}
            </p>

            <SidebarNav />

            <div className="mt-6">
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 text-sm text-foreground border border-accent/60 bg-transparent px-4 py-2 rounded-md hover:bg-accent/10 hover:text-accent hover:border-accent transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 group mono tracking-wide"
              >
                <FileText className="h-4 w-4 transition-transform group-hover:translate-y-[-1px]" />
                view cv
              </Link>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-1.5 mono text-xs text-muted">
            {contactLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.name === "Email" ? undefined : "_blank"}
                rel={link.name === "Email" ? undefined : "noopener noreferrer"}
                className="unstyled w-max text-muted hover:text-accent transition-colors"
              >
                {contactLabel(link.name)}
              </a>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full overflow-hidden border border-foreground/15">
              <Image
                src="/profile.png"
                alt="Profile photo"
                width={40}
                height={40}
                className="h-10 w-10 object-cover"
              />
            </div>
            <SocialIcons />
          </div>
        </div>
      </div>
    </aside>
  );
}
