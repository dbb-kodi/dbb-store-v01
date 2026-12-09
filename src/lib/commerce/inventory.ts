// src/lib/commerce/inventory.ts
// Inventory reads/writes. Uses Supabase (`variants` table) when configured,
// otherwise falls back to the static catalog so the site still builds and runs.

import { createAdminClient } from '@/lib/supabase/server'
import { getVariant } from '@/lib/data/catalog'

export interface StockLine {
  variantId: string
  quantity: number
}

/** Current stock for a variant. */
export async function getStock(variantId: string): Promise<number> {
  const supabase = createAdminClient()
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('variants')
        .select('stock_qty')
        .eq('id', variantId)
        .single()
      if (!error && data) return data.stock_qty as number
    } catch {
      // fall through to catalog
    }
  }
  return getVariant(variantId)?.variant.stock_qty ?? 0
}

/** Returns the lines that cannot be fulfilled from current stock. */
export async function findShortages(lines: StockLine[]): Promise<StockLine[]> {
  const shortages: StockLine[] = []
  for (const line of lines) {
    const available = await getStock(line.variantId)
    if (available < line.quantity) shortages.push({ variantId: line.variantId, quantity: available })
  }
  return shortages
}

/**
 * Decrement stock after a paid order. Runs the `decrement_stock` SQL function
 * (supabase/migrations/0001_commerce.sql), which never lets stock go below zero.
 */
export async function decrementStock(lines: StockLine[]): Promise<void> {
  const supabase = createAdminClient()
  if (!supabase) return
  for (const line of lines) {
    const { error } = await supabase.rpc('decrement_stock', {
      p_variant_id: line.variantId,
      p_quantity: line.quantity,
    })
    if (error) console.error('decrement_stock failed', line, error)
  }
}
