// src/app/layout.tsx
import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, Space_Grotesk, Space_Mono } from 'next/font/google'
import { Suspense } from 'react'
import { Toaster } from 'react-hot-toast'
import { Analytics } from '@/components/marketing/Analytics'
import { site } from '@/config/site'
import { resolveTheme, themeVars } from '@/config/theme'
import { getSettings } from '@/lib/settings'
import '@/styles/globals.css'

const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
  variable: '--font-display',
})

const body = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
})

const mono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `DBB — ${site.collection.name}`,
    template: '%s — DBB',
  },
  description: site.description,
  applicationName: 'DBB',
  keywords: ['DBB', 'DBB Clothing', 'The Decision', 'streetwear', 'premium streetwear', 'heavyweight pants', 'The Last $20'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'DBB',
    url: site.url,
    title: `DBB — ${site.collection.name}`,
    description: site.description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: `DBB — ${site.collection.name}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
}

export async function generateViewport(): Promise<Viewport> {
  const colors = resolveTheme((await getSettings())?.colors)
  return {
    themeColor: colors.black,
    colorScheme: 'dark',
    width: 'device-width',
    initialScale: 1,
  }
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.legalName,
  alternateName: 'DBB',
  url: site.url,
  logo: `${site.url}/icon.svg`,
  email: site.contact.email,
  sameAs: [site.social.instagram.url, site.social.tiktok.url],
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // The palette: code defaults + colours saved in /admin/settings (hex-validated, so safe to inline).
  const colors = resolveTheme((await getSettings())?.colors)

  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <style id="dbb-theme" dangerouslySetInnerHTML={{ __html: `:root{${themeVars(colors)}}` }} />
        {/* Enables scroll reveals only when JS runs — content is never hidden without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className="bg-dbb-black text-dbb-cream min-h-screen">
        {children}
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: 'rgb(var(--c-black))',
              color: 'rgb(var(--c-cream))',
              border: '1px solid rgb(var(--c-border))',
              borderRadius: 0,
              fontSize: '13px',
            },
          }}
        />
      </body>
    </html>
  )
}
