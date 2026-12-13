"use client";

import {
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";
import { Check, Copy } from "lucide-react";

type PreProps = ComponentPropsWithoutRef<"pre"> & {
  "data-language"?: string;
};

function getLanguageLabel(props: PreProps): string {
  if (typeof props["data-language"] === "string" && props["data-language"]) {
    return props["data-language"];
  }
  if (isValidElement<{ "data-language"?: string }>(props.children)) {
    const childLang = props.children.props?.["data-language"];
    if (typeof childLang === "string" && childLang) {
      return childLang;
    }
  }
  return "code";
}

export default function CodeBlock(props: PreProps) {
  const { children, className, ...rest } = props;
  const preRef = useRef<HTMLPreElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);

  const language = getLanguageLabel(props);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    const text = preRef.current?.innerText ?? "";
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be blocked in non-secure contexts.
    }
  };

  return (
    <div className="code-block my-5 rounded-md border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[var(--border)] mono text-[0.7rem] text-muted">
        <span>{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied code" : "Copy code"}
          className="inline-flex items-center gap-1.5 text-muted hover:text-accent transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span className="text-accent">copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>copy</span>
            </>
          )}
        </button>
      </div>
      <pre ref={preRef} {...rest} className={className}>
        {children}
      </pre>
    </div>
  );
}
