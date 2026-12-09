// src/components/home/EarlyAccess.tsx
import { EarlyAccessForm } from '@/components/marketing/EarlyAccessForm'
import { Reveal } from '@/components/ui/Reveal'
import { site } from '@/config/site'

export function EarlyAccess({ source = 'home' }: { source?: string }) {
  return (
    <section id="early-access" className="scroll-mt-[100px] bg-dbb-black border-t border-dbb-border py-28 sm:py-36" aria-labelledby="early-access-title">
      <div className="frame grid gap-12 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow mb-6">Early Access</p>
          <h2 id="early-access-title" className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.86] text-dbb-cream">
            Everything changes
            <br />
            when you decide.
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
          <p className="font-body text-base text-dbb-ash leading-relaxed mb-8 max-w-md">
            {site.collection.name} opens to the list first. Leave your email and you&rsquo;ll hear before anyone else.
          </p>
          <EarlyAccessForm source={source} />
        </Reveal>
      </div>
    </section>
  )
}
