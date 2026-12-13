"use client";

import { Suspense } from "react";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import { usePathname } from "next/navigation";

function AppShellContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isBlog = pathname?.startsWith("/blog") ?? false;
  const isCv = pathname?.startsWith("/cv") ?? false;
  const standalone = isBlog || isCv;

  return (
    <>
      <MobileNav />
      {standalone ? (
        <main id="main" className="min-w-0 pt-16 lg:pt-0">
          {children}
        </main>
      ) : (
        <div className="max-w-6xl mx-auto lg:px-10 lg:grid lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[370px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
          <Sidebar />
          <main id="main" className="min-w-0 pt-16 lg:pt-0">
            {children}
          </main>
        </div>
      )}
    </>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <main id="main" className="bg-background min-h-screen">
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-muted mono text-xs">Loading...</div>
          </div>
        </main>
      }
    >
      <AppShellContent>{children}</AppShellContent>
    </Suspense>
  );
}
