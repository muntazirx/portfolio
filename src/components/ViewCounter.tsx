"use client";

import { useEffect, useState } from "react";
import { analytics } from "@/data/site";

type Props = {
  slug: string;
};

/** Appends " · N views" to the post metadata line when GoatCounter is enabled. */
export default function ViewCounter({ slug }: Props) {
  const [count, setCount] = useState<string | null>(null);

  useEffect(() => {
    const code = analytics.goatcounterCode?.trim();
    if (!code) return;

    const controller = new AbortController();
    // GoatCounter public counter API: paths are appended after /counter/
    // and start with a leading "/", so the URL contains a double slash.
    // Docs: https://www.goatcounter.com/help/counter
    const url = `https://${code}.goatcounter.com/counter//blog/${slug}.json`;

    fetch(url, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: string } | null) => {
        if (data?.count) setCount(data.count);
      })
      .catch(() => {
        // Ignore: the counter is optional and public stats may be disabled.
      });

    return () => controller.abort();
  }, [slug]);

  if (!count) return null;

  return <span> · {count} views</span>;
}
