// src/app/coming-soon/page.tsx
// The whole public site while it's closed. Middleware serves this at "/"
// until NEXT_PUBLIC_SITE_OPEN=true.

import type { Metadata } from 'next'
import Link from 'next/link'
import { EarlyAccessForm } from '@/components/marketing/EarlyAccessForm'
import { MeaningCard } from '@/components/marketing/MeaningCard'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { media } from '@/config/media'
import { site } from '@/config/site'

export const metadata: Metadata = {
  title: { absolute: `DBB — ${site.collection.name} — Coming Soon` },
  description: `${site.collection.name}. ${site.collection.tagline} Join early access for first access and exclusive releases.`,
  alternates: { canonical: '/' },
}

const links = [
  { href: site.social.instagram.url, label: 'Instagram', external: true },
  { href: site.social.tiktok.url, label: 'TikTok', external: true },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
]

export default function ComingSoonPage() {
  return (
    <div className="min-h-svh flex flex-col bg-dbb-black">
      <p className="bg-dbb-crimson text-dbb-cream h-9 flex items-center justify-center font-mono text-[10px] sm:text-[11px] tracking-[0.32em] uppercase">
        {site.announcement}
      </p>

      <header className="flex justify-center pt-10 sm:pt-14">
        <span className="font-display text-[32px] leading-none tracking-[0.2em] text-dbb-cream" aria-label="DBB">
          DBB
        </span>
      </header>

      <main id="main" className="flex-1 w-full max-w-5xl mx-auto px-6 pt-16 sm:pt-24 pb-20 flex flex-col">
        <section className="text-center" aria-labelledby="cs-title">
          <p className="eyebrow mb-6 animate-fade-up">{site.collection.name}</p>
          <h1 id="cs-title" className="font-display text-[clamp(3rem,13.5vw,8.5rem)] leading-[0.84] text-dbb-cream">
            <span className="block animate-fade-up" style={{ animationDelay: '120ms' }}>We were never</span>
            <span className="block animate-fade-up" style={{ animationDelay: '240ms' }}>meant to settle.</span>
          </h1>
          <p className="mt-6 font-body text-lg text-dbb-ash animate-fade-up" style={{ animationDelay: '360ms' }}>
            For those who know there&rsquo;s more.
          </p>
        </section>

        {/* First drop — the pants. Appears once media.drop is set. */}
        {media.drop && (
          <figure className="mt-16 sm:mt-24 w-full max-w-xl mx-auto animate-fade-up" style={{ animationDelay: '420ms' }}>
            <MediaFrame asset={media.drop} aspect="4 / 5" priority sizes="(max-width: 640px) 100vw, 576px" className="border border-dbb-border" />
            <figcaption className="mt-4 flex justify-between eyebrow">
              <span>01 — {site.collection.name}</span>
              <span>Coming Soon</span>
            </figcaption>
          </figure>
        )}

        <div className="mt-16 sm:mt-24 w-full max-w-xl mx-auto animate-fade-up" style={{ animationDelay: '480ms' }}>
          <MeaningCard />
        </div>

        <section id="early-access" className="mt-16 sm:mt-20 w-full max-w-xl mx-auto text-center animate-fade-up" style={{ animationDelay: '600ms' }} aria-labelledby="cs-signup">
          <h2 id="cs-signup" className="font-display text-[clamp(2rem,8vw,3.4rem)] leading-[0.9] text-dbb-cream">
            Be part of the beginning.
          </h2>
          <p className="mt-4 font-body text-base text-dbb-ash">Early access. Exclusive releases.</p>
          <EarlyAccessForm source="coming-soon" stacked placeholder="Your email address" className="mt-8 text-left" />
        </section>

        {/* "THE LAST $20" film. Appears once media.teaser is set; until then, a one-line teaser. */}
        {media.teaser ? (
          <figure className="mt-20 sm:mt-28 w-full">
            <MediaFrame asset={media.teaser} className="aspect-[4/5] sm:aspect-[2.39/1] border border-dbb-border" sizes="(max-width: 1024px) 100vw, 1024px" />
            <figcaption className="mt-4 flex justify-between eyebrow">
              <span className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 bg-dbb-crimson animate-rec-pulse" aria-hidden="true" />
                The Last $20
              </span>
              <span>Coming Soon</span>
            </figcaption>
          </figure>
        ) : (
          <p className="mt-16 text-center font-mono text-[10px] tracking-[0.32em] uppercase text-dbb-steel flex items-center justify-center gap-2.5">
            <span className="h-1.5 w-1.5 bg-dbb-crimson animate-rec-pulse" aria-hidden="true" />
            The Last $20 — Coming Soon
          </p>
        )}
      </main>

      <footer className="border-t border-dbb-border">
        <div className="max-w-xl mx-auto px-6 py-8 flex flex-col items-center gap-5">
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-7 gap-y-3">
            {links.map((l) =>
              l.external ? (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="nav-link">{l.label}</a>
              ) : (
                <Link key={l.label} href={l.href} className="nav-link">{l.label}</Link>
              )
            )}
          </nav>
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-dbb-muted">
            © {new Date().getFullYear()} {site.legalName} · {site.domainLabel}
          </p>
        </div>
      </footer>
    </div>
  )
}
