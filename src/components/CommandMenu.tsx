"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Check, Search } from "lucide-react";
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
  meta?: string;
  keywords?: string;
  external?: boolean;
  copied?: boolean;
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
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const closeMenu = useCallback(() => {
    onOpenChange(false);
    setQuery("");
    setActiveIndex(0);
    const previous = previousFocusRef.current;
    previousFocusRef.current = null;
    window.setTimeout(() => {
      if (previous && document.contains(previous)) previous.focus();
    }, 0);
  }, [onOpenChange]);

  const openMenu = useCallback(() => {
    if (!open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    }
    setQuery("");
    setActiveIndex(0);
    onOpenChange(true);
  }, [open, onOpenChange]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) closeMenu();
        else openMenu();
        return;
      }

      if (e.key === "Escape" && open) {
        e.preventDefault();
        closeMenu();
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
    // Opened from a button click (not the shortcut): capture the trigger before
    // moving focus so it can be restored when the dialog closes.
    if (!previousFocusRef.current) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    }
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
        keywords: "index about labs experience certifications",
        action: () => {
          closeMenu();
          router.push("/");
        },
      },
      {
        id: "writing",
        group: "Pages",
        label: "Writing",
        keywords: "blog posts articles notes writeups",
        action: () => {
          closeMenu();
          router.push("/blog");
        },
      },
      {
        id: "cv",
        group: "Pages",
        label: "CV",
        keywords: "resume experience skills education certifications",
        action: () => {
          closeMenu();
          router.push("/cv");
        },
      },
      {
        id: "cv-pdf",
        group: "Pages",
        label: "Download CV",
        meta: "PDF",
        keywords: "resume pdf download",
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
        keywords: "feed xml subscribe",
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
      meta: post.year,
      action: () => {
        closeMenu();
        router.push(`/blog/${post.slug}`);
      },
    }));

    const connectItems: CommandItem[] = [
      {
        id: "copy-email",
        group: "Connect",
        label: "Copy email",
        meta: contactEmail,
        copied: copiedEmail,
        keywords: "mail contact",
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
          keywords: s.name.toLowerCase(),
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
        (item.meta?.toLowerCase().includes(q) ?? false) ||
        (item.keywords?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  const safeIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // Escape is handled by the window listener so it still works if focus
    // ever leaves the dialog.
    if (e.key === "Tab") {
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.getClientRects().length > 0);
      if (focusables.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !dialog.contains(active)) {
        e.preventDefault();
        first.focus();
      }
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
      ref={dialogRef}
      id="command-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      onKeyDown={handleDialogKeyDown}
      className="command-backdrop fixed inset-0 z-50 flex items-start justify-center print:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeMenu();
      }}
    >
      <div className="command-dialog">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search className="size-4 text-muted" aria-hidden="true" />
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
            className="w-full bg-transparent text-ui text-heading placeholder:text-muted outline-none focus-visible:outline-none"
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

        <div className="command-list">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-ui text-muted">
              Nothing matches &ldquo;{query.trim()}&rdquo;.
            </div>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((i) => i.group === group);
              if (groupItems.length === 0) return null;

              return (
                <div key={group} className="mb-2 last:mb-0">
                  <div className="eyebrow px-2 py-1">{group}</div>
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
                            className={`w-full text-left flex items-center justify-between gap-3 px-2 py-2 rounded-sm text-ui transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-active text-heading"
                                : "text-foreground hover:text-heading"
                            }`}
                          >
                            <span className="truncate">{item.label}</span>

                            <span className="text-meta shrink-0 inline-flex items-center gap-1">
                              {item.copied ? (
                                <>
                                  <Check
                                    className="size-3 text-accent"
                                    aria-hidden="true"
                                  />
                                  <span className="text-accent">Copied</span>
                                </>
                              ) : (
                                <>
                                  {item.meta && <span>{item.meta}</span>}
                                  {item.external && (
                                    <ArrowUpRight
                                      className="size-3"
                                      aria-hidden="true"
                                    />
                                  )}
                                </>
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
