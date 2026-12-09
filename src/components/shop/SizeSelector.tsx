'use client'
// src/components/shop/SizeSelector.tsx

import type { Variant } from '@/types'

interface Props {
  variants: Variant[]
  selected: string | null
  onChange: (size: string) => void
}

export function SizeSelector({ variants, selected, onChange }: Props) {
  return (
    <fieldset>
      <legend className="eyebrow mb-4">Size</legend>
      <div className="grid grid-cols-6 gap-2 max-w-md">
        {variants.map((v) => {
          const isSelected = selected === v.size
          const unavailable = v.stock_qty === 0
          return (
            <button
              key={v.id}
              type="button"
              disabled={unavailable}
              aria-pressed={isSelected}
              title={unavailable ? 'Coming soon' : undefined}
              onClick={() => onChange(v.size)}
              className={`h-12 font-mono text-xs tracking-wider border transition-colors duration-300 ${
                unavailable
                  ? 'border-dbb-border text-dbb-muted cursor-not-allowed'
                  : isSelected
                  ? 'border-dbb-cream bg-dbb-cream text-dbb-black'
                  : 'border-dbb-border text-dbb-cream hover:border-dbb-cream'
              }`}
            >
              {v.size}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
