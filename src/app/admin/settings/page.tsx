// src/app/admin/settings/page.tsx — launch switch + colours
import { SiteSettingsForm } from '@/components/admin/SiteSettingsForm'
import { resolveSiteOpen } from '@/config/site'
import { resolveTheme } from '@/config/theme'
import { readSettings } from '@/lib/settings'

export const dynamic = 'force-dynamic'
export const metadata = { robots: { index: false, follow: false } }

export default async function AdminSettingsPage() {
  const configured = !!(
    (process.env.NEXT_PUBLIC_DBB_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    (process.env.NEXT_PUBLIC_DBB_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) &&
    process.env.SUPABASE_SERVICE_ROLE_KEY
  )
  const settings = await readSettings({ cache: 'no-store' })

  return (
    <div>
      <p className="eyebrow mb-4">Site</p>
      <h1 className="font-display text-6xl leading-none text-dbb-cream mb-4">Launch &amp; Colours</h1>
      <p className="font-body text-sm text-dbb-muted mb-10 max-w-xl">
        Changes go live for every visitor within about 15 seconds of saving. No redeploy needed.
      </p>

      {!configured && (
        <Notice>
          Supabase is not connected, so these settings can&rsquo;t be saved yet. Add{' '}
          <code className="font-mono text-dbb-cream">NEXT_PUBLIC_DBB_SUPABASE_URL</code>,{' '}
          <code className="font-mono text-dbb-cream">NEXT_PUBLIC_DBB_SUPABASE_ANON_KEY</code> and{' '}
          <code className="font-mono text-dbb-cream">SUPABASE_SERVICE_ROLE_KEY</code> in Vercel, then redeploy.
        </Notice>
      )}
      {configured && !settings && (
        <Notice>
          Supabase is connected but the settings table wasn&rsquo;t found. Run{' '}
          <code className="font-mono text-dbb-cream">supabase/migrations/0002_site_settings.sql</code> in the Supabase SQL editor.
        </Notice>
      )}

      <SiteSettingsForm
        initialOpen={resolveSiteOpen(settings?.siteOpen)}
        initialColors={resolveTheme(settings?.colors)}
        canSave={configured}
      />
    </div>
  )
}

function Notice({ children }: { children: React.ReactNode }) {
  return <p className="mb-10 max-w-3xl border border-dbb-border bg-dbb-surface p-5 font-body text-sm leading-relaxed text-dbb-ash">{children}</p>
}
