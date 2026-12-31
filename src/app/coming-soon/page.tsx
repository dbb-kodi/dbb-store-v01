// src/app/coming-soon/page.tsx
// The whole public site while it's closed. Middleware serves this at "/"
// until NEXT_PUBLIC_SITE_OPEN=true.

import type { Metadata } from 'next'
import Link from 'next/link'
import { EarlyAccessForm } from '@/components/marketing/EarlyAccessForm'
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
      <p className="bg-dbb-accent text-dbb-on-accent h-9 flex items-center justify-center font-mono text-[10px] sm:text-[11px] tracking-[0.32em] uppercase">
        {site.announcement}
      </p>

      <header className="flex justify-center pt-10 sm:pt-14">
        <span className="font-display text-[32px] leading-none tracking-[0.2em] text-dbb-cream" aria-label="DBB">
          DBB.
        </span>
      </header>

      <main id="main" className="flex-1 w-full max-w-5xl mx-auto px-6 pt-16 sm:pt-24 pb-20 flex flex-col">
        <section className="text-center" aria-labelledby="cs-title">
          <p className="eyebrow mb-6 animate-fade-up">Chapter {site.chapter}</p>
          <h1 id="cs-title" className="font-display text-[clamp(3rem,13.5vw,8.5rem)] leading-[0.84] text-dbb-cream animate-fade-up" style={{ animationDelay: '120ms' }}>
            {site.collection.name}.
          </h1>
          <p className="mt-6 font-body text-lg text-dbb-ash animate-fade-up" style={{ animationDelay: '240ms' }}>
            We were never meant to settle.
          </p>
          <a href="#early-access" className="btn-primary mt-10 w-full max-w-sm animate-fade-up" style={{ animationDelay: '360ms' }}>
            Get Early Access <span aria-hidden="true">↗</span>
          </a>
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

        {/* Film 001. The film itself appears at the top of the card once media.teaser is set. */}
        <section className="mt-16 sm:mt-24 w-full max-w-xl mx-auto bg-dbb-surface border border-dbb-border animate-fade-up" style={{ animationDelay: '480ms' }} aria-labelledby="cs-film">
          {media.teaser && (
            <MediaFrame asset={media.teaser} className="aspect-[4/5] sm:aspect-[2.39/1] border-b border-dbb-border" sizes="(max-width: 640px) 100vw, 576px" />
          )}
          <div className="px-6 py-10 sm:px-10 sm:py-12">
            <div className="text-right">
              <p className="eyebrow">Available Balance</p>
              <p className="mt-2 font-display text-[clamp(2.4rem,9vw,3.4rem)] leading-none text-dbb-steel">{site.balance}</p>
            </div>
            <p className="eyebrow mt-14 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 bg-dbb-accent animate-rec-pulse" aria-hidden="true" />
              DBB Presents — Film 001
            </p>
            <h2 id="cs-film" className="mt-5 font-display text-[clamp(2.6rem,11vw,4rem)] leading-[0.88] text-dbb-cream">
              Nothing
              <br />
              to lose.
            </h2>
            <p className="mt-5 font-body text-lg leading-snug text-dbb-ash">
              Almost nothing left.
              <br />
              Everything ahead.
            </p>
            <p className="eyebrow mt-6">Coming Soon</p>
          </div>
        </section>

        <section className="mt-6 w-full max-w-xl mx-auto bg-dbb-block px-6 py-12 sm:px-10 sm:py-14 text-center animate-fade-up" style={{ animationDelay: '560ms' }} aria-labelledby="cs-mentality">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-dbb-on-block/55">The Mentality</p>
          <h2 id="cs-mentality" className="mt-5 font-display text-[clamp(2.4rem,10vw,3.6rem)] leading-[0.9] text-dbb-on-block">
            Being broke
            <br />
            was never
            <br />
            the plan.
          </h2>
          <p className="mt-5 font-body text-lg leading-snug text-dbb-on-block/65">Where we started is not where we end.</p>
        </section>

        <section id="early-access" className="mt-20 sm:mt-24 w-full max-w-xl mx-auto text-center animate-fade-up" style={{ animationDelay: '640ms' }} aria-labelledby="cs-signup">
          <p className="eyebrow mb-5">Chapter {site.chapter} — Early Access</p>
          <h2 id="cs-signup" className="font-display text-[clamp(2.4rem,10vw,3.6rem)] leading-[0.9] text-dbb-cream">
            Before the
            <br />
            world knows.
          </h2>
          <p className="mt-4 font-body text-lg text-dbb-ash">Be part of what comes next.</p>
          <EarlyAccessForm source="coming-soon" stacked placeholder="Your email address" cta="Join the First Release ↗" className="mt-8 text-left" />
        </section>
      </main>

      <footer className="border-t border-dbb-border">
        <div className="max-w-xl mx-auto px-6 py-10 flex flex-col items-center gap-5">
          <div className="text-center">
            <p className="font-display text-4xl leading-none text-dbb-cream">DBB.</p>
            <p className="mt-4 eyebrow">Done Being Broke</p>
            <p className="mt-2 eyebrow">Est. 2026</p>
          </div>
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
