import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BlogNotFound() {
  return (
    <div className="page">
      <div className="text-meta">404</div>
      <h1 className="mt-2 heading-page">Post not found</h1>
      <p className="mt-2 text-copy text-muted">
        This post doesn&apos;t exist or has moved.
      </p>
      <div className="mt-6 flex items-center gap-6 text-ui">
        <Link
          href="/blog"
          className="unstyled inline-flex items-center gap-2 text-heading hover:text-accent transition-colors"
        >
          <ArrowLeft className="size-3" aria-hidden="true" />
          <span>All writing</span>
        </Link>
        <Link
          href="/"
          className="unstyled text-muted hover:text-heading transition-colors"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
