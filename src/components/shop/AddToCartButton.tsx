'use client'
// src/components/shop/AddToCartButton.tsx

import { useState } from 'react'
import toast from 'react-hot-toast'
import { useCart } from '@/lib/store/cart'
import { trackEvent } from '@/lib/analytics'
import type { Product, Variant } from '@/types'

interface Props {
  product: Product
  selectedVariant: Variant | null
}

export function AddToCartButton({ product, selectedVariant }: Props) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    if (!selectedVariant) {
      toast.error('Select a size')
      return
    }
    if (selectedVariant.stock_qty === 0) {
      toast.error('This size is coming soon')
      return
    }

    addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      productName: product.name,
      slug: product.slug,
      size: selectedVariant.size,
      color: selectedVariant.color,
      price: product.price,
      quantity: 1,
      imageUrl: product.image_url,
    })
    trackEvent('add_to_cart', { item_id: selectedVariant.sku, value: product.price, currency: 'USD' })

    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <button onClick={handleAdd} className="btn-primary w-full">
      {added ? 'Added to Bag' : 'Add to Bag'}
    </button>
  )
}
