'use client'
// src/components/shop/ProductDetail.tsx

import Link from 'next/link'
import { useState } from 'react'
import { SizeSelector } from './SizeSelector'
import { AddToCartButton } from './AddToCartButton'
import { EarlyAccessForm } from '@/components/marketing/EarlyAccessForm'
import { site, storeLive } from '@/config/site'
import type { Product, Variant } from '@/types'

export function ProductDetail({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(
    product.variants.length === 1 ? product.variants[0].size : null
  )
  const selectedVariant: Variant | null = product.variants.find((v) => v.size === selectedSize) ?? null
  const purchasable = storeLive && product.variants.some((v) => v.stock_qty > 0)

  return (
    <div>
      <p className="eyebrow mb-5">
        {site.collection.name} — {product.number}
      </p>
      <h1 className="font-display text-[clamp(3rem,6vw,5rem)] leading-[0.86] text-dbb-cream mb-6">{product.name}</h1>

      {purchasable ? (
        <p className="font-mono text-base text-dbb-cream mb-8">${product.price.toFixed(2)}</p>
      ) : (
        <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-dbb-ash mb-8 flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 bg-dbb-crimson" aria-hidden="true" />
          Coming Soon
        </p>
      )}

      <p className="font-body text-base text-dbb-ash leading-relaxed mb-10 max-w-md">{product.description}</p>

      {purchasable ? (
        <>
          {product.variants.length > 1 && (
            <div className="mb-8">
              <SizeSelector variants={product.variants} selected={selectedSize} onChange={setSelectedSize} />
            </div>
          )}
          <AddToCartButton product={product} selectedVariant={selectedVariant} />
        </>
      ) : (
        <div className="border-t border-dbb-border pt-8">
          <p className="font-body text-sm text-dbb-cream mb-5">Be first when {site.collection.name} opens.</p>
          <EarlyAccessForm source={`product:${product.slug}`} />
        </div>
      )}

      {product.details.length > 0 && (
        <div className="mt-12 pt-8 border-t border-dbb-border">
          <p className="eyebrow mb-5">Details</p>
          <ul className="flex flex-col gap-2.5">
            {product.details.map((d) => (
              <li key={d} className="font-body text-sm text-dbb-ash flex gap-4">
                <span className="mt-[0.6em] h-px w-3 bg-dbb-crimson shrink-0" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-10 font-mono text-[10px] tracking-[0.2em] uppercase text-dbb-muted">
        <Link href="/shipping-returns" className="hover:text-dbb-cream transition-colors">Shipping &amp; Returns</Link>
      </p>
    </div>
  )
}
