// src/types/index.ts
// Shared domain types — independent of any backend

export type Category = 'bottoms' | 'outerwear' | 'tops' | 'headwear'

export interface Variant {
  id: string
  size: string
  color: string | null
  /** Units available. Source of truth moves to Supabase `variants.stock_qty` once connected. */
  stock_qty: number
  sku: string
}

export interface Product {
  id: string
  /** Display index within the collection, e.g. "01". */
  number: string
  name: string
  slug: string
  collection: string
  description: string
  /** Price in USD. Hidden on the storefront until the store goes live. */
  price: number
  category: Category
  /** null until official photography is ready — a typographic frame is shown instead. */
  image_url: string | null
  details: string[]
  featured: boolean
  active: boolean
  variants: Variant[]
}

export interface CartItem {
  variantId: string
  productId: string
  productName: string
  slug: string
  size: string
  color: string | null
  price: number
  quantity: number
  imageUrl: string | null
}

export interface SiteContent {
  key: string
  value: string | null
  label: string
  type: string
}
