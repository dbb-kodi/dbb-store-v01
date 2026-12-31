// src/app/(site)/about/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { MediaFrame } from '@/components/ui/MediaFrame'
import { Reveal } from '@/components/ui/Reveal'
import { media } from '@/config/media'

export const metadata: Metadata = {
  title: 'About',
  description: 'A decision. Not a dollar. DBB is built on ambition, individuality and the work of becoming who you said you would be.',
  alternates: { canonical: '/about' },
}

const principles = [
  {
    n: '01',
    title: 'Ambition',
    body: 'Wanting more isn’t greed. It’s knowing what you’re capable of and refusing to look away from it. Ambition is not a mood — it’s a standard you keep when nobody is watching.',
  },
  {
    n: '02',
    title: 'Individuality',
    body: 'We don’t make uniforms. Every piece is designed to carry the person wearing it, not replace them. Quiet in its details. Certain in its intent.',
  },
  {
    n: '03',
    title: 'Evolution',
    body: 'Who you were is a starting point, not a sentence. The work is becoming — one decision, then the next, until the person in the mirror finally matches the one in your head.',
  },
]

export default function AboutPage() {
  return (
    <>
      <section className="frame pt-16 sm:pt-24 pb-24 sm:pb-32">
        <p className="eyebrow mb-8 animate-fade-up">About DBB</p>
        <h1 className="font-display text-[clamp(4rem,14vw,13rem)] leading-[0.8] text-dbb-cream">
          <span className="block animate-fade-up" style={{ animationDelay: '120ms' }}>A decision.</span>
          <span className="block animate-fade-up" style={{ animationDelay: '260ms' }}>Not a dollar.</span>
        </h1>
      </section>

      <section className="frame pb-28 sm:pb-40 grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <MediaFrame asset={media.about} className="aspect-[4/5] border border-dbb-border" sizes="(max-width: 1024px) 100vw, 50vw">
            <span className="font-display text-[clamp(5rem,14vw,11rem)] leading-none text-dbb-border select-none" aria-hidden="true">
              DBB
            </span>
          </MediaFrame>
        </Reveal>

        <Reveal className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end" delay={120}>
          <div className="space-y-6 font-body text-lg leading-relaxed text-dbb-ash">
            <p className="text-dbb-cream text-2xl leading-snug">
              DBB didn&rsquo;t begin with money. It began with a decision.
            </p>
            <p>
              The decision to stop waiting. To stop asking for permission to want more. To treat ambition as
              something you practise, not something you announce.
            </p>
            <p>
              Everything we make carries that moment. Heavy fabrics, clean lines, nothing added for noise.
              Clothing for people who are in the middle of becoming someone &mdash; and who know exactly who.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="bg-dbb-block text-dbb-on-block py-28 sm:py-36" aria-label="What we stand for">
        <div className="frame grid gap-16 md:grid-cols-3 md:gap-10">
          {principles.map((p, i) => (
            <Reveal key={p.n} delay={i * 110}>
              <p className="font-mono text-[11px] tracking-[0.28em] text-dbb-on-block/55 mb-6">{p.n}</p>
              <h2 className="font-display text-6xl leading-[0.85] mb-6">{p.title}</h2>
              <p className="font-body text-base leading-relaxed text-dbb-on-block/75 max-w-sm">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="frame py-28 sm:py-40 text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.84] text-dbb-cream">
            We were never
            <br />
            meant to settle.
          </h2>
          <p className="mt-8 font-body text-xl text-dbb-ash">For those who know there&rsquo;s more.</p>
          <Link href="/#early-access" className="btn-primary mt-12">Get Early Access</Link>
        </Reveal>
      </section>
    </>
  )
}
