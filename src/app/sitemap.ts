// src/app/sitemap.ts
import type { MetadataRoute } from 'next'
import { getAllProducts } from '@/lib/data/catalog'
import { site, resolveSiteOpen, PAGES_OPEN_WHILE_CLOSED } from '@/config/site'
import { getSettings } from '@/lib/settings'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteOpen = resolveSiteOpen((await getSettings())?.siteOpen)
  const now = new Date()
  const pages: Array<[string, number]> = [
    ['/', 1],
    ['/collection', 0.9],
    ['/about', 0.7],
    ['/contact', 0.5],
    ['/shipping-returns', 0.3],
    ['/privacy', 0.2],
    ['/terms', 0.2],
  ]
  // While closed, only list pages that actually resolve.
  const visible = siteOpen ? pages : pages.filter(([path]) => PAGES_OPEN_WHILE_CLOSED.includes(path))
  return [
    ...visible.map(([path, priority]) => ({ url: `${site.url}${path === '/' ? '' : path}`, lastModified: now, priority })),
    ...(siteOpen
      ? getAllProducts().map((p) => ({ url: `${site.url}/collection/${p.slug}`, lastModified: now, priority: 0.8 }))
      : []),
  ]
}
