# DBB — THE DECISION

Next.js 14 storefront for DBB.

**Current state: closed.** Visitors see one signup page (`src/app/coming-soon/page.tsx`) that collects early-access emails.
Only Contact, Shipping & Returns, Privacy and Terms stay reachable; everything else redirects to the signup page.

- Team preview of the full site: set `SITE_PREVIEW_KEY`, then open `/?preview=<key>` (cookie lasts 30 days; `?preview=off` to leave).
- Open the site: **Admin → Launch & Colours → Full website** (needs Supabase). No redeploy.
  `NEXT_PUBLIC_SITE_OPEN` is only the default until that switch is first saved.
- Purchases stay off separately until `NEXT_PUBLIC_STORE_LIVE=true`.

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev
```

## Where things live

| What | File |
| --- | --- |
| Copy, announcement bar, contact email, Instagram / TikTok links | `src/config/site.ts` |
| Pants photo (first drop), hero film, "The Last $20" film, About image | `src/config/media.ts` |
| Products, prices, sizes, stock | `src/lib/data/catalog.ts` (→ Supabase `products` / `variants` once connected) |
| Shipping rates + free-shipping threshold | `src/lib/commerce/shipping.ts` |
| Early-access confirmation email | `src/lib/email/templates.ts` |
| Colours | **Admin → Launch & Colours** (hex codes, live); defaults in `src/config/theme.ts` |
| Type, components | `tailwind.config.js`, `src/styles/globals.css` |

## Adding photography and film

Put files in `public/media/` and set them in `src/config/media.ts`, e.g.

```ts
drop:   { src: '/media/pants.jpg', type: 'image', alt: 'DBB Decision Pants' },
teaser: { src: '/media/last-20.mp4', type: 'video', poster: '/media/last-20.jpg', alt: '' },
```

The first drop is the pants only. The `drop` photo appears on the signup page and is also used as the pants product
image; the `teaser` film appears on the signup page and the home page. Unset slots stay hidden on the signup page.
Keep web videos short and compressed (MP4/H.264, ideally under ~10 MB) with a poster image.
Every slot keeps its aspect ratio, so the layout doesn't move when real media replaces the typography.

## Turning things on

1. **Early-access signup** — needs Resend: a Full access `RESEND_API_KEY` (signups are saved as Resend contacts),
   `RESEND_FROM_EMAIL` on a verified `dbbclothing.com` domain, and optionally `RESEND_SEGMENT_ID` to tag them.
   Supabase (`supabase/migrations/0001_commerce.sql`, `subscribers` table) is an optional second copy.
   Until then the form politely returns "opens shortly".
2. **Analytics** — `NEXT_PUBLIC_GA_ID` (GA4) and `NEXT_PUBLIC_META_PIXEL_ID`. Signups fire GA4 `sign_up` and Meta `Lead`.
3. **Admin** (`/admin`) — set `ADMIN_PASSWORD` (login user: `admin`). Without it, admin is only available in `npm run dev`.
   The dashboard shows a launch checklist. **Launch & Colours** switches between the signup page and the full
   website and sets the palette; it needs Supabase (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `SUPABASE_SERVICE_ROLE_KEY`) with `supabase/migrations/0001_commerce.sql` and `0002_site_settings.sql` run.
4. **Going live** — set stock, add Stripe keys + webhook (`/api/stripe/webhook`, event `checkout.session.completed`),
   then `NEXT_PUBLIC_STORE_LIVE=true` and redeploy. Prices, bag, size selection and checkout appear automatically;
   prices and stock are re-checked on the server, and paid orders decrement inventory.
