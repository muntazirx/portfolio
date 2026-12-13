"use client";

import { useEffect, useState } from "react";
import Masthead from "@/components/Masthead";
import CommandMenu, { type CommandPost } from "@/components/CommandMenu";

type Props = {
  children: React.ReactNode;
  posts?: CommandPost[];
};

export default function AppShell({ children, posts = [] }: Props) {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onOpenEvent = () => setCommandOpen(true);
    window.addEventListener("open-command-menu", onOpenEvent);
    return () => window.removeEventListener("open-command-menu", onOpenEvent);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Masthead onOpenCommand={() => setCommandOpen(true)} />
      <main id="main" className="flex-1 min-w-0">
        {children}
      </main>
      <CommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        posts={posts}
      />
    </div>
  );
}
