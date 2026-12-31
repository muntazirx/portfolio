"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { siteMeta } from "@/data/site";

type Props = {
  onOpenCommand: () => void;
  commandOpen: boolean;
};

export default function Masthead({ onOpenCommand, commandOpen }: Props) {
  const pathname = usePathname() ?? "/";
  const isWriting = pathname.startsWith("/blog");
  const isCv = pathname.startsWith("/cv");

  return (
    <header className="print:hidden border-b border-border bg-background">
      <div className="page-row h-12 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="unstyled inline-flex items-center gap-2 text-heading hover:opacity-85 transition-opacity min-w-0"
        >
          <span className="size-6 rounded-full overflow-hidden border border-border-default shrink-0">
            <Image
              src="/profile.png"
              alt=""
              width={24}
              height={24}
              className="size-6 object-cover"
            />
          </span>
          <span className="text-ui font-medium truncate">{siteMeta.name}</span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-6 shrink-0">
          <Link
            href="/blog"
            aria-current={isWriting ? "page" : undefined}
            className="unstyled nav-link"
          >
            Writing
          </Link>
          <Link
            href="/cv"
            aria-current={isCv ? "page" : undefined}
            className="unstyled nav-link"
          >
            CV
          </Link>
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Search"
            aria-haspopup="dialog"
            aria-expanded={commandOpen}
            aria-controls="command-menu"
            aria-keyshortcuts="Control+K Meta+K /"
            className="btn-trigger"
          >
            <Search className="size-3" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <span className="kbd-key hidden sm:inline-flex" aria-hidden="true">
              /
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
