'use server'
// src/app/admin/settings/actions.ts
// Saves the launch switch and colour overrides to Supabase, then refreshes every page.

import { headers } from 'next/headers'
import { revalidatePath, revalidateTag } from 'next/cache'
import { DEFAULT_THEME, THEME_TOKENS, normalizeHex } from '@/config/theme'
import { adminAccess } from '@/lib/admin-auth'
import { SETTINGS_TAG } from '@/lib/settings'
import { createAdminClient } from '@/lib/supabase/server'

export type SaveResult = { ok: true } | { ok: false; message: string }

export async function saveSiteSettings(input: { siteOpen: boolean; colors: Record<string, string> }): Promise<SaveResult> {
  // Server actions are plain POST endpoints: check auth here, not only in middleware.
  if (adminAccess(headers().get('authorization')) !== 'ok') return { ok: false, message: 'Not authorised.' }

  const supabase = createAdminClient()
  if (!supabase) return { ok: false, message: 'Supabase is not connected yet. See the note at the top of this page.' }

  // Store only colours that differ from the defaults, so later default changes still apply.
  const colors: Record<string, string> = {}
  for (const token of THEME_TOKENS) {
    const raw = input.colors?.[token.key]
    if (raw === undefined || raw === '') continue
    const hex = normalizeHex(raw)
    if (!hex) return { ok: false, message: `“${raw}” is not a valid hex code (${token.label}).` }
    if (hex !== DEFAULT_THEME[token.key]) colors[token.key] = hex
  }

  const { error } = await supabase
    .from('site_settings')
    .upsert({ id: 1, site_open: input.siteOpen === true, colors, updated_at: new Date().toISOString() })

  if (error) {
    console.error('saveSiteSettings:', error)
    const missingTable = error.code === '42P01' || error.code === 'PGRST205'
    return {
      ok: false,
      message: missingTable
        ? 'The settings table is missing. Run supabase/migrations/0002_site_settings.sql in Supabase.'
        : 'Could not save. Please try again.',
    }
  }

  revalidateTag(SETTINGS_TAG)
  revalidatePath('/', 'layout')
  return { ok: true }
}
