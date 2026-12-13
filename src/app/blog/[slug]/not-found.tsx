import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BlogNotFound() {
  return (
    <div className="max-w-[700px] mx-auto px-5 sm:px-6 pt-24 pb-20">
      <div className="mono text-xs text-muted">404</div>
      <h1 className="mt-2 text-xl sm:text-2xl font-medium text-heading tracking-[-0.025em]">
        Post not found
      </h1>
      <p className="mt-2.5 text-sm text-muted max-w-md leading-relaxed">
        The writeup you requested does not exist or has moved.
      </p>
      <div className="mt-7 flex items-center gap-5 text-sm">
        <Link
          href="/blog"
          className="unstyled inline-flex items-center gap-1.5 text-heading hover:text-accent transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All writing</span>
        </Link>
        <Link
          href="/"
          className="unstyled text-muted hover:text-heading transition-colors"
        >
          Index
        </Link>
      </div>
    </div>
  );
}
