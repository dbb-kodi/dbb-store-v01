// src/lib/data/catalog.ts
// THE DECISION — collection catalog.
// Static data until Supabase is connected; shapes match src/types and supabase/migrations.
// Names, prices and stock are working values — confirm with the brand before launch.

import type { Product, Category } from '@/types'
import { site } from '@/config/site'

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
  {
    id: 'td-01',
    number: '01',
    name: 'Decision Hoodie',
    slug: 'decision-hoodie',
    description: 'Heavyweight fleece. Boxed through the body, dropped through the shoulder. Built to be worn for years, not seasons.',
    price: 140,
    category: 'outerwear',
    details: ['Heavyweight brushed fleece', 'Boxy fit, dropped shoulder', 'Double-lined hood'],
    featured: true,
    active: true,
    sizes: APPAREL_SIZES,
    stock: 0,
  },
  {
    id: 'td-02',
    number: '02',
    name: 'Decision Tee',
    slug: 'decision-tee',
    description: 'A dense, structured tee with a clean drape. The foundation of everything else.',
    price: 60,
    category: 'tops',
    details: ['Heavyweight cotton jersey', 'Relaxed fit', 'Ribbed crew neck'],
    featured: true,
    active: true,
    sizes: APPAREL_SIZES,
    stock: 0,
  },
  {
    id: 'td-03',
    number: '03',
    name: 'Decision Long Sleeve',
    slug: 'decision-long-sleeve',
    description: 'Long sleeve in the same heavyweight jersey. Quiet on the front. The statement is on the back.',
    price: 75,
    category: 'tops',
    details: ['Heavyweight cotton jersey', 'Relaxed fit', 'Back print'],
    featured: true,
    active: true,
    sizes: APPAREL_SIZES,
    stock: 0,
  },
  {
    id: 'td-04',
    number: '04',
    name: 'Decision Cap',
    slug: 'decision-cap',
    description: 'Six-panel structured cap. Tonal embroidery. Nothing more than it needs to be.',
    price: 45,
    category: 'headwear',
    details: ['Structured six-panel crown', 'Tonal embroidery', 'Adjustable strap'],
    featured: true,
    active: true,
    sizes: ['One Size'],
    stock: 0,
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
