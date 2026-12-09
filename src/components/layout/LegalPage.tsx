// src/components/layout/LegalPage.tsx
import type { ReactNode } from 'react'

export function LegalPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated: string; children: ReactNode }) {
  return (
    <section className="frame pt-16 sm:pt-24 pb-28 sm:pb-40">
      <p className="eyebrow mb-8">{eyebrow}</p>
      <h1 className="font-display text-[clamp(3.4rem,10vw,9rem)] leading-[0.82] text-dbb-cream">{title}</h1>
      <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-dbb-muted mt-8">Last updated {updated}</p>
      <div className="mt-16 grid lg:grid-cols-12">
        <div className="prose-dbb lg:col-span-8 lg:col-start-3 max-w-[68ch]">{children}</div>
      </div>
    </section>
  )
}
