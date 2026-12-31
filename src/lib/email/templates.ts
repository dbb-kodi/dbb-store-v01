// src/lib/email/templates.ts
// Branded transactional emails. Table-based, inline styles, system fonts —
// renders consistently in Gmail, Apple Mail and Outlook.

import { site } from '@/config/site'
import { DEFAULT_THEME } from '@/config/theme'

// Emails use the default palette (src/config/theme.ts); admin colour overrides apply to the site only.
const C = {
  black: DEFAULT_THEME.black,
  ivory: DEFAULT_THEME.cream,
  accent: DEFAULT_THEME.accent,
  onAccent: DEFAULT_THEME['on-accent'],
  steel: DEFAULT_THEME.steel,
  line: DEFAULT_THEME.border,
}

const DISPLAY = `'Arial Narrow', 'Helvetica Neue', Arial, sans-serif`
const MONO = `'SFMono-Regular', Menlo, Consolas, 'Courier New', monospace`
const BODY = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

function shell(preheader: string, inner: string) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${esc(site.name)}</title>
</head>
<body style="margin:0;padding:0;background:${C.black};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.black};">
<tr><td align="center" style="padding:48px 20px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
<tr><td style="padding:0 0 40px 0;font-family:${DISPLAY};font-size:28px;font-weight:800;letter-spacing:6px;color:${C.ivory};">DBB</td></tr>
${inner}
<tr><td style="padding:56px 0 0 0;border-top:1px solid ${C.line};"></td></tr>
<tr><td style="font-family:${MONO};font-size:10px;letter-spacing:3px;text-transform:uppercase;color:${C.steel};line-height:20px;">
<a href="${site.social.instagram.url}" style="color:${C.steel};text-decoration:none;">Instagram</a>&nbsp;&nbsp;/&nbsp;&nbsp;<a href="${site.social.tiktok.url}" style="color:${C.steel};text-decoration:none;">TikTok</a>&nbsp;&nbsp;/&nbsp;&nbsp;<a href="${site.url}" style="color:${C.steel};text-decoration:none;">${esc(site.domainLabel)}</a>
</td></tr>
<tr><td style="padding-top:16px;font-family:${BODY};font-size:11px;line-height:18px;color:${C.steel};">
You received this because you asked for early access at ${esc(site.domainLabel)}. Not you, or changed your mind? Reply with &ldquo;unsubscribe&rdquo; and you&rsquo;re off the list.
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`
}

export function earlyAccessEmail() {
  const { collection } = site
  const subject = `${collection.name} — You’re on the list.`

  const html = shell(
    `${collection.tagline} You’ll hear from us first.`,
    `
<tr><td style="font-family:${MONO};font-size:11px;letter-spacing:4px;text-transform:uppercase;color:${C.steel};padding-bottom:20px;">Early Access — Confirmed</td></tr>
<tr><td style="font-family:${DISPLAY};font-size:56px;line-height:52px;font-weight:800;color:${C.ivory};text-transform:uppercase;padding-bottom:28px;">${esc(collection.name)}</td></tr>
<tr><td style="padding-bottom:32px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="width:56px;height:2px;background:${C.accent};font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
<tr><td style="font-family:${BODY};font-size:16px;line-height:26px;color:${C.ivory};padding-bottom:20px;">${esc(collection.tagline)}</td></tr>
<tr><td style="font-family:${BODY};font-size:15px;line-height:25px;color:${C.steel};padding-bottom:40px;">
You made a decision. So did we. You&rsquo;re now on the early access list &mdash; when ${esc(collection.name)} opens, you&rsquo;ll know before anyone else. No noise until then.
</td></tr>
<tr><td style="padding-bottom:16px;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="background:${C.accent};"><a href="${site.url}" style="display:inline-block;padding:16px 32px;font-family:${MONO};font-size:11px;letter-spacing:4px;text-transform:uppercase;color:${C.onAccent};text-decoration:none;">Visit DBB</a></td>
</tr></table>
</td></tr>
<tr><td style="font-family:${MONO};font-size:10px;letter-spacing:4px;text-transform:uppercase;color:${C.steel};padding-top:40px;">The Last $20 &mdash; Coming Soon</td></tr>
`
  )

  const text = [
    `${collection.name}`,
    '',
    collection.tagline,
    '',
    `You made a decision. So did we. You're now on the early access list — when ${collection.name} opens, you'll know before anyone else.`,
    '',
    site.url,
    '',
    `Instagram: ${site.social.instagram.url}`,
    `TikTok: ${site.social.tiktok.url}`,
    '',
    'Reply "unsubscribe" to be removed.',
  ].join('\n')

  return { subject, html, text }
}

export function contactNotificationEmail(input: { name: string; email: string; subject: string; message: string }) {
  const subject = `[Contact] ${input.subject || 'General'} — ${input.name}`
  const html = shell(
    'New message from the website',
    `
<tr><td style="font-family:${MONO};font-size:11px;letter-spacing:4px;text-transform:uppercase;color:${C.steel};padding-bottom:20px;">Website Contact</td></tr>
<tr><td style="font-family:${BODY};font-size:14px;line-height:24px;color:${C.ivory};padding-bottom:24px;">
<strong>${esc(input.name)}</strong> &lt;${esc(input.email)}&gt;<br>
Subject: ${esc(input.subject || 'General')}
</td></tr>
<tr><td style="font-family:${BODY};font-size:15px;line-height:25px;color:${C.ivory};white-space:pre-wrap;">${esc(input.message)}</td></tr>
`
  )
  const text = `${input.name} <${input.email}>\nSubject: ${input.subject}\n\n${input.message}`
  return { subject, html, text }
}
