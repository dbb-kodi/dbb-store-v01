'use client'
// src/components/layout/Navbar.tsx
// Announcement bar + a three-link navigation. Cart appears only when the store is live.

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/lib/store/cart'
import { site, storeLive } from '@/config/site'

const links = [
  { href: '/collection', label: 'The Decision' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

/** `siteOpen` is the effective launch switch, resolved on the server by the site layout. */
export function Navbar({ siteOpen }: { siteOpen: boolean }) {
  const pathname = usePathname()
  const { count, openCart } = useCart()
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  // While the site is closed only Contact is linked — unless this browser has a team preview cookie.
  const [preview, setPreview] = useState(false)

  useEffect(() => {
    setMounted(true)
    setPreview(document.cookie.split('; ').includes('dbb_preview_ui=1'))
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const itemCount = mounted ? count() : 0
  const navLinks = siteOpen || preview ? links : links.filter((l) => l.href === '/contact')

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-dbb-accent text-dbb-on-accent">
        <p className="frame h-9 flex items-center justify-center font-mono text-[10px] sm:text-[11px] tracking-[0.32em] uppercase">
          {site.announcement}
        </p>
      </div>

      <div
        className={`bg-dbb-black transition-colors duration-500 border-b ${
          scrolled || open ? 'border-dbb-border' : 'border-transparent'
        }`}
      >
        <nav className="frame h-16 flex items-center justify-between" aria-label="Main">
          <Link href="/" className="font-display text-[28px] leading-none tracking-[0.18em] text-dbb-cream" aria-label="DBB — home">
            DBB
          </Link>

          <div className="hidden md:flex items-center gap-12">
            {navLinks.map((l) => {
              const active = pathname === l.href || pathname.startsWith(`${l.href}/`)
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-link ${active ? 'text-dbb-cream' : ''}`}
                >
                  {l.label}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-6">
            <Link href="/#early-access" className="hidden md:inline-flex nav-link text-dbb-cream">
              Early Access
            </Link>
            {storeLive && (
              <button onClick={openCart} className="relative text-dbb-cream hover:text-dbb-ash transition-colors" aria-label={`Open bag (${itemCount})`}>
                <ShoppingBag size={19} strokeWidth={1.5} />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 bg-dbb-accent text-dbb-on-accent font-mono text-[9px] min-w-4 h-4 px-1 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            )}
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden font-mono text-[11px] tracking-[0.24em] uppercase text-dbb-cream py-2"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </nav>
      </div>

      {open && (
        <div id="mobile-menu" className="md:hidden fixed inset-x-0 bottom-0 top-[100px] bg-dbb-black z-40 flex flex-col">
          <div className="frame flex-1 flex flex-col justify-center gap-2">
            {[...navLinks, { href: '/#early-access', label: 'Early Access' }].map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-[clamp(3rem,15vw,5rem)] leading-[0.95] text-dbb-cream animate-fade-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="frame py-8 flex gap-6 border-t border-dbb-border">
            <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className="nav-link">Instagram</a>
            <a href={site.social.tiktok.url} target="_blank" rel="noopener noreferrer" className="nav-link">TikTok</a>
          </div>
        </div>
      )}
    </header>
  )
}
