// src/components/layout/Footer.tsx
import Link from 'next/link'
import { site } from '@/config/site'

const info = [
  { href: '/contact', label: 'Contact' },
  { href: '/shipping-returns', label: 'Shipping & Returns' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
]

const social = [
  { href: site.social.instagram.url, label: 'Instagram' },
  { href: site.social.tiktok.url, label: 'TikTok' },
]

export function Footer() {
  return (
    <footer className="bg-dbb-black border-t border-dbb-border">
      <div className="frame pt-20 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-14">
          <div>
            <Link href="/" className="font-display text-[clamp(4rem,12vw,9rem)] leading-[0.8] tracking-[0.06em] text-dbb-cream block">
              DBB
            </Link>
            <p className="eyebrow mt-6">{site.collection.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-16 gap-y-3">
            <ul className="flex flex-col gap-3">
              {info.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="nav-link">{l.label}</Link>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-3">
              {social.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="nav-link">{l.label}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.contact.email}`} className="nav-link normal-case tracking-[0.08em]">
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-dbb-border flex flex-col sm:flex-row justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-dbb-muted">
            © {new Date().getFullYear()} {site.legalName}
          </p>
          <a href={site.url} className="font-mono text-[10px] tracking-[0.24em] uppercase text-dbb-muted hover:text-dbb-cream transition-colors">
            {site.domainLabel}
          </a>
        </div>
      </div>
    </footer>
  )
}
