// src/app/(site)/terms/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/layout/LegalPage'
import { site } from '@/config/site'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for using dbbclothing.com and purchasing from DBB.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Terms & Conditions" updated="December 2026">
      <p>
        These terms govern your use of {site.domainLabel} and any purchase from {site.legalName} (&ldquo;DBB&rdquo;).
        By using the site you agree to them.
      </p>

      <h2>Products and availability</h2>
      <p>
        Products marked &ldquo;Coming Soon&rdquo; are not yet available for purchase. Releases are limited and
        quantities are not guaranteed. We make every effort to display colours and details accurately, but
        screens vary and we cannot guarantee an exact match.
      </p>

      <h2>Pricing and payment</h2>
      <p>
        Prices are shown in US dollars and may change without notice before an order is placed. Payment is taken
        at checkout through Stripe. We reserve the right to refuse or cancel any order — including orders affected
        by pricing errors, suspected fraud, or purchases intended for resale — and will refund any payment in full
        if we do.
      </p>

      <h2>Shipping, returns and exchanges</h2>
      <p>
        Delivery and return terms are set out in our <Link href="/shipping-returns">Shipping &amp; Returns</Link> policy,
        which forms part of these terms. Risk of loss passes to you on delivery to the carrier.
      </p>

      <h2>Early access</h2>
      <p>
        Joining the early access list gives you advance notice of releases. It does not reserve product or guarantee
        the ability to purchase.
      </p>

      <h2>Intellectual property</h2>
      <p>
        All content on this site — including the DBB name and marks, designs, text, graphics, photography and film —
        belongs to DBB or its licensors and may not be copied, reproduced or used without written permission.
      </p>

      <h2>Use of the site</h2>
      <p>
        Don&rsquo;t misuse the site: no unlawful use, no attempts to interfere with its security or operation, and no
        automated purchasing or scraping.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, DBB is not liable for indirect, incidental or consequential damages
        arising from your use of the site or products. Our total liability for any claim is limited to the amount you
        paid for the product concerned. Nothing in these terms limits rights you have under consumer protection law.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. The version on this page at the time of your order applies to it.</p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
      </p>
    </LegalPage>
  )
}
