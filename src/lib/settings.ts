// src/lib/settings.ts
// Runtime site settings (launch switch + colour overrides), stored in the single-row
// Supabase table `site_settings` (supabase/migrations/0002_site_settings.sql).
// Read over Supabase's REST API with the anon key so it also works in middleware.
// Every reader falls back to code defaults when Supabase is not configured or unreachable.

export const SETTINGS_TAG = 'site-settings'

export interface SiteSettings {
  /** null = not set in admin yet; follow NEXT_PUBLIC_SITE_OPEN. */
  siteOpen: boolean | null
  colors: Record<string, string>
}

type FetchInit = RequestInit & { next?: { tags?: string[]; revalidate?: number | false } }

export async function readSettings(init: FetchInit = {}): Promise<SiteSettings | null> {
  const url = (process.env.NEXT_PUBLIC_DBB_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL)
  const key = (process.env.NEXT_PUBLIC_DBB_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  if (!url || !key) return null

  try {
    const res = await fetch(`${url}/rest/v1/site_settings?id=eq.1&select=site_open,colors`, {
      ...init,
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    })
    if (!res.ok) return null
    const [row] = (await res.json()) as Array<{ site_open: boolean | null; colors: Record<string, string> | null }>
    if (!row) return null
    return { siteOpen: row.site_open, colors: row.colors ?? {} }
  } catch {
    return null
  }
}

/** For server components: cached, refreshed when admin saves (revalidateTag) or every 5 minutes. */
export function getSettings() {
  return readSettings({ next: { tags: [SETTINGS_TAG], revalidate: 300 } })
}
