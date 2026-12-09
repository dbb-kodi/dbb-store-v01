// src/app/(site)/layout.tsx — public storefront shell
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { storeLive } from '@/config/site'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-dbb-cream focus:text-dbb-black focus:px-4 focus:py-2 font-mono text-xs">
        Skip to content
      </a>
      <Navbar />
      {storeLive && <CartDrawer />}
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
