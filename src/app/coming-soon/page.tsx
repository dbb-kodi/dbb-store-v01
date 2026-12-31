// src/app/coming-soon/page.tsx
// The whole public site while it's closed. Middleware serves this at "/"
// until NEXT_PUBLIC_SITE_OPEN=true.

import type { Metadata } from 'next'
import Link from 'next/link'
import { EarlyAccessForm } from '@/components/marketing/EarlyAccessForm'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { campaign, media } from '@/config/media'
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

      <main id="main" className="flex-1">
        <section className="relative isolate mx-auto grid max-w-[1680px] md:grid-cols-2" aria-labelledby="cs-title">
          <div className="absolute inset-x-0 top-0 bottom-[18%] -z-10 md:bottom-auto md:relative md:col-start-2 md:row-start-1">
            <MediaFrame
              asset={campaign.laundromat}
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-full w-full [&_img]:object-[42%_center] md:[&_img]:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dbb-black via-black/15 to-black/30 md:hidden" />
          </div>
          <div className="flex min-h-[max(620px,calc(100svh-36px))] flex-col justify-between px-6 py-7 md:col-start-1 md:row-start-1 md:min-h-[clamp(600px,calc(100svh-36px),1000px)] md:px-[5vw] md:py-12">
            <p className="font-display text-[38px] leading-none tracking-[0.08em] text-white md:text-dbb-cream">DBB.</p>
            <div className="animate-fade-up pb-3 md:my-auto md:py-12">
              <p className="eyebrow mb-5 !text-white md:!text-dbb-ash">Chapter {site.chapter}</p>
              <h1
                id="cs-title"
                className="font-display text-[clamp(4.25rem,19vw,7rem)] leading-[0.84] text-white md:text-[min(10.7vw,11rem)] md:text-dbb-cream"
              >
                {site.collection.name.split(' ').map((word) => (
                  <span key={word} className="block">
                    {word}
                  </span>
                ))}
              </h1>
              <p className="mt-6 font-body text-lg text-white md:text-dbb-ash">We were never meant to settle.</p>
              <a href="#early-access" className="btn-primary mt-8 w-full sm:max-w-xs">
                Get Early Access <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-5 sm:px-10 py-16 md:py-28">
          <section className="grid gap-3 md:grid-cols-[2fr_1fr]" aria-label="Decision Pants">
            <MediaFrame
              asset={campaign.backDetail}
              className="aspect-[4/3]"
              sizes="(min-width: 1280px) 800px, (min-width: 768px) 64vw, 100vw"
            />
            <MediaFrame
              asset={media.drop}
              className="aspect-[4/5] md:aspect-auto"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          </section>
          <p className="mt-4 flex justify-between gap-2 eyebrow">
            <span>01 — Decision Pants</span>
            <span>Coming Soon</span>
          </p>

          <section className="mt-16 md:mt-28 grid md:grid-cols-2 bg-dbb-surface" aria-labelledby="cs-film">
            <MediaFrame
              asset={campaign.afterHours}
              className="aspect-[4/5] md:aspect-[3/4]"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12 md:px-[5vw]">
              <div className="text-right">
                <p className="eyebrow">Available Balance</p>
                <p className="mt-2 font-display text-[clamp(2.4rem,9vw,3.4rem)] leading-none text-dbb-steel">
                  {site.balance}
                </p>
              </div>
              <p className="eyebrow mt-14 flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 bg-dbb-accent animate-rec-pulse" aria-hidden="true" />
                DBB Presents — Film 001
              </p>
              <h2
                id="cs-film"
                className="mt-5 font-display text-[clamp(2.6rem,11vw,4rem)] leading-[0.88] text-dbb-cream"
              >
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

          <section className="grid md:grid-cols-2 bg-dbb-block text-dbb-on-block" aria-labelledby="cs-mentality">
            <MediaFrame
              asset={campaign.portrait}
              className="aspect-[3/4] md:col-start-2 md:row-start-1"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className="self-center px-6 py-12 md:px-[5vw] md:col-start-1 md:row-start-1">
              <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-dbb-on-block/55">The Mentality</p>
              <h2
                id="cs-mentality"
                className="mt-5 font-display text-[clamp(2.4rem,10vw,3.6rem)] leading-[0.9] text-dbb-on-block"
              >
                Being broke
                <br />
                was never
                <br />
                the plan.
              </h2>
              <p className="mt-5 font-body text-lg leading-snug text-dbb-on-block/65">
                Where we started is not where we end.
              </p>
            </div>
          </section>
          <section
            id="early-access"
            className="mt-20 sm:mt-24 w-full max-w-xl mx-auto text-center animate-fade-up"
            style={{ animationDelay: '640ms' }}
            aria-labelledby="cs-signup"
          >
            <p className="eyebrow mb-5">Chapter {site.chapter} — Early Access</p>
            <h2 id="cs-signup" className="font-display text-[clamp(2.4rem,10vw,3.6rem)] leading-[0.9] text-dbb-cream">
              Before the
              <br />
              world knows.
            </h2>
            <p className="mt-4 font-body text-lg text-dbb-ash">Be part of what comes next.</p>
            <EarlyAccessForm
              source="coming-soon"
              stacked
              placeholder="Your email address"
              cta="Join the First Release ↗"
              className="mt-8 text-left"
            />
          </section>
        </div>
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
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="nav-link">
                  {l.label}
                </a>
              ) : (
                <Link key={l.label} href={l.href} className="nav-link">
                  {l.label}
                </Link>
              ),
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
