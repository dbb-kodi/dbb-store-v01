// src/app/(site)/privacy/page.tsx
import type { Metadata } from 'next'
import { LegalPage } from '@/components/layout/LegalPage'
import { site } from '@/config/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How DBB collects, uses and protects your information.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" updated="December 2026">
      <p>
        This policy explains how {site.legalName} (&ldquo;DBB&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects,
        uses and protects personal information when you visit {site.domainLabel}, join our early access list or
        make a purchase.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Early access list:</strong> your email address and the page you signed up from.</li>
        <li><strong>Orders:</strong> name, email, shipping address and order details. Payments are processed by Stripe; we never see or store your full card number.</li>
        <li><strong>Contact form:</strong> your name, email and message.</li>
        <li><strong>Usage data:</strong> pages viewed, device and browser type, and approximate location, collected through cookies and similar technologies.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To send early access announcements and launch updates you asked for.</li>
        <li>To process, ship and support your orders.</li>
        <li>To reply to your messages.</li>
        <li>To understand how the site is used and to measure our advertising.</li>
      </ul>

      <h2>Cookies, analytics and advertising</h2>
      <p>
        We use Google Analytics to understand site traffic and the Meta Pixel to measure the performance of our
        ads on Instagram and Facebook. These services may set cookies and receive information about your visit.
        You can opt out of Google Analytics with the{' '}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a>{' '}
        and manage ad preferences in your{' '}
        <a href="https://accountscenter.facebook.com/ads" target="_blank" rel="noopener noreferrer">Meta account settings</a>.
        Most browsers also let you block or delete cookies.
      </p>

      <h2>Who we share it with</h2>
      <p>
        We do not sell your personal information. We share it only with service providers who help us run DBB:
        hosting (Vercel), database (Supabase), email delivery (Resend), payments (Stripe), shipping carriers, and
        the analytics providers named above. Each is bound to use your information only to provide its service.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>Every email includes a way to unsubscribe. You can also email {site.contact.email}.</li>
        <li>You can request a copy of, correction to, or deletion of your personal information by emailing {site.contact.email}.</li>
        <li>Depending on where you live (for example the EU, UK or California), you may have additional rights under local law. We will honour them.</li>
      </ul>

      <h2>Retention and security</h2>
      <p>
        We keep information only as long as needed for the purposes above or as required by law, and we protect it
        with industry-standard safeguards. No method of transmission or storage is completely secure.
      </p>

      <h2>Children</h2>
      <p>The site is not directed to children under 13, and we do not knowingly collect their information.</p>

      <h2>Changes</h2>
      <p>We may update this policy. The date at the top shows when it last changed.</p>

      <h2>Contact</h2>
      <p>
        Questions about privacy: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.
      </p>
    </LegalPage>
  )
}
