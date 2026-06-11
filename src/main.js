import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/css/main.css'

const GTM_ID = import.meta.env.VITE_GTM_ID
const GA4_ID = import.meta.env.VITE_GA4_ID

// dataLayer must exist before any push (incl. SSR-safe early calls).
window.dataLayer = window.dataLayer || []

function injectScript(src) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

function loadGtm() {
  if (!GTM_ID) return
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  injectScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`)
}

function loadGa4() {
  if (!GA4_ID) return
  injectScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`)
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  // send_page_view: false — we send page_view manually on every SPA navigation
  window.gtag('config', GA4_ID, { send_page_view: false })
}

function loadAnalytics() {
  loadGtm()
  loadGa4()

  // GTM noscript fallback — injected only when an ID is configured.
  if (GTM_ID && document.body && !document.getElementById('gtm-noscript')) {
    const ns = document.createElement('noscript')
    ns.id = 'gtm-noscript'
    ns.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(GTM_ID)}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`
    document.body.appendChild(ns)
  }
}

if ('requestIdleCallback' in window) {
  window.requestIdleCallback(loadAnalytics, { timeout: 3500 })
} else {
  setTimeout(loadAnalytics, 2000)
}

// SPA page_view tracking. Fires on every navigation including initial.
// 50ms delay lets the new view's onMounted/useHead update document.title first.
router.afterEach(async (to) => {
  await new Promise((resolve) => setTimeout(resolve, 50))
  const payload = {
    event: 'page_view',
    page_path: to.fullPath,
    page_title: document.title,
    page_name: String(to.name || ''),
  }
  window.dataLayer.push(payload)
  if (typeof window.gtag === 'function' && GA4_ID) {
    window.gtag('event', 'page_view', {
      page_path: to.fullPath,
      page_title: document.title,
    })
  }
})

const app = createApp(App)
app.use(router)
app.mount('#app')
