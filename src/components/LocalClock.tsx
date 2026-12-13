"use client";

import { useEffect, useState } from "react";

function formatRiyadhTime(): string {
  try {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Riyadh",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    return `${formatter.format(new Date())} AST`;
  } catch {
    return "UTC+3";
  }
}

export default function LocalClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(formatRiyadhTime());
    const init = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 30_000);
    return () => {
      window.clearTimeout(init);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <span className="mono text-xs text-muted inline-flex items-center gap-2">
      <span
        className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
        aria-hidden="true"
      />
      <span>Al Khobar, SA</span>
      <span className="text-foreground/25" aria-hidden="true">
        ·
      </span>
      <span>{time ?? "UTC+3"}</span>
    </span>
  );
}
