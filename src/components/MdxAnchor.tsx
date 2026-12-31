import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

export default function MdxAnchor(props: ComponentPropsWithoutRef<"a">) {
  const { href = "", children, ...rest } = props;
  if (href.startsWith("http://") || href.startsWith("https://")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        <span className="sr-only"> (opens in new tab)</span>
      </a>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
