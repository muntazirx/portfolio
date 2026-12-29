"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteMeta } from "@/data/site";

type Props = {
  onOpenCommand: () => void;
};

const navLinkBase = "unstyled py-2 text-[0.84rem] transition-colors";

export default function Masthead({ onOpenCommand }: Props) {
  const pathname = usePathname() ?? "/";
  const isWriting = pathname.startsWith("/blog");
  const isCv = pathname.startsWith("/cv");

  const navClass = (active: boolean) =>
    `${navLinkBase} ${active ? "text-heading" : "text-muted hover:text-heading"}`;

  return (
    <header className="print:hidden border-b border-border bg-background">
      <div className="page-row h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="unstyled inline-flex items-center gap-2 text-heading hover:opacity-85 transition-opacity min-w-0"
        >
          <span className="h-6 w-6 rounded-full overflow-hidden border border-border-strong shrink-0">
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

        <nav aria-label="Primary" className="flex items-center gap-6 shrink-0">
          <Link
            href="/blog"
            aria-current={isWriting ? "page" : undefined}
            className={navClass(isWriting)}
          >
            Writing
          </Link>
          <Link href="/cv" aria-current={isCv ? "page" : undefined} className={navClass(isCv)}>
            CV
          </Link>
          <button
            type="button"
            onClick={onOpenCommand}
            aria-keyshortcuts="/ Control+K Meta+K"
            className={`${navLinkBase} inline-flex items-center gap-2 text-muted hover:text-heading cursor-pointer`}
          >
            <span>Search</span>
            <span className="kbd-key hidden sm:inline-flex" aria-hidden="true">
              /
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
