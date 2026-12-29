"use client";

import { useEffect, useState } from "react";

type TocItem = { id: string; text: string; level: 2 | 3 };

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function BlogToc() {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const headings = Array.from(
      document.querySelectorAll<HTMLHeadingElement>("article h2, article h3")
    );
    if (headings.length === 0) return;

    const generated: TocItem[] = headings.map((h) => {
      if (!h.id) h.id = slugify(h.innerText);
      const level = (h.tagName.toLowerCase() === "h3" ? 3 : 2) as 2 | 3;
      return { id: h.id, text: h.innerText, level };
    });

    let frame = 0;
    const updateActive = () => {
      frame = 0;
      // Offset slightly past scroll-margin-top (5rem = 80px) so anchor jumps activate their target.
      const threshold = 112;
      let current = headings[0]?.id ?? "";
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= threshold) {
          current = h.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(updateActive);
      }
    };

    const init = window.requestAnimationFrame(() => {
      setItems(generated);
      updateActive();
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(init);
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <nav aria-label="Table of contents">
      <ul
        className="max-h-[60vh] overflow-y-auto text-[0.78rem]"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "var(--border-strong) transparent",
        }}
      >
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              onClick={() => setActiveId(it.id)}
              aria-current={activeId === it.id ? "location" : undefined}
              className={`unstyled block border-l py-1 leading-snug transition-colors ${
                it.level === 3 ? "pl-6" : "pl-3"
              } ${
                activeId === it.id
                  ? "border-accent text-heading"
                  : "border-border text-muted hover:border-border-strong hover:text-heading"
              }`}
            >
              {it.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
