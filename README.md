# Kisan Rover Website

Marketing site for **Kisan Rover** — solar + battery powered agricultural machines for Indian farmers.

Built with Vue 3 + Vite + Tailwind CSS, with full GTM + GA4 analytics instrumentation.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build locally
```

---

## Tech stack

| Layer | Choice |
| ----- | ------ |
| Framework | Vue 3 (`<script setup>`) |
| Build | Vite 8 |
| Routing | vue-router 4 (history mode, SPA) |
| Styling | Tailwind CSS 4 + design tokens in `src/assets/css/` |
| Analytics | Google Tag Manager + Google Analytics 4 (gtag.js) |

---

## Project structure

```
src/
├── App.vue                 # Root layout: <Navbar/> + <RouterView/> + <Footer/> + <WhatsAppFloat/>
├── main.js                 # App bootstrap + GTM/GA4 injection + SPA page_view
├── router/index.js         # Route definitions
├── views/                  # One file per route (Home, Products, Gallery, Awards, …)
├── components/
│   ├── common/             # Navbar, Footer, CTASection, WhatsAppFloat, PageBanner, …
│   └── ui/                 # Reusable primitives
├── composables/
│   └── useAnalytics.js     # track(event, params) wrapper around window.dataLayer
├── data/
│   ├── navigation.js       # nav links, contact info, WhatsApp URL
│   └── products.js         # product catalogue, awards, testimonials
└── assets/css/             # tokens.css + global styles

docs/
└── analytics-events.md     # Full event taxonomy + GTM setup checklist
```

---

## Analytics setup

The site ships with GTM + GA4 hooks wired into every meaningful interaction (CTAs, WhatsApp clicks, form submits, gallery filters, hero slider, etc.). Page views are pushed manually on every SPA navigation.

### 1. Get your IDs

- **GTM container ID** — looks like `GTM-XXXXXXX`. Create at [tagmanager.google.com](https://tagmanager.google.com).
- **GA4 measurement ID** — looks like `G-XXXXXXXXXX`. Create at [analytics.google.com](https://analytics.google.com).

### 2. Wire them up

```bash
cp .env.example .env.local
# then edit .env.local and paste your real IDs
```

`.env.local` is git-ignored — never commit real IDs.

### 3. Verify

1. `npm run dev`, open the site, open DevTools → Console:
   ```js
   window.dataLayer.slice(-5)
   ```
   You should see `gtm.js` plus a `page_view` entry.
2. Click WhatsApp float → last `dataLayer` entry is `{ event: 'click:whatsapp', location: 'floating_button' }`.
3. Submit the enquiry form → last entry is `form:enquiry_submit` **without** any `name`/`phone`/`village`/`message` field.
4. Install [Google Tag Assistant](https://tagassistant.google.com/) → enable preview → navigate the SPA → confirm `page_view` and custom events fire.
5. Open GA4 → Admin → DebugView → events should land in real time.

### 4. Build out GTM tags

Follow [`docs/analytics-events.md`](./docs/analytics-events.md) — it lists every event, its parameters, and the Data Layer Variables / Custom Event Triggers / GA4 Event Tags you need to create in the GTM UI.

### PII policy

Form submit events ship **categorical fields only** — `state`, `farm_size`, `product`, `crop`, `source`, `has_message`. Name, phone, village, district, and message body are **never** pushed to the data layer. Don't add them.

---

## Adding tracking to a new component

```vue
<script setup>
import { useAnalytics } from '@/composables/useAnalytics'
const { track } = useAnalytics()
</script>

<template>
  <button @click="track('click:newsletter_signup', { location: 'footer' })">
    Subscribe
  </button>
</template>
```

Naming convention: `domain:action` (e.g. `click:whatsapp`, `form:enquiry_submit`, `gallery:filter`). Keep params categorical and PII-free.

---

## Next steps

Roughly ordered by impact ÷ effort.

### Analytics maturity

- [ ] **Create GTM tags** — work through `docs/analytics-events.md`; ~30 min of clicking.
- [ ] **Build the funnel report in GA4** — Home → Products → Enquiry → `form:enquiry_submit`. This is the money chart for whoever owns growth.
- [ ] **Mark `form:enquiry_submit` and `form:contact_submit` as Key Events in GA4** so they count as conversions.
- [ ] **Wire Meta Pixel + Google Ads conversion tag** in GTM using the same `form:enquiry_submit` trigger — no code change required.
- [ ] **Add IntersectionObserver `view:product` impressions** on `/products` so product-card CTR is measurable.
- [ ] **Add scroll-depth tracking** (25/50/75/100%) for blog + product pages — see `useScrollDepth.js` pattern in the Portfolio repo.
- [ ] **Form validation + `form:enquiry_error` event** with `error_type` param (currently both forms accept anything).

### Product / content

- [ ] **Real form backend** — both forms currently just flip a `submitted` flag. Wire to a serverless function (Vercel / Netlify) that emails the lead and pushes to a CRM/Google Sheet.
- [ ] **Replace placeholder social links** in `src/data/navigation.js` (`#` → real Instagram/Facebook/YouTube/LinkedIn URLs).
- [ ] **Blog content** — `/blog` is a stub; pick a CMS (Notion, Sanity, markdown-in-repo) and a content strategy.
- [ ] **Real product imagery** — many gallery slots reuse the same `1774067607463.webp`.

### SEO + performance

- [ ] **Per-route `<title>` and meta description** via `@vueuse/head` (matches the Portfolio repo). Right now every route shows the same `<title>` from `index.html`.
- [ ] **JSON-LD structured data** — `Organization` schema on the homepage, `Product` schema on `/products`.
- [ ] **`sitemap.xml` + `robots.txt`** in `public/`.
- [ ] **Preload the LCP image** for the home hero (currently a slider — pin the first image).
- [ ] **Run Lighthouse** and fix anything < 90.

### Privacy / compliance

- [ ] **Privacy Policy page** at `/privacy` (DPDP Act 2023 requires one for the data you'll collect via forms).
- [ ] **Consent banner with Google Consent Mode v2** — currently deferred (DPDP allows implicit consent for analytics on a transactional site), but worth revisiting before running paid ads.

### DX

- [ ] **GitHub Actions CI** — `npm ci && npm run build` on every PR.
- [ ] **Deploy preview on Vercel/Netlify** so PRs get a clickable URL.
- [ ] **TypeScript or JSDoc types** on the `useAnalytics` event names + params (catches typos in event taxonomy).

---

## License

Proprietary — © Kisan Rover.
