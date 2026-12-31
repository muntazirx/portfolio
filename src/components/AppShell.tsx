"use client";

import { useState } from "react";
import Masthead from "@/components/Masthead";
import CommandMenu, { type CommandPost } from "@/components/CommandMenu";
import { contactEmail, siteMeta } from "@/data/site";

type Props = {
  children: React.ReactNode;
  posts?: CommandPost[];
};

export default function AppShell({ children, posts = [] }: Props) {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Masthead
        commandOpen={commandOpen}
        onOpenCommand={() => setCommandOpen(true)}
      />
      <main id="main" className="flex-1 min-w-0">
        {children}
      </main>
      <footer className="print:hidden border-t border-border">
        <div className="page-row h-12 flex items-center justify-between gap-4 text-meta">
          <span>{siteMeta.name}</span>
          <div className="flex items-center gap-6">
            <a
              href="/feed.xml"
              className="unstyled inline-flex h-12 items-center hover:text-heading transition-colors"
            >
              RSS
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="unstyled inline-flex h-12 items-center hover:text-heading transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} posts={posts} />
    </div>
  );
}
