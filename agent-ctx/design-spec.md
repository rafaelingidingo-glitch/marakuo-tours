# Marakuo Tours & Safaris — Design Spec (READ FIRST)

Premium, minimal Tanzania safari one-page website. Next.js 16 App Router + TypeScript + Tailwind CSS 4 + shadcn/ui. FRONTEND ONLY (no backend, no API).

## Brand tokens (already defined in globals.css — use these, never invent colors)
- `bg-brand-green` #08752E (primary green) | hover: `bg-brand-green-dark` #065C23
- `bg-brand-orange` #E34218 (accent) | hover: `bg-brand-orange-dark` #C23712
- `text-charcoal` #171717 (headings/dark sections: `bg-charcoal`)
- `bg-cream` #FAF9F6 (page background = default `bg-background`)
- white cards: `bg-white`
- NO blue/indigo. No extra colors. Neutrals: `text-muted-foreground`, `border-border`.
- Fonts: headings `font-display` (Playfair Display serif), body/UI default sans (Jost). Apply `font-display` to h1/h2/h3 only.

## Layout conventions (MANDATORY)
- Section wrapper: `<section id="..." className="py-16 md:py-24 lg:py-28 scroll-mt-20">` (adjust when section is dark/full-bleed)
- Container: `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`
- Card radius: `rounded-2xl` (cards) / `rounded-3xl` (large feature cards); images inside overflow-hidden wrappers
- Subtle shadows only: `shadow-sm`, custom `shadow-brand`, hover `shadow-brand-lg`
- Hover image zoom: wrap `next/image` in `overflow-hidden` group, image `transition-transform duration-700 group-hover:scale-105`
- Section heading: use shared component below. Sections on dark bg pass `tone="dark"`.

## Shared components already available
1. `import { SectionHeading } from "@/components/safari/section-heading";`
   Props: `eyebrow: string`, `title: string`, `description?: string`, `align?: "left"|"center"` (default center), `tone?: "light"|"dark"` (default light). Already includes data-aos="fade-up".
2. `import { WhatsAppIcon } from "@/components/safari/whatsapp-icon";` — `<WhatsAppIcon className="h-4 w-4" />`
3. shadcn `Button` from `@/components/ui/button` (variants: default/outline/ghost; asChild supported)
4. Lucide icons from `lucide-react`
5. `import Image from "next/image"` — local images, use `fill` + `sizes` inside relative/aspect wrappers, or width/height.

## WhatsApp / config API
```ts
import { siteConfig, whatsappLink, defaultInquiryMessage } from "@/lib/site-config";
// <a href={whatsappLink("specific message here")} target="_blank" rel="noopener noreferrer">
```
DO NOT hardcode phone numbers. DO NOT display the placeholder number. Use WhatsApp links only.

## AOS (Animate On Scroll) — attribute conventions
- Wrap content blocks: `data-aos="fade-up"` (default for text/cards)
- Alternating media: `data-aos="fade-right"` (image on left) / `data-aos="fade-left"` (image on right)
- Photography moments: `data-aos="zoom-in"`
- Stagger cards: `data-aos-delay={String(index * 100)}` (100/200/300...)
- Never put data-aos on tiny elements; keep it on wrappers. Do NOT add duplicate AOS to children of an animated wrapper.

## Image inventory (public/images/, all real photography — use EXACTLY these)
- serengeti-1.jpg baobab sunset savanna | serengeti-3.jpg wildebeest herds w/ mountains | serengeti-4.jpg giraffes beside safari jeep
- ngorongoro-2.jpg crater rim aerial | ngorongoro-3.jpg forested crater highlands
- tarangire-2.jpg elephant herd golden grass | tarangire-3.jpg elephants under acacia
- kilimanjaro-1.jpg snowy Kilimanjaro summit + climbers | kilimanjaro-2.jpg mountain sunset silhouette
- zanzibar-2.jpg palm beach + boats | zanzibar-3.jpg turquoise aerial coastline | zanzibar-4.jpg couple on white sandbar
- lion-1.jpg lion portrait | lion-3.jpg lioness in grass
- maasai-1.jpg Maasai with travelers | maasai-2.jpg Maasai woman portrait
- migration-1.jpg vast wildebeest valley | migration-2.jpg river crossing drama | migration-3.jpg wildebeest close herd
- giraffe-1.jpg giraffe silhouettes orange sunset | giraffe-2.jpg acacia sunset reflection (USED as hero poster — avoid)
- jeep-3.jpg tourists game drive + leopard | lodge-1.jpg sunset lodge giraffe | lodge-2.jpg safari camp firepit dusk

## Content integrity rules (CRITICAL)
- NEVER invent: prices, tour durations in days, package names with day counts, customer testimonials, company history/years, certifications, awards, stats (e.g. "500+ happy clients"), phone numbers, emails, physical addresses.
- Testimonials section uses placeholder copy (given in task).
- Where info is missing use honest microcopy like "Itineraries and pricing are prepared on request."
- Company facts you MAY use (from their real bio): Tanzania-based operator; services = Mount Kilimanjaro climbing, wildlife safaris, Zanzibar tours, culture & day trips; Instagram @marakuotours.

## Code style
- TypeScript, function components, named exports. "use client" ONLY when the component uses hooks/browser APIs (static sections stay server components).
- Semantic HTML: section/header/nav/article/figure/figcaption/blockquote. aria-labels on interactive elements. Descriptive alt text on every image.
- Responsive: mobile-first, all grids `grid-cols-1 sm:... lg:...`. Touch targets ≥44px. Max-height + `overflow-y-auto` for any long list (not expected here).
- No emojis. No comments explaining obvious things.

## Reference implementation (match quality/pattern)
See `/home/z/my-project/src/components/safari/hero.tsx` and `navbar.tsx`.
