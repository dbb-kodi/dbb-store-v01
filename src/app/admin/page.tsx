// src/app/admin/page.tsx — Admin Dashboard
import { getAllProducts, totalStock } from '@/lib/data/catalog'
import Link from 'next/link'
import { storeLive, site, resolveSiteOpen } from '@/config/site'
import { readSettings } from '@/lib/settings'

export const dynamic = 'force-dynamic'
export const metadata = { robots: { index: false, follow: false } }

export default async function AdminDashboard() {
  const settings = await readSettings({ cache: 'no-store' })
  const siteOpen = resolveSiteOpen(settings?.siteOpen)
  const products = getAllProducts()
  const units = products.reduce((sum, p) => sum + totalStock(p), 0)

  const stats = [
    { label: 'Pieces', value: products.length },
    { label: 'Units in Stock', value: units },
    { label: 'Site', value: siteOpen ? 'Full site' : 'Signup page', href: '/admin/settings' },
    { label: 'Store', value: storeLive ? 'Live' : 'Off' },
  ]

  const checklist = [
    ['Supabase project + run supabase/migrations (0001 and 0002)', !!process.env.SUPABASE_SERVICE_ROLE_KEY && !!settings],
    ['Resend API key + verified sending domain', !!process.env.RESEND_API_KEY && !!process.env.RESEND_FROM_EMAIL],
    ['Stripe secret key + webhook secret', !!process.env.STRIPE_SECRET_KEY && !!process.env.STRIPE_WEBHOOK_SECRET],
    ['Google Analytics ID', !!process.env.NEXT_PUBLIC_GA_ID],
    ['Meta Pixel ID', !!process.env.NEXT_PUBLIC_META_PIXEL_ID],
    ['Stock quantities set for launch', units > 0],
    ['Full website switched on (Launch & Colours)', siteOpen],
    ['NEXT_PUBLIC_STORE_LIVE=true', storeLive],
  ] as const

  return (
    <div>
      <p className="eyebrow mb-4">{site.collection.name}</p>
      <h1 className="font-display text-6xl leading-none text-dbb-cream mb-12">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {stats.map((s) => {
          const body = (
            <>
              <p className="eyebrow mb-3">{s.label}</p>
              <p className="font-display text-5xl leading-none text-dbb-cream">{s.value}</p>
            </>
          )
          return 'href' in s && s.href ? (
            <Link key={s.label} href={s.href} className="border border-dbb-border p-6 hover:border-dbb-steel transition-colors">
              {body}
            </Link>
          ) : (
            <div key={s.label} className="border border-dbb-border p-6">
              {body}
            </div>
          )
        })}
      </div>

      <div className="border border-dbb-border p-6 max-w-3xl">
        <p className="eyebrow mb-6">Launch checklist</p>
        <ul className="divide-y divide-dbb-border">
          {checklist.map(([label, done]) => (
            <li key={label} className="flex items-center justify-between gap-6 py-3.5">
              <span className="font-body text-sm text-dbb-cream">{label}</span>
              <span className={`font-mono text-[10px] tracking-[0.24em] uppercase ${done ? 'text-dbb-cream' : 'text-dbb-muted'}`}>
                {done ? 'Done' : 'Pending'}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
