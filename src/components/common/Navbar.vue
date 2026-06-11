<template>
  <header class="navbar">
    <div class="nav-top">
      <div class="container nav-top-inner">
        <div class="nav-contact">
          <a :href="'tel:' + contactInfo.phone" class="nav-contact-item" @click="track('click:phone', { location: 'nav_top_bar' })">{{ contactInfo.phone }}</a>
          <a :href="'mailto:' + contactInfo.email" class="nav-contact-item" @click="track('click:email', { location: 'nav_top_bar' })">{{ contactInfo.email }}</a>
        </div>
        <div class="nav-social">
          <a href="#" aria-label="Instagram" @click="track('click:social', { platform: 'instagram', location: 'nav_top_bar' })">IG</a>
          <a href="#" aria-label="Facebook" @click="track('click:social', { platform: 'facebook', location: 'nav_top_bar' })">FB</a>
          <a href="#" aria-label="YouTube" @click="track('click:social', { platform: 'youtube', location: 'nav_top_bar' })">YT</a>
          <a href="#" aria-label="LinkedIn" @click="track('click:social', { platform: 'linkedin', location: 'nav_top_bar' })">LI</a>
        </div>
      </div>
    </div>
    <nav class="nav-main" :class="{ scrolled: isScrolled }">
      <div class="container nav-main-inner">
        <RouterLink to="/" class="nav-logo" @click="track('click:logo', { location: 'navbar' })">
          <img src="/Kisan.webp" alt="Kisan Rover" class="nav-logo-img" />
          <span class="nav-logo-text">Kisan Rover</span>
        </RouterLink>
        <ul class="nav-links" :class="{ open: mobileOpen }">
          <li v-for="link in navLinks" :key="link.name" class="nav-item" :class="{ 'has-dropdown': link.children }">
            <RouterLink :to="link.path" class="nav-link" :class="{ active: isActive(link.path) }" @click="onNavLinkClick(link)">
              {{ link.name }}
              <span v-if="link.children" class="dropdown-arrow">&#9662;</span>
            </RouterLink>
            <ul v-if="link.children" class="dropdown">
              <li v-for="child in link.children" :key="child.name">
                <RouterLink :to="child.path" class="dropdown-link" @click="onDropdownClick(child)">{{ child.name }}</RouterLink>
              </li>
            </ul>
          </li>
        </ul>
        <div class="nav-actions">
          <a :href="contactInfo.whatsappUrl" target="_blank" class="btn btn-whatsapp btn-sm" @click="track('click:whatsapp', { location: 'navbar' })">WhatsApp</a>
          <RouterLink to="/enquiry" class="btn btn-amber btn-sm" @click="track('click:enquiry_cta', { location: 'navbar' })">Free Enquiry</RouterLink>
        </div>
        <button class="hamburger" :class="{ open: mobileOpen }" @click="toggleMobileMenu" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { navLinks, contactInfo } from '@/data/navigation'
import { useAnalytics } from '@/composables/useAnalytics'

const route = useRoute()
const { track } = useAnalytics()
const mobileOpen = ref(false)
const isScrolled = ref(false)

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const onNavLinkClick = (link) => {
  const navType = mobileOpen.value ? 'mobile' : 'desktop'
  track('click:nav', { link_name: link.name, link_path: link.path, nav_type: navType })
  mobileOpen.value = false
}

const onDropdownClick = (child) => {
  track('click:nav', { link_name: child.name, link_path: child.path, nav_type: 'dropdown' })
  mobileOpen.value = false
}

const toggleMobileMenu = () => {
  mobileOpen.value = !mobileOpen.value
  track('click:mobile_menu', { action: mobileOpen.value ? 'open' : 'close' })
}

