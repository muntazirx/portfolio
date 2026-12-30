import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="page">
      <div className="text-meta">404</div>
      <h1 className="mt-2 heading-page">Page not found</h1>
      <p className="mt-2 text-copy text-muted">
        This page doesn&apos;t exist or has moved.
      </p>
      <div className="mt-6">
        <Link
          href="/"
          className="unstyled inline-flex items-center gap-2 text-ui text-heading hover:text-accent transition-colors"
        >
          <ArrowLeft className="size-3" aria-hidden="true" />
          <span>Back home</span>
        </Link>
      </div>
    </div>
  );
}
