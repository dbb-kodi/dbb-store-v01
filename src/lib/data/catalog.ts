// src/lib/data/catalog.ts
// THE DECISION — collection catalog.
// Static data until Supabase is connected; shapes match src/types and supabase/migrations.
// Names, prices and stock are working values — confirm with the brand before launch.

import type { Product, Category } from '@/types'
import { site } from '@/config/site'
import { media } from '@/config/media'

const APPAREL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

function variants(slug: string, sizes: string[], stockPerSize: number, color = 'Obsidian'): Product['variants'] {
  return sizes.map((size) => ({
    id: `${slug}-${size.toLowerCase().replace(/\s+/g, '-')}`,
    size,
    color,
    stock_qty: stockPerSize,
    sku: `DBB-TD-${slug.toUpperCase()}-${size.replace(/\s+/g, '')}`,
  }))
}

type Base = Omit<Product, 'variants' | 'collection' | 'image_url'> & {
  sizes: string[]
  stock: number
  image_url?: string | null
}

const base: Base[] = [
  // First drop: the pants. More pieces follow later in THE DECISION.
  {
    id: 'td-01',
    number: '01',
    name: 'Decision Pants',
    slug: 'decision-pants',
    description: 'Heavyweight pants with a clean, deliberate line. The first piece of THE DECISION.',
    price: 120,
    category: 'bottoms',
    details: ['Heavyweight fabric', 'Relaxed straight leg', 'Tonal DBB detailing'],
    featured: true,
    active: true,
    sizes: APPAREL_SIZES,
    stock: 0,
    // The pants photo set in src/config/media.ts (drop) doubles as the product image.
    image_url: media.drop?.type === 'image' ? media.drop.src : null,
  },
]

export const PRODUCTS: Product[] = base.map(({ sizes, stock, image_url, ...p }) => ({
  ...p,
  collection: site.collection.name,
  image_url: image_url ?? null,
  variants: variants(p.slug, sizes, stock),
}))

export function getAllProducts(): Product[] {
  return PRODUCTS.filter((p) => p.active)
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.active && p.featured)
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug && p.active)
}

export function getVariant(variantId: string): { product: Product; variant: Product['variants'][number] } | undefined {
  for (const product of PRODUCTS) {
    const variant = product.variants.find((v) => v.id === variantId)
    if (variant) return { product, variant }
  }
  return undefined
}

export function getRelatedProducts(slug: string, _category?: Category): Product[] {
  return PRODUCTS.filter((p) => p.active && p.slug !== slug).slice(0, 3)
}

export function totalStock(product: Product): number {
  return product.variants.reduce((sum, v) => sum + v.stock_qty, 0)
}
