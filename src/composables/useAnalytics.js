/**
 * useAnalytics — thin Vue composable around window.dataLayer.
 *
 * Every analytics call in the app goes through `track(event, params)` so
 * we have one place to swap or extend the implementation (e.g. add PostHog
 * later, gate on consent, batch). Mirrors the pattern from the
 * divysharma7/Portfolio-Web-Application repo.
 *
 * Naming convention: `domain:action` (e.g. `click:whatsapp`, `form:enquiry_submit`).
 * PII (name, phone, email, free-text message, village) MUST NOT be passed in params.
 *
 * @returns {{ track: (event: string, params?: Record<string, unknown>) => void }}
 */
export function useAnalytics() {
  function track(event, params = {}) {
    if (typeof window === 'undefined') return
    if (!event || typeof event !== 'string') return
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event, ...params })
  }

  return { track }
}
