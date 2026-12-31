// src/components/home/Manifesto.tsx — the highlight block
import Link from 'next/link'
import { Reveal } from '@/components/ui/Reveal'

export function Manifesto() {
  return (
    <section className="bg-dbb-block text-dbb-on-block py-28 sm:py-40" aria-labelledby="manifesto-title">
      <div className="frame grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-dbb-on-block/55 mb-8">About DBB</p>
          <h2 id="manifesto-title" className="font-display text-[clamp(3.4rem,9vw,8.5rem)] leading-[0.84]">
            A decision.
            <br />
            Not a dollar.
          </h2>
        </Reveal>

        <Reveal className="lg:col-span-4 lg:col-start-9 flex flex-col justify-end" delay={120}>
          <p className="font-body text-lg leading-relaxed text-dbb-on-block/80">
            DBB was never about money. It&rsquo;s about the moment you stop waiting for permission &mdash;
            when ambition becomes a choice you make every day, and who you&rsquo;re becoming matters more
            than who you were.
          </p>
          <Link href="/about" className="link-line !text-dbb-on-block mt-10 self-start">
            Read more
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
