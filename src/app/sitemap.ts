// src/app/sitemap.ts
import type { MetadataRoute } from 'next'
import { getAllProducts } from '@/lib/data/catalog'
import { site } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const pages: Array<[string, number]> = [
    ['', 1],
    ['/collection', 0.9],
    ['/about', 0.7],
    ['/contact', 0.5],
    ['/shipping-returns', 0.3],
    ['/privacy', 0.2],
    ['/terms', 0.2],
  ]
  return [
    ...pages.map(([path, priority]) => ({ url: `${site.url}${path}`, lastModified: now, priority })),
    ...getAllProducts().map((p) => ({ url: `${site.url}/collection/${p.slug}`, lastModified: now, priority: 0.8 })),
  ]
}
