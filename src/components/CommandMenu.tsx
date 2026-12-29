"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Check, Copy, FileText, Rss, Search } from "lucide-react";
import { contactEmail, resumeUrl, socialLinks } from "@/data/site";

export type CommandPost = {
  slug: string;
  title: string;
  year: string;
};

type CommandItem = {
  id: string;
  group: "Pages" | "Writing" | "Connect";
  label: string;
  hint?: string;
  external?: boolean;
  action: () => void;
};

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  posts: CommandPost[];
};

export default function CommandMenu({ open, onOpenChange, posts }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const closeMenu = useCallback(() => {
    onOpenChange(false);
    setQuery("");
    setActiveIndex(0);
    window.setTimeout(() => {
      previousFocusRef.current?.focus();
    }, 0);
  }, [onOpenChange]);

  const openMenu = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActiveIndex(0);
    onOpenChange(true);
  }, [onOpenChange]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) closeMenu();
        else openMenu();
        return;
      }

      if (e.key === "/" && !open && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName.toLowerCase();
        if (
          tag === "input" ||
          tag === "textarea" ||
          tag === "select" ||
          target?.isContentEditable
        ) {
          return;
        }
        e.preventDefault();
        openMenu();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, openMenu, closeMenu]);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
    return () => window.clearTimeout(focusTimer);
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const nav: CommandItem[] = [
      {
        id: "home",
        group: "Pages",
        label: "Home",
        hint: "/",
        action: () => {
          closeMenu();
          router.push("/");
        },
      },
      {
        id: "writing",
        group: "Pages",
        label: "Writing",
        hint: "/blog",
        action: () => {
          closeMenu();
          router.push("/blog");
        },
      },
      {
        id: "cv",
        group: "Pages",
        label: "CV",
        hint: "/cv",
        action: () => {
          closeMenu();
          router.push("/cv");
        },
      },
      {
        id: "cv-pdf",
        group: "Pages",
        label: "Download CV (PDF)",
        hint: "pdf",
        external: true,
        action: () => {
          closeMenu();
          window.open(resumeUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "rss",
        group: "Pages",
        label: "RSS feed",
        hint: "/feed.xml",
        external: true,
        action: () => {
          closeMenu();
          window.open("/feed.xml", "_blank", "noopener,noreferrer");
        },
      },
    ];

    const writingItems: CommandItem[] = posts.map((post) => ({
      id: `post-${post.slug}`,
      group: "Writing",
      label: post.title,
      hint: post.year,
      action: () => {
        closeMenu();
        router.push(`/blog/${post.slug}`);
      },
    }));

    const connectItems: CommandItem[] = [
      {
        id: "copy-email",
        group: "Connect",
        label: copiedEmail ? "Email address copied" : `Copy email (${contactEmail})`,
        hint: copiedEmail ? "copied" : "copy",
        action: async () => {
          try {
            await navigator.clipboard.writeText(contactEmail);
            setCopiedEmail(true);
            window.setTimeout(() => {
              setCopiedEmail(false);
              closeMenu();
            }, 650);
          } catch {
            window.location.href = `mailto:${contactEmail}`;
            closeMenu();
          }
        },
      },
      ...socialLinks
        .filter((s) => s.name !== "Email")
        .map((s) => ({
          id: `social-${s.name}`,
          group: "Connect" as const,
          label: s.name === "HackTheBox" ? "Hack The Box" : s.name,
          hint: "external",
          external: true,
          action: () => {
            closeMenu();
            window.open(s.href, "_blank", "noopener,noreferrer");
          },
        })),
    ];

    return [...nav, ...writingItems, ...connectItems];
  }, [posts, copiedEmail, closeMenu, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  const safeIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
      return;
    }
    if (e.key === "Enter" && filtered[safeIndex]) {
      e.preventDefault();
      filtered[safeIndex].action();
    }
  };

  if (!open) return null;

  const groups: Array<"Pages" | "Writing" | "Connect"> = [
    "Pages",
    "Writing",
    "Connect",
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      onKeyDown={handleDialogKeyDown}
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[13vh] bg-black/70 print:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeMenu();
      }}
    >
      <div className="w-full max-w-lg rounded-md border border-border-strong bg-surface shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search className="h-4 w-4 text-muted shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search posts, pages, and links"
            aria-label="Search posts, pages, and links"
            className="w-full bg-transparent text-sm text-heading placeholder:text-muted outline-none focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={closeMenu}
            className="kbd-key cursor-pointer hover:text-heading"
            aria-label="Close search"
          >
            esc
          </button>
        </div>

        <div
          className="max-h-[68vh] overflow-y-auto p-2"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "var(--border-strong) transparent",
          }}
        >
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted">
              Nothing matches &ldquo;{query.trim()}&rdquo;.
            </div>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((i) => i.group === group);
              if (groupItems.length === 0) return null;

              return (
                <div key={group} className="mb-2 last:mb-0">
                  <div className="eyebrow px-2 py-1.5">
                    {group}
                  </div>
                  <ul>
                    {groupItems.map((item) => {
                      const flatIdx = filtered.indexOf(item);
                      const isSelected = flatIdx === safeIndex;

                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(flatIdx)}
                            onClick={() => item.action()}
                            className={`w-full text-left flex items-center justify-between gap-3 px-2 py-2 rounded-sm text-sm transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-surface-raised text-heading"
                                : "text-foreground hover:text-heading"
                            }`}
                          >
                            <span className="truncate flex items-center gap-2 min-w-0">
                              {item.id === "copy-email" ? (
                                copiedEmail ? (
                                  <Check className="h-3.5 w-3.5 text-accent shrink-0" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5 text-muted shrink-0" />
                                )
                              ) : item.id === "rss" ? (
                                <Rss className="h-3.5 w-3.5 text-muted shrink-0" />
                              ) : item.id === "cv-pdf" ? (
                                <FileText className="h-3.5 w-3.5 text-muted shrink-0" />
                              ) : null}
                              <span className="truncate">{item.label}</span>
                            </span>

                            <span className="mono text-[0.7rem] text-muted shrink-0 inline-flex items-center gap-1">
                              {item.hint}
                              {item.external && (
                                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
