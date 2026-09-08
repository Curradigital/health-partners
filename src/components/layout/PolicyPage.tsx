import type { ReactNode } from 'react';

export function PolicyPage({ title, children }: { title: string; children: ReactNode }) {
  return <article className="container mx-auto max-w-4xl px-5 py-20 sm:px-8">
    <h1 className="text-4xl font-bold mb-4">{title}</h1>
    <p className="text-sm text-muted-foreground mb-10">Updated 8 September 2026</p>
    <div className="space-y-6 text-foreground/85 leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_a]:underline [&_a]:underline-offset-4">{children}</div>
  </article>;
}
