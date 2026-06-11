# Analytics Events — GTM + GA4 Setup Guide

Setup guide for Google Tag Manager (`VITE_GTM_ID`) and GA4 (`VITE_GA4_ID`) on the Kisan Rover website. Modelled on the equivalent doc in `divysharma7/Portfolio-Web-Application` so the GTM UI work is mechanical.

## 1. How tracking is wired in code

- `src/main.js` injects GTM and GA4 during `requestIdleCallback`, after first paint.
- A SPA `page_view` is pushed on every `router.afterEach` (with `page_path`, `page_title`, `page_name`).
- Every interaction goes through `useAnalytics().track(event, params)` in `src/composables/useAnalytics.js`.
- Event names follow `domain:action` (e.g. `click:whatsapp`, `form:enquiry_submit`).
- **PII rule**: `name`, `phone`, `email`, `village`, `district`, and free-text `message` content are NEVER pushed. Only categorical/structural fields.

## 2. GA4 page-view tag in GTM (one-time)

Since `gtag.js` is loaded directly with `send_page_view: false`, you have two options:

- **Use the direct GA4 path** (default): GA4 receives `page_view` from `window.gtag('event', 'page_view', …)` in `main.js`. No GTM tag needed for page views.
- **Use the GTM path** instead: create `GA4 — Page View — SPA` tag with trigger `CE — page_view` and parameters `page_path`, `page_title`, `page_name`. In that case, comment out the `window.gtag('event', 'page_view', …)` call in `main.js` to avoid double-counting.

## 3. Custom Event triggers + GA4 event tags

For each event below, create:
1. A **Custom Event Trigger** named `CE — <event>` with event name = `<event>`.
2. A **GA4 Event Tag** named `GA4 — <event>` that sends `<event>` with the listed parameters wired via Data Layer Variables (one DLV per param, named `dlv — <param>`).

| Event | Parameters | Fires when |
| ----- | ---------- | ---------- |
| `page_view` | `page_path`, `page_title`, `page_name` | Every SPA navigation (`router.afterEach`). |
| `click:nav` | `link_name`, `link_path`, `nav_type` (`desktop` / `mobile` / `dropdown` / `footer` / `footer_products`) | Navbar + Footer link clicks. |
| `click:mobile_menu` | `action` (`open` / `close`) | Mobile hamburger toggle. |
| `click:logo` | `location` | Navbar logo. |
| `click:whatsapp` | `location` (`navbar` / `floating_button` / `cta_section` / `home_hero` / `home_product_card` / `product_detail` / `enquiry_form` / `enquiry_success` / `contact_form` / `contact_sidebar`), optional `product_name`, `product_id` | Any WhatsApp link. |
| `click:enquiry_cta` | `location` (`navbar` / `cta_section` / `home_hero` / `home_product_card` / `product_detail`), optional `product_name`, `product_id` | Any "Free Enquiry" / "Enquire Now" link. |
| `click:view_products` | `location` | "View Our Products" hero button. |
| `click:view_all` | `section`, `location` | "View All …" section CTAs (e.g. awards). |
| `click:phone` | `location` (`nav_top_bar` / `footer` / `cta_section` / `contact_sidebar`) | Any `tel:` link. |
| `click:email` | `location` (`nav_top_bar` / `footer`) | Any `mailto:` link. |
| `click:social` | `platform` (`instagram` / `facebook` / `youtube` / `linkedin`), `location` (`nav_top_bar` / `footer`) | Social icons. |
| `hero:slide_change` | `slide_index`, `method` (`dot`) | Home hero indicator click. |
| `gallery:filter` | `category` | Gallery category buttons. |
| `gallery:image_open` | `label`, `category` | Gallery item click → lightbox open. |
| `gallery:image_close` | `label` | Lightbox close. |
| `form:enquiry_submit` | `state`, `farm_size`, `product`, `crop`, `source`, `has_message` (bool) | Enquiry form submit. **No PII.** |
| `form:contact_submit` | `state`, `product`, `has_message` (bool) | Contact form submit. **No PII.** |

## 4. Required Data Layer Variables

Create one DLV per parameter name above. Naming convention: `dlv — <param>`.

`page_path`, `page_title`, `page_name`, `link_name`, `link_path`, `nav_type`, `action`, `location`, `platform`, `slide_index`, `method`, `category`, `label`, `section`, `state`, `farm_size`, `product`, `product_name`, `product_id`, `crop`, `source`, `has_message`.

## 5. Setting up the IDs

1. Copy `.env.example` → `.env.local`.
2. Paste your real `VITE_GTM_ID` (e.g. `GTM-XXXXXXX`) and `VITE_GA4_ID` (e.g. `G-XXXXXXXXXX`).
3. Restart `npm run dev`. `.env.local` is git-ignored.

## 6. Verification checklist

- `window.dataLayer` is defined and contains a `gtm.js` entry after first paint.
- Navigating `/` → `/products` → `/contact` produces three `page_view` events with correct `page_path` and `page_title`.
- Clicking the floating WhatsApp button pushes `{ event: 'click:whatsapp', location: 'floating_button' }`.
- Submitting the enquiry form pushes `form:enquiry_submit` **without** any `name`, `phone`, `village`, `district`, or `message` field.
- GTM Preview mode shows every Custom Event trigger firing exactly once per interaction.
- GA4 DebugView shows events arriving in real time.

## 7. Out of scope (future work)

- Consent banner / Google Consent Mode v2 (deferred — DPDP Act allows implicit consent for analytics on this transactional site).
- PostHog or session replay.
- Form validation errors (`form:enquiry_error` / `form:contact_error`) — add when client-side validation is introduced.
- `view:product` impression events via IntersectionObserver.
