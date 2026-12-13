import SidebarNav from "@/components/SidebarNav";
import SocialIcons from "@/components/SocialIcons";
import Image from "next/image";
import Link from "next/link";
import { siteMeta } from "@/data/site";
import { FileText, MapPin } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="hidden lg:block lg:sticky lg:top-0 lg:h-screen overflow-y-auto">
      <div className="min-h-full flex flex-col justify-between py-14 xl:py-20 gap-8">
        <div>
            <div className="mono text-xs text-accent mb-3">
              <span className="text-muted">$</span> whoami
            </div>

            <h1
              className="text-[2.25rem] xl:text-[2.6rem] font-semibold tracking-tight text-heading leading-tight"
              style={{ letterSpacing: "-0.025em" }}
            >
              {siteMeta.name}
            </h1>

            <p className="mt-2.5 mono text-[0.82rem] leading-relaxed text-accent">
              {siteMeta.role}
            </p>

            <p className="mt-1.5 mono text-xs text-muted flex items-center gap-1.5">
              <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
              {siteMeta.location}
            </p>

            <p className="mt-5 text-sm text-foreground/80 leading-relaxed">
              {siteMeta.tagline}
            </p>

            <SidebarNav />

            <div className="mt-7">
              <Link
                href="/cv"
                className="unstyled inline-flex items-center gap-2 text-xs text-foreground border border-[var(--border-strong)] bg-transparent px-4 py-2 rounded-md hover:border-accent/60 hover:text-accent hover:bg-accent/5 transition-colors mono tracking-wide"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                view cv
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-5 border-t border-[var(--border)]">
            <div className="h-10 w-10 rounded-full overflow-hidden border border-foreground/15 shrink-0">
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
    </aside>
  );
}
