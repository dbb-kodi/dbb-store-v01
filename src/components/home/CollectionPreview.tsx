// src/components/home/CollectionPreview.tsx
import Link from 'next/link'
import { ProductPlate } from '@/components/shop/ProductPlate'
import { Reveal } from '@/components/ui/Reveal'
import { getFeaturedProducts } from '@/lib/data/catalog'
import { site } from '@/config/site'

export function CollectionPreview() {
  const products = getFeaturedProducts()

  return (
    <section className="bg-dbb-black py-28 sm:py-40" aria-labelledby="collection-title">
      <div className="frame">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end mb-16 sm:mb-24">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-6">Collection 01 — {String(products.length).padStart(2, '0')} {products.length === 1 ? 'Piece' : 'Pieces'}</p>
            <h2 id="collection-title" className="font-display text-[clamp(4rem,14vw,12rem)] leading-[0.82] text-dbb-cream">
              {site.collection.name}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-3">
            <p className="font-body text-xl sm:text-2xl leading-snug text-dbb-cream">{site.collection.tagline}</p>
            <Link href="/collection" className="link-line mt-8">View the collection</Link>
          </div>
        </Reveal>

        <div className={products.length === 1 ? 'max-w-xl' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-12'}>
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <ProductPlate product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
