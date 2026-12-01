// src/app/layout.tsx
import type { Metadata, Viewport } from 'next'
import { Archivo, IBM_Plex_Mono } from 'next/font/google'
import { Suspense } from 'react'
import { Toaster } from 'react-hot-toast'
import { Analytics } from '@/components/marketing/Analytics'
import { site } from '@/config/site'
import '@/styles/globals.css'

// One variable family for display (condensed via the wdth axis) and body.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-display',
})

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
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
  keywords: ['DBB', 'DBB Clothing', 'The Decision', 'streetwear', 'premium streetwear', 'heavyweight hoodie', 'The Last $20'],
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

export const viewport: Viewport = {
  themeColor: '#0C0C0C',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`}>
      <head>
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
              background: '#0C0C0C',
              color: '#F2EFE8',
              border: '1px solid #262626',
              borderRadius: 0,
              fontSize: '13px',
            },
          }}
        />
      </body>
    </html>
  )
}
