"use client";

export default function JumpButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-command-menu"))}
      className="inline-flex items-center gap-1.5 text-muted hover:text-heading transition-colors cursor-pointer"
    >
      <span>Jump</span>
      <span className="kbd-key">/</span>
    </button>
  );
}
