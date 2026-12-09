// src/app/(site)/collection/page.tsx — THE DECISION
import type { Metadata } from 'next'
import { ProductPlate } from '@/components/shop/ProductPlate'
import { EarlyAccess } from '@/components/home/EarlyAccess'
import { getAllProducts } from '@/lib/data/catalog'
import { site } from '@/config/site'

export const metadata: Metadata = {
  title: site.collection.name,
  description: `${site.collection.name} by DBB. ${site.collection.tagline} Coming soon.`,
  alternates: { canonical: '/collection' },
}

export default function CollectionPage() {
  const products = getAllProducts()

  return (
    <>
      <section className="frame pt-16 sm:pt-24 pb-20 sm:pb-28">
        <p className="eyebrow mb-6 animate-fade-up">Collection 01 — {String(products.length).padStart(2, '0')} {products.length === 1 ? 'Piece' : 'Pieces'}</p>
        <h1 className="font-display text-[clamp(4rem,16vw,14rem)] leading-[0.8] text-dbb-cream animate-fade-up" style={{ animationDelay: '120ms' }}>
          {site.collection.name}
        </h1>
        <div className="mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6 animate-fade-up" style={{ animationDelay: '240ms' }}>
          <p className="font-body text-xl sm:text-2xl text-dbb-cream max-w-md leading-snug">{site.collection.tagline}</p>
          <p className="eyebrow flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 bg-dbb-crimson" aria-hidden="true" />
            Coming Soon
          </p>
        </div>
      </section>

      <section className="frame pb-28 sm:pb-40" aria-label="Pieces">
        <div className={products.length === 1 ? 'max-w-xl' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12'}>
          {products.map((p, i) => (
            <ProductPlate key={p.id} product={p} priority={i < 2} />
          ))}
        </div>
      </section>

      <EarlyAccess source="collection" />
    </>
  )
}
