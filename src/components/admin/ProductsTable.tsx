'use client'
// src/components/admin/ProductsTable.tsx
// Inventory view. Edits are local until Supabase is connected — then the
// `variants.stock_qty` column is the source of truth (see supabase/migrations).

import { Fragment, useState } from 'react'
import type { Product } from '@/types'

export function ProductsTable({ products: initial }: { products: Product[] }) {
  const [products, setProducts] = useState(initial)
  const [open, setOpen] = useState<string | null>(null)

  const setStock = (productId: string, variantId: string, qty: number) =>
    setProducts((prev) =>
      prev.map((p) =>
        p.id !== productId
          ? p
          : { ...p, variants: p.variants.map((v) => (v.id === variantId ? { ...v, stock_qty: Math.max(0, qty) } : v)) }
      )
    )

  return (
    <div className="border border-dbb-border overflow-x-auto">
      <table className="w-full font-body text-sm">
        <thead>
          <tr className="border-b border-dbb-border">
            {['No.', 'Name', 'Price', 'Stock', 'Status', ''].map((h) => (
              <th key={h} className="text-left px-5 py-4 eyebrow font-normal">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-dbb-border">
          {products.map((p) => {
            const stock = p.variants.reduce((s, v) => s + v.stock_qty, 0)
            return (
              <Fragment key={p.id}>
                <tr className="hover:bg-dbb-surface transition-colors">
                  <td className="px-5 py-4 font-mono text-xs text-dbb-steel">{p.number}</td>
                  <td className="px-5 py-4 text-dbb-cream">{p.name}</td>
                  <td className="px-5 py-4 font-mono text-xs text-dbb-cream">${p.price.toFixed(2)}</td>
                  <td className="px-5 py-4 font-mono text-xs text-dbb-cream">{stock}</td>
                  <td className="px-5 py-4 font-mono text-[10px] tracking-[0.2em] uppercase text-dbb-ash">
                    {stock > 0 ? 'In stock' : 'Coming soon'}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button onClick={() => setOpen(open === p.id ? null : p.id)} className="nav-link">
                      {open === p.id ? 'Close' : 'Sizes'}
                    </button>
                  </td>
                </tr>
                {open === p.id && (
                  <tr className="bg-dbb-surface">
                    <td colSpan={6} className="px-5 py-5">
                      <div className="flex flex-wrap gap-4">
                        {p.variants.map((v) => (
                          <label key={v.id} className="flex flex-col gap-1.5">
                            <span className="field-label !mb-0">{v.size}</span>
                            <input
                              type="number"
                              min={0}
                              value={v.stock_qty}
                              onChange={(e) => setStock(p.id, v.id, Number(e.target.value))}
                              className="field w-24 !py-2"
                            />
                          </label>
                        ))}
                      </div>
                      <p className="font-mono text-[10px] tracking-[0.15em] text-dbb-muted mt-4">
                        Local preview — persist by editing variants.stock_qty in Supabase.
                      </p>
                    </td>
                  </tr>
                )}
              </Fragment>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
