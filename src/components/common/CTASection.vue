<template>
  <section class="cta-section">
    <div class="container cta-inner">
      <h2 class="cta-title">Ready to Transform Your Farm?</h2>
      <p class="cta-subtitle">आज ही हमसे बात करें और अपनी खेती को स्मार्ट बनाएं</p>
      <p class="cta-phone"><a :href="'tel:' + contactInfo.phone" @click="track('click:phone', { location: 'cta_section' })">{{ contactInfo.phone }}</a></p>
      <div class="cta-buttons">
        <a :href="contactInfo.whatsappUrl" target="_blank" class="btn btn-whatsapp" @click="track('click:whatsapp', { location: 'cta_section' })">WhatsApp करें</a>
        <RouterLink to="/enquiry" class="btn btn-amber" @click="track('click:enquiry_cta', { location: 'cta_section' })">Free Enquiry</RouterLink>
      </div>
    </div>
  </section>
</template>
<script setup>
import { contactInfo } from '@/data/navigation'
import { useAnalytics } from '@/composables/useAnalytics'
const { track } = useAnalytics()
</script>
<style scoped>
.cta-section { background: var(--color-green-dark); color: white; padding: var(--space-3xl) 0; }
.cta-inner { text-align: center; }
.cta-title { font-size: var(--text-4xl); font-weight: 800; color: white; margin-bottom: var(--space-sm); }
.cta-subtitle { font-size: var(--text-lg); color: rgba(255,255,255,.75); margin-bottom: var(--space-lg); }
.cta-phone { margin-bottom: var(--space-xl); }
.cta-phone a { font-family: var(--font-heading); font-size: var(--text-stat); font-weight: 800; color: var(--color-amber-light); transition: color var(--duration-fast); }
.cta-phone a:hover { color: var(--color-amber); }
.cta-buttons { display: flex; gap: var(--space-md); justify-content: center; flex-wrap: wrap; }
</style>
