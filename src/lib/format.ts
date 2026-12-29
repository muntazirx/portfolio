/** "2026-05-11" -> "May 11, 2026". Falls back to the year when no date is set. */
export function formatPostDate(date?: string, year?: string): string {
  if (!date) return year ?? "";
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return year ?? date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

/** "6 min read" -> "6 min" */
export function compactReadTime(rt?: string): string {
  if (!rt) return "";
  return rt.replace(/\s*read$/i, "");
}
