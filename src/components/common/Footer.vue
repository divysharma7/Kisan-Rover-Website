<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col footer-about">
          <div class="footer-logo">
            <img src="/Kisan.webp" alt="Kisan Rover" />
            <span>Kisan Rover</span>
          </div>
          <p class="footer-desc">Smart agricultural machines powered by solar + battery technology. Built for the Indian farmer, transforming farming since 2019.</p>
          <div class="footer-social">
            <a href="#" aria-label="Instagram" @click="track('click:social', { platform: 'instagram', location: 'footer' })">IG</a>
            <a href="#" aria-label="Facebook" @click="track('click:social', { platform: 'facebook', location: 'footer' })">FB</a>
            <a href="#" aria-label="YouTube" @click="track('click:social', { platform: 'youtube', location: 'footer' })">YT</a>
            <a href="#" aria-label="LinkedIn" @click="track('click:social', { platform: 'linkedin', location: 'footer' })">LI</a>
          </div>
        </div>
        <div class="footer-col">
          <h4 class="footer-heading">Quick Links</h4>
          <ul class="footer-links">
            <li v-for="link in footerLinks.quickLinks" :key="link.name">
              <RouterLink :to="link.path" @click="track('click:nav', { link_name: link.name, link_path: link.path, nav_type: 'footer' })">{{ link.name }}</RouterLink>
            </li>
          </ul>
        </div>
        <div class="footer-col">
          <h4 class="footer-heading">Our Products</h4>
          <ul class="footer-links">
            <li v-for="link in footerLinks.products" :key="link.name">
              <RouterLink :to="link.path" @click="track('click:nav', { link_name: link.name, link_path: link.path, nav_type: 'footer_products' })">{{ link.name }}</RouterLink>
            </li>
          </ul>
        </div>
        <div class="footer-col">
          <h4 class="footer-heading">Contact Us</h4>
          <ul class="footer-links">
            <li><a :href="'tel:' + contactInfo.phone" @click="track('click:phone', { location: 'footer' })">{{ contactInfo.phone }}</a></li>
            <li><a :href="'mailto:' + contactInfo.email" @click="track('click:email', { location: 'footer' })">{{ contactInfo.email }}</a></li>
            <li>North India Operations</li>
            <li>25+ Villages Served</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} Kisan Rover. All rights reserved.</p>
        <div class="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { footerLinks, contactInfo } from '@/data/navigation'
import { useAnalytics } from '@/composables/useAnalytics'
const { track } = useAnalytics()
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.footer { background: var(--color-green-dark); color: rgba(255,255,255,.85); padding: var(--space-3xl) 0 0; }
.footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: var(--space-2xl); padding-bottom: var(--space-2xl); border-bottom: 1px solid rgba(255,255,255,.12); }
.footer-logo { display: flex; align-items: center; gap: var(--space-sm); margin-bottom: var(--space-md); }
.footer-logo img { width: 36px; height: 36px; border-radius: var(--radius-sm); }
.footer-logo span { font-family: var(--font-heading); font-weight: 800; font-size: var(--text-xl); color: white; }
.footer-desc { font-size: var(--text-sm); line-height: var(--leading-relaxed); margin-bottom: var(--space-lg); }
.footer-social { display: flex; gap: var(--space-md); }
.footer-social a { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: rgba(255,255,255,.1); color: white; font-size: var(--text-xs); font-weight: 600; transition: background var(--duration-fast); }
.footer-social a:hover { background: var(--color-green-mid); }
.footer-heading { font-family: var(--font-heading); font-size: var(--text-base); font-weight: 700; color: white; margin-bottom: var(--space-lg); }
.footer-links { list-style: none; padding: 0; margin: 0; }
.footer-links li { margin-bottom: var(--space-sm); font-size: var(--text-sm); }
.footer-links a { color: rgba(255,255,255,.7); transition: color var(--duration-fast); }
.footer-links a:hover { color: var(--color-amber-light); }
.footer-bottom { display: flex; justify-content: space-between; align-items: center; padding: var(--space-lg) 0; font-size: var(--text-sm); color: rgba(255,255,255,.5); }
.footer-bottom-links { display: flex; gap: var(--space-lg); }
.footer-bottom-links a { color: rgba(255,255,255,.5); transition: color var(--duration-fast); }
.footer-bottom-links a:hover { color: white; }
@media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 600px) { .footer-grid { grid-template-columns: 1fr; } .footer-bottom { flex-direction: column; gap: var(--space-sm); text-align: center; } }
</style>
