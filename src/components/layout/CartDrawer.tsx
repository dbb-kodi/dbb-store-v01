'use client'
// src/components/layout/CartDrawer.tsx
// Only mounted when the store is live (see app/layout.tsx).

import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/lib/store/cart'

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCart()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  const list = mounted ? items : []

  return (
    <>
      <div
        className={`fixed inset-0 bg-dbb-black/80 z-50 transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your bag"
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-dbb-black border-l border-dbb-border z-50 flex flex-col transition-transform duration-500 ease-cinematic ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-dbb-border">
          <h2 className="eyebrow text-dbb-cream">Bag ({list.length})</h2>
          <button onClick={closeCart} className="text-dbb-ash hover:text-dbb-cream transition-colors" aria-label="Close bag">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {list.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <p className="font-display text-5xl text-dbb-border">Empty</p>
            </div>
          ) : (
            <ul>
              {list.map((item) => (
                <li key={item.variantId} className="flex justify-between gap-4 py-6 border-b border-dbb-border">
                  <div className="min-w-0">
                    <p className="font-display text-2xl leading-none text-dbb-cream">{item.productName}</p>
                    <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-dbb-steel mt-2">{item.size}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <button onClick={() => updateQuantity(item.variantId, item.quantity - 1)} className="w-7 h-7 border border-dbb-border hover:border-dbb-cream text-sm" aria-label="Decrease quantity">−</button>
                      <span className="font-mono text-xs w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.variantId, item.quantity + 1)} className="w-7 h-7 border border-dbb-border hover:border-dbb-cream text-sm" aria-label="Increase quantity">+</button>
                      <button onClick={() => removeItem(item.variantId)} className="font-mono text-[10px] tracking-[0.2em] uppercase text-dbb-muted hover:text-dbb-cream ml-2">Remove</button>
                    </div>
                  </div>
                  <p className="font-mono text-sm text-dbb-cream">${(item.price * item.quantity).toFixed(2)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {list.length > 0 && (
          <div className="px-6 py-6 border-t border-dbb-border">
            <div className="flex justify-between mb-2">
              <span className="eyebrow">Subtotal</span>
              <span className="font-mono text-sm text-dbb-cream">${subtotal().toFixed(2)}</span>
            </div>
            <p className="font-body text-xs text-dbb-muted mb-6">Shipping and taxes calculated at checkout.</p>
            <button
              onClick={() => {
                closeCart()
                router.push('/checkout')
              }}
              className="btn-primary w-full"
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
