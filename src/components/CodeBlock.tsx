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
    <div className="code-block">
      <div className="code-block-header text-meta">
        <span>{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied code" : "Copy code"}
          className="btn-ghost -my-1"
        >
          {copied ? (
            <>
              <Check className="size-3 text-accent" aria-hidden="true" />
              <span className="text-accent">copied</span>
            </>
          ) : (
            <>
              <Copy className="size-3" aria-hidden="true" />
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
