// src/app/admin/products/page.tsx
import { ProductsTable } from '@/components/admin/ProductsTable'
import { getAllProducts } from '@/lib/data/catalog'

export default function AdminProductsPage() {
  const products = getAllProducts()
  return (
    <div>
      <p className="eyebrow mb-4">Catalog</p>
      <h1 className="font-display text-6xl leading-none text-dbb-cream mb-12">Inventory</h1>
      <ProductsTable products={products} />
    </div>
  )
}
