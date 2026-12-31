// src/components/home/Teaser.tsx
// "THE LAST $20" — cinematic teaser in a responsive frame. Plays the campaign film once media.teaser is set.

import { MediaFrame } from '@/components/ui/MediaFrame'
import { Reveal } from '@/components/ui/Reveal'
import { media } from '@/config/media'

export function Teaser() {
  return (
    <section className="bg-dbb-black pb-28 sm:pb-40" aria-label="A DBB Film">
      <div className="frame">
        <Reveal className="flex items-end justify-between gap-6 mb-6">
          <p className="eyebrow">A DBB Film</p>
          <p className="eyebrow hidden sm:block">Film 001</p>
        </Reveal>

        <Reveal>
          {/* Keep the wide still uncropped on desktop. */}
          <MediaFrame
            asset={media.teaser}
            className="aspect-[4/5] sm:aspect-[3/2] border border-dbb-border"
            sizes="(max-width: 1408px) 100vw, 1408px"
          >
            <TeaserCard />
          </MediaFrame>
        </Reveal>
      </div>
    </section>
  )
}

function TeaserCard() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
      <div className="flex justify-between font-mono text-[10px] tracking-[0.28em] uppercase text-dbb-steel">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-dbb-accent animate-rec-pulse" aria-hidden="true" />
          Film 01
        </span>
        <span>00:00:20:00</span>
      </div>

      <div className="text-center">
        <h2 id="teaser-title" className="font-display text-[clamp(3.4rem,11vw,10rem)] leading-[0.82] text-dbb-cream">
          The Last $20
        </h2>
        <p className="mt-5 sm:mt-7 font-mono text-[11px] tracking-[0.42em] uppercase text-dbb-ash">— Coming Soon —</p>
      </div>

      <div className="flex justify-between font-mono text-[10px] tracking-[0.28em] uppercase text-dbb-steel">
        <span>DBB</span>
        <span>The Decision</span>
      </div>
    </div>
  )
}
