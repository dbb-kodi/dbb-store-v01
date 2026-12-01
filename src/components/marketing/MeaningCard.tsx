'use client'
// src/components/marketing/MeaningCard.tsx
// "A DECISION. NOT A DOLLAR." — opens in place to reveal what DBB stands for,
// so the story is available while the rest of the site is closed.

import { useId, useState } from 'react'

export function MeaningCard() {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <div className={`border transition-colors duration-500 ease-cinematic ${open ? 'border-dbb-cream/30' : 'border-dbb-border hover:border-dbb-cream/30'} bg-dbb-surface`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="group w-full px-6 py-10 sm:px-10 sm:py-12 text-center"
      >
        <span className="block font-display text-[clamp(2.4rem,9vw,3.6rem)] leading-[0.88] text-dbb-cream">
          A decision.
          <br />
          Not a dollar.
        </span>
        <span className="mt-6 inline-flex items-center gap-3 font-body text-[15px] text-dbb-ash group-hover:text-dbb-cream transition-colors">
          Discover the meaning behind DBB.
          <span
            aria-hidden="true"
            className={`font-mono text-dbb-crimson transition-transform duration-500 ease-cinematic ${open ? 'rotate-45' : ''}`}
          >
            +
          </span>
        </span>
      </button>

      <div
        id={id}
        role="region"
        className={`grid transition-[grid-template-rows] duration-700 ease-cinematic ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden" aria-hidden={!open}>
          <div className="mx-6 sm:mx-10 border-t border-dbb-border pt-8 pb-10 space-y-5 text-left font-body text-[15px] leading-relaxed text-dbb-ash">
            <p className="text-dbb-cream">DBB didn&rsquo;t begin with money. It began with a decision.</p>
            <p>
              The decision to stop waiting. To stop asking for permission to want more. To treat ambition as
              something you practise, not something you announce.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                ['Ambition', 'A standard you keep when nobody is watching.'],
                ['Individuality', 'Clothing that carries the person wearing it — never replaces them.'],
                ['Evolution', 'Who you were is a starting point, not a sentence.'],
              ].map(([title, line]) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-[0.7em] h-px w-3 shrink-0 bg-dbb-crimson" aria-hidden="true" />
                  <span>
                    <span className="font-mono text-[11px] tracking-[0.24em] uppercase text-dbb-cream mr-2">{title}</span>
                    {line}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
