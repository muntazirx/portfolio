"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteMeta } from "@/data/site";

type Props = {
  onOpenCommand: () => void;
};

export default function Masthead({ onOpenCommand }: Props) {
  const pathname = usePathname() ?? "/";
  const isWriting = pathname.startsWith("/blog");
  const isCv = pathname.startsWith("/cv");

  return (
    <header className="print:hidden border-b border-[var(--border)] bg-background">
      <div className="max-w-[700px] mx-auto px-5 sm:px-6 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="unstyled inline-flex items-center gap-2.5 text-heading hover:opacity-85 transition-opacity min-w-0"
        >
          <span className="h-6 w-6 rounded-full overflow-hidden border border-[var(--border-strong)] shrink-0">
            <Image
              src="/profile.png"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 object-cover"
            />
          </span>
          <span className="text-[0.9rem] font-medium tracking-[-0.015em] truncate">
            {siteMeta.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-5 shrink-0">
          <Link
            href="/blog"
            aria-current={isWriting ? "page" : undefined}
            className={`unstyled text-[0.84rem] transition-colors ${
              isWriting
                ? "text-heading font-medium"
                : "text-muted hover:text-heading"
            }`}
          >
            Writing
          </Link>
          <Link
            href="/cv"
            aria-current={isCv ? "page" : undefined}
            className={`unstyled text-[0.84rem] transition-colors ${
              isCv
                ? "text-heading font-medium"
                : "text-muted hover:text-heading"
            }`}
          >
            CV
          </Link>
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick jump menu (press /)"
            title="Quick jump (press / or Ctrl+K)"
            className="kbd-key hover:text-heading hover:border-foreground/30 transition-colors cursor-pointer"
          >
            /
          </button>
        </nav>
      </div>
    </header>
  );
}
