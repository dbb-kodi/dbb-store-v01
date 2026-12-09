// src/app/admin/content/page.tsx
import { ContentEditor } from '@/components/admin/ContentEditor'
import { site } from '@/config/site'

const defaultFields = [
  { key: 'announcement', label: 'Announcement Bar', type: 'text', currentValue: site.announcement },
  { key: 'hero_headline', label: 'Hero Headline', type: 'text', currentValue: 'WE WERE NEVER MEANT TO SETTLE.' },
  { key: 'hero_subtext', label: 'Hero Subtext', type: 'text', currentValue: 'For those who know there’s more.' },
  { key: 'collection_name', label: 'Collection Name', type: 'text', currentValue: site.collection.name },
  { key: 'collection_tagline', label: 'Collection Tagline', type: 'text', currentValue: site.collection.tagline },
  { key: 'about_headline', label: 'About Headline', type: 'text', currentValue: 'A DECISION. NOT A DOLLAR.' },
  { key: 'teaser_title', label: 'Teaser Title', type: 'text', currentValue: 'THE LAST $20 — COMING SOON' },
  { key: 'instagram_url', label: 'Instagram URL', type: 'text', currentValue: site.social.instagram.url },
  { key: 'tiktok_url', label: 'TikTok URL', type: 'text', currentValue: site.social.tiktok.url },
]

export default function AdminContentPage() {
  return (
    <div>
      <p className="eyebrow mb-4">CMS</p>
      <h1 className="font-display text-6xl leading-none text-dbb-cream mb-4">Content</h1>
      <p className="font-body text-sm text-dbb-muted mb-12 max-w-xl">
        Live copy is set in <code className="font-mono text-dbb-ash">src/config/site.ts</code>. This editor is a preview until Supabase is connected.
      </p>
      <ContentEditor fields={defaultFields} />
    </div>
  )
}
