'use client'

import Image from 'next/image'
import { useState } from 'react'
import { decisionGallery } from '@/config/media'

export function DecisionGallery() {
  const [selected, setSelected] = useState(0)
  const photo = decisionGallery[selected]
  return (
    <section aria-label="Decision Pants photos">
      <div className="relative aspect-[4/5] bg-dbb-surface" aria-live="polite">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={selected === 0}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-contain"
        />
      </div>
      <div className="mt-3 grid grid-cols-6 gap-2">
        {decisionGallery.map((image, index) => (
          <button
            type="button"
            key={image.src}
            aria-pressed={index === selected}
            aria-label={image.alt}
            onClick={() => setSelected(index)}
            className="relative aspect-[3/4] opacity-60 hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-1 aria-pressed:ring-dbb-cream"
          >
            <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 10vw, 16vw" className="object-cover" />
          </button>
        ))}
      </div>
    </section>
  )
}
