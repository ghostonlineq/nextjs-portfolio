import type { ReactNode } from "react";

interface AboutLayoutProps {
  children: ReactNode;
}

export default function AboutLayout({ children }: AboutLayoutProps) {
  return (
    <section className="min-h-screen bg-zinc-950 pt-24">
      <div className="mx-auto max-w-7xl px-8">
        <h1 className="mb-8 text-3xl font-bold text-white">About Section</h1>

        {children}
      </div>
    </section>
  );
}
