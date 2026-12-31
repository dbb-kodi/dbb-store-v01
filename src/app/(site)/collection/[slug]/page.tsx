// src/app/(site)/collection/[slug]/page.tsx — Product detail
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { DecisionGallery } from '@/components/shop/DecisionGallery'
import { ProductDetail } from '@/components/shop/ProductDetail'
import { ProductPlate } from '@/components/shop/ProductPlate'
import { getProductBySlug, getRelatedProducts, getAllProducts, totalStock } from '@/lib/data/catalog'
import { site, storeLive } from '@/config/site'

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug)
  if (!product) return {}
  return {
    title: product.name,
    description: `${product.description} ${site.collection.name} — coming soon.`,
    alternates: { canonical: `/collection/${product.slug}` },
    openGraph: product.image_url ? { images: [product.image_url] } : undefined,
  }
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const related = getRelatedProducts(product.slug)
  const inStock = storeLive && totalStock(product) > 0

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.variants[0]?.sku,
    brand: { '@type': 'Brand', name: 'DBB' },
    ...(product.image_url ? { image: new URL(product.image_url, site.url).toString() } : {}),
    // Structured data must match what's visible — prices only appear once the store is live.
    ...(storeLive
      ? {
          offers: {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: product.price.toFixed(2),
            availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            url: `${site.url}/collection/${product.slug}`,
          },
        }
      : {}),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="frame pt-8">
        <Link href="/collection" className="eyebrow hover:text-dbb-cream transition-colors">
          ← {site.collection.name}
        </Link>
      </div>

      <section className="frame pt-8 pb-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-7">
          {product.slug === 'decision-pants' ? (
            <DecisionGallery />
          ) : (
            <div className="relative aspect-[4/5] border border-dbb-border bg-dbb-surface overflow-hidden">
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              ) : (
                <div className="grain absolute inset-0 flex flex-col justify-between p-6 sm:p-10">
                  <span className="font-mono text-[11px] tracking-[0.24em] text-dbb-steel">
                    {product.number} / {String(getAllProducts().length).padStart(2, '0')}
                  </span>
                  <span className="font-display text-[clamp(4rem,12vw,10rem)] leading-[0.8] text-dbb-cream">
                    {product.name.replace(/^Decision\s+/i, '')}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-[132px] self-start">
          <ProductDetail product={product} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="frame py-24 border-t border-dbb-border" aria-labelledby="related-title">
          <h2 id="related-title" className="eyebrow mb-10">
            Also in {site.collection.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-5 gap-y-12">
            {related.map((p) => (
              <ProductPlate key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