const handleScroll = () => { isScrolled.value = window.scrollY > 20 }
onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.navbar { position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-sticky); }
.nav-top { background: var(--color-green-dark); color: white; font-size: var(--text-xs); padding: 6px 0; }
.nav-top-inner { display: flex; justify-content: space-between; align-items: center; }
.nav-contact { display: flex; gap: var(--space-lg); }
.nav-contact-item { color: rgba(255,255,255,.85); transition: color var(--duration-fast); }
.nav-contact-item:hover { color: white; }
.nav-social { display: flex; gap: var(--space-md); }
.nav-social a { color: rgba(255,255,255,.7); font-size: var(--text-xs); font-weight: 600; transition: color var(--duration-fast); }
.nav-social a:hover { color: var(--color-amber-light); }
.nav-main { background: white; border-bottom: 1px solid var(--color-border-light); transition: box-shadow var(--duration-normal); }
.nav-main.scrolled { box-shadow: var(--shadow-sm); }
.nav-main-inner { display: flex; align-items: center; justify-content: space-between; height: var(--nav-height); gap: var(--space-xl); }
.nav-logo { display: flex; align-items: center; gap: var(--space-sm); flex-shrink: 0; }
.nav-logo-img { width: 40px; height: 40px; border-radius: var(--radius-sm); object-fit: cover; }
.nav-logo-text { font-family: var(--font-heading); font-weight: 800; font-size: var(--text-xl); color: var(--color-green-dark); }
.nav-links { display: flex; list-style: none; gap: var(--space-xs); margin: 0; padding: 0; }
.nav-item { position: relative; }
.nav-link { display: flex; align-items: center; gap: 4px; padding: 8px 14px; font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 500; color: var(--color-text-medium); border-radius: var(--radius-sm); transition: all var(--duration-fast); }
.nav-link:hover, .nav-link.active { color: var(--color-green-mid); background: rgba(42,122,66,.06); }
.dropdown-arrow { font-size: 10px; transition: transform var(--duration-fast); }
.has-dropdown:hover .dropdown-arrow { transform: rotate(180deg); }
.dropdown { position: absolute; top: 100%; left: 0; min-width: 240px; background: white; border: 1px solid var(--color-border-light); border-radius: var(--radius-sm); box-shadow: var(--shadow-md); list-style: none; padding: var(--space-sm); opacity: 0; visibility: hidden; transform: translateY(8px); transition: all var(--duration-normal) var(--ease-out); z-index: var(--z-dropdown); }
.has-dropdown:hover .dropdown { opacity: 1; visibility: visible; transform: translateY(0); }
.dropdown-link { display: block; padding: 10px 14px; font-size: var(--text-sm); color: var(--color-text-medium); border-radius: 6px; transition: all var(--duration-fast); }
.dropdown-link:hover { background: var(--color-bg-cream); color: var(--color-green-mid); }
.nav-actions { display: flex; gap: var(--space-sm); flex-shrink: 0; }
.btn-sm { padding: 8px 20px; font-size: var(--text-sm); }
.hamburger { display: none; flex-direction: column; gap: 5px; padding: 8px; }
.hamburger span { display: block; width: 24px; height: 2px; background: var(--color-text-dark); border-radius: 2px; transition: all var(--duration-normal); }
.hamburger.open span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
.hamburger.open span:nth-child(2) { opacity: 0; }
.hamburger.open span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }
@media (max-width: 900px) {
  .nav-top { display: none; }
  .nav-links { position: fixed; top: var(--nav-height); left: 0; right: 0; bottom: 0; flex-direction: column; background: white; padding: var(--space-xl); gap: var(--space-sm); transform: translateX(100%); transition: transform var(--duration-slow) var(--ease-out); overflow-y: auto; }
  .nav-links.open { transform: translateX(0); }
  .nav-link { font-size: var(--text-lg); padding: 12px 16px; }
  .dropdown { position: static; opacity: 1; visibility: visible; transform: none; box-shadow: none; border: none; padding-left: var(--space-lg); }
  .nav-actions { display: none; }
  .hamburger { display: flex; }
}
</style>
