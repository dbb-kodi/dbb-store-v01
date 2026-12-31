// src/config/theme.ts
// The site palette. Every colour in the UI is one of these tokens, exposed to Tailwind
// as `dbb-<key>` (e.g. bg-dbb-accent, text-dbb-cream/60) through CSS variables.
// Defaults live here; /admin/settings saves overrides (hex codes) to Supabase and the
// root layout writes the merged palette into :root, so no rebuild is needed.
// Edge-safe: imported by middleware-adjacent code, so no server-only imports.

export const THEME_GROUPS = [
  {
    title: 'Page',
    note: 'Backgrounds and dividing lines.',
    tokens: [
      { key: 'black', label: 'Background', hint: 'The page itself.', default: '#0A0A0A' },
      { key: 'surface', label: 'Cards', hint: 'Film card, admin sidebar, panels.', default: '#141414' },
      { key: 'elevated', label: 'Raised', hint: 'Hover states and image placeholders.', default: '#1C1C1C' },
      { key: 'border', label: 'Lines', hint: 'Borders and dividers.', default: '#2A2A2A' },
    ],
  },
  {
    title: 'Text',
    note: 'From loudest to quietest.',
    tokens: [
      { key: 'cream', label: 'Headlines', hint: 'Headlines, logo and primary text.', default: '#F2F2F2' },
      { key: 'ash', label: 'Body', hint: 'Paragraphs and supporting copy.', default: '#B3B3B3' },
      { key: 'steel', label: 'Labels', hint: 'Small uppercase labels and prices.', default: '#8C8C8C' },
      { key: 'muted', label: 'Fine print', hint: 'Hints, placeholders, footnotes.', default: '#6B6B6B' },
    ],
  },
  {
    title: 'Accent',
    note: 'Buttons, the announcement bar and small markers.',
    tokens: [
      { key: 'accent', label: 'Accent', hint: 'Buttons, announcement bar, dots.', default: '#3D3D3D' },
      { key: 'accent-hover', label: 'Accent hover', hint: 'Buttons when hovered.', default: '#525252' },
      { key: 'on-accent', label: 'Text on accent', hint: 'Button and announcement text.', default: '#FFFFFF' },
    ],
  },
  {
    title: 'Highlight block',
    note: '“The Mentality” on the signup page, the home manifesto and the About values.',
    tokens: [
      { key: 'block', label: 'Block background', hint: 'Fill of the highlight blocks.', default: '#262626' },
      { key: 'on-block', label: 'Block text', hint: 'Text inside the highlight blocks.', default: '#F2F2F2' },
    ],
  },
] as const

export type ThemeToken = (typeof THEME_GROUPS)[number]['tokens'][number]
export type ThemeKey = ThemeToken['key']
export type ThemeColors = Record<ThemeKey, string>

export const THEME_TOKENS: readonly ThemeToken[] = THEME_GROUPS.flatMap((g): readonly ThemeToken[] => g.tokens)
export const THEME_KEYS = THEME_TOKENS.map((t) => t.key) as ThemeKey[]
/** Defaults in normalized form (lowercase #rrggbb), so they compare equal to saved values. */
export const DEFAULT_THEME = Object.fromEntries(THEME_TOKENS.map((t) => [t.key, normalizeHex(t.default)])) as ThemeColors

/** "#abc" / "abc" / "#AABBCC" → "#aabbcc"; anything else → null. */
export function normalizeHex(value: unknown): string | null {
  if (typeof value !== 'string') return null
  let hex = value.trim().replace(/^#/, '').toLowerCase()
  if (/^[0-9a-f]{3}$/.test(hex)) hex = hex.replace(/./g, (c) => c + c)
  return /^[0-9a-f]{6}$/.test(hex) ? `#${hex}` : null
}

/** Defaults with any valid saved overrides on top. Unknown keys and bad values are dropped. */
export function resolveTheme(overrides?: Partial<Record<string, unknown>> | null): ThemeColors {
  const out = { ...DEFAULT_THEME }
  if (overrides) {
    for (const key of THEME_KEYS) {
      const hex = normalizeHex(overrides[key])
      if (hex) out[key] = hex
    }
  }
  return out
}

/** "#0a0a0a" → "10 10 10", the channel format Tailwind's <alpha-value> needs. */
export function hexToChannels(hex: string): string {
  const n = parseInt(hex.slice(1), 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

/** CSS custom properties for a palette, one per token: --c-<key>. */
export function themeVars(colors: ThemeColors): string {
  return THEME_KEYS.map((key) => `--c-${key}:${hexToChannels(colors[key])};`).join('')
}
