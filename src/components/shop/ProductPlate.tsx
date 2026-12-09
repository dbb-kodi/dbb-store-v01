// src/components/shop/ProductPlate.tsx
// Typographic product card. Swaps to the product photo once `image_url` is set.

import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/types'
import { storeLive } from '@/config/site'
import { totalStock } from '@/lib/data/catalog'

export function ProductPlate({ product, priority = false }: { product: Product; priority?: boolean }) {
  const available = storeLive && totalStock(product) > 0

  return (
    <Link href={`/collection/${product.slug}`} className="group block" aria-label={`${product.name} — ${available ? 'available' : 'coming soon'}`}>
      <div className="relative aspect-[4/5] overflow-hidden border border-dbb-border bg-dbb-surface transition-colors duration-500 ease-cinematic group-hover:border-dbb-cream/40">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-[1.4s] ease-cinematic group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grain absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
            <span className="font-mono text-[11px] tracking-[0.24em] text-dbb-steel">{product.number}</span>
            <span className="font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-[0.85] text-dbb-cream transition-transform duration-700 ease-cinematic group-hover:-translate-y-1">
              {product.name.replace(/^Decision\s+/i, '')}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <p className="font-body text-sm text-dbb-cream">{product.name}</p>
        {available ? (
          <p className="font-mono text-xs text-dbb-ash">${product.price.toFixed(0)}</p>
        ) : (
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-dbb-steel flex items-center gap-2 whitespace-nowrap">
            <span className="h-1 w-1 bg-dbb-crimson" aria-hidden="true" />
            Coming Soon
          </p>
        )}
      </div>
    </Link>
  )
}
