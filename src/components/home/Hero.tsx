// src/components/home/Hero.tsx
import Link from 'next/link'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { campaign, media } from '@/config/media'
import { site } from '@/config/site'

const lines = ['We were', 'never meant', 'to settle.']

export function Hero() {
  return (
    <section className="relative isolate flex h-[calc(100svh-100px)] min-h-[620px] max-h-[1080px] flex-col overflow-hidden bg-dbb-black">
      {/* Reserved for the campaign hero film / still. */}
      <div className="absolute inset-0 -z-10" aria-hidden={!media.hero}>
        <MediaFrame asset={media.hero} priority className="hidden md:block h-full w-full [&_img]:object-[center_30%]" />
        <MediaFrame asset={campaign.laundromat} className="md:hidden h-full w-full" />
        {media.hero && <div className="absolute inset-0 bg-dbb-black/55" />}
      </div>

      <div className="frame w-full flex items-center justify-between pt-8">
        <p className="eyebrow">DBB — {site.collection.name}</p>
        <p className="eyebrow flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 bg-dbb-accent animate-rec-pulse" aria-hidden="true" />
          Coming Soon
        </p>
      </div>

      <div className="frame w-full flex-1 flex flex-col justify-end pb-14 sm:pb-20 pt-24">
        <h1 className="font-display text-[clamp(3.6rem,13.5vw,13rem)] leading-[0.84] text-dbb-cream">
          {lines.map((line, i) => (
            <span key={line} className="block animate-fade-up" style={{ animationDelay: `${150 + i * 140}ms` }}>
              {line}
            </span>
          ))}
        </h1>

        <div
          className="mt-10 sm:mt-14 h-px w-full bg-dbb-border origin-left animate-line-in"
          style={{ animationDelay: '600ms' }}
        />

        <div
          className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between animate-fade-up"
          style={{ animationDelay: '750ms' }}
        >
          <p className="font-body text-lg sm:text-xl text-dbb-ash max-w-sm leading-snug">
            For those who know there&rsquo;s more.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
            <Link href="#early-access" className="btn-primary">
              Get Early Access
            </Link>
            <Link href="/collection" className="link-line self-start sm:self-auto">
              The Decision
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
