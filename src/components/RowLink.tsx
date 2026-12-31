import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Makes a whole list row one link, so there is one target per row instead of
 * a title link plus a second link to the same place. Internal paths use
 * next/link; everything else opens in a new tab. Without an href it renders
 * a plain div.
 */
export default function RowLink({ href, className = "", children }: Props) {
  const classes = `unstyled group block ${className}`;

  if (!href) return <div className={className}>{children}</div>;

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {children}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}
