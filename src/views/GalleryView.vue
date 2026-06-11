<template>
  <div class="gallery-page">
    <PageBanner tag="गैलरी" title="Gallery" subtitle="हमारी मशीनें, हमारे किसान, हमारा काम — See Kisan Rover in Action" />

    <section class="section">
      <div class="container">
        <div class="gallery-filters">
          <button type="button" v-for="cat in categories" :key="cat" class="filter-btn" :class="{ active: activeFilter === cat }" @click="onFilterClick(cat)">{{ cat }}</button>
        </div>
        <div class="gallery-grid">
          <div v-for="img in filteredImages" :key="img.label" class="gallery-item" @click="openLightbox(img)">
            <img :src="img.src" :alt="img.label" class="gallery-img" />
            <div class="gallery-overlay">
              <span class="gallery-label">{{ img.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Lightbox -->
    <Teleport to="body">
      <div v-if="lightboxOpen && lightboxImg" class="lightbox" @click.self="closeLightbox">
        <button type="button" class="lightbox-close" aria-label="Close image viewer" @click="closeLightbox">&times;</button>
        <img :src="lightboxImg.src" :alt="lightboxImg.label" class="lightbox-img" />
        <p class="lightbox-caption">{{ lightboxImg.label }}</p>
      </div>
    </Teleport>

    <CTASection />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import PageBanner from '@/components/common/PageBanner.vue'
import CTASection from '@/components/common/CTASection.vue'
import { useAnalytics } from '@/composables/useAnalytics'
const { track } = useAnalytics()

const categories = ['All', 'Products', 'Events', 'Farms']
const activeFilter = ref('All')

const galleryImages = [
  { src: '/1774067607463.webp', label: 'Agricultural Robotic Bull', category: 'Products' },
  { src: '/1774065095403.webp', label: 'Multifunctional Rover', category: 'Products' },
  { src: '/1774067607463.webp', label: 'Agriculture Tiller', category: 'Products' },
  { src: '/1774067607463(1).webp', label: 'Agriculture Sprayer', category: 'Products' },
  { src: '/3_20260526_003013_0002.webp', label: 'Field Demonstration', category: 'Events' },
  { src: '/4_20260526_003013_0003.webp', label: 'Farmer Training Session', category: 'Events' },
  { src: '/5_20260526_003013_0004.webp', label: 'Award Ceremony', category: 'Events' },
  { src: '/6_20260526_003013_0005.webp', label: 'Exhibition Showcase', category: 'Events' },
  { src: '/7_20260526_003013_0006.webp', label: 'Farm Operations', category: 'Farms' },
  { src: '/8_20260526_003013_0007.webp', label: 'Wheat Field', category: 'Farms' },
  { src: '/9_20260526_003013_0008.webp', label: 'Machine in Action', category: 'Farms' },
  { src: '/20260315_133733.webp', label: 'Team at Work', category: 'Events' },
]

const filteredImages = computed(() => {
  if (activeFilter.value === 'All') return galleryImages
  return galleryImages.filter(img => img.category === activeFilter.value)
})

const lightboxOpen = ref(false)
const lightboxImg = ref(null)

const onFilterClick = (cat) => {
  if (activeFilter.value === cat) return
  activeFilter.value = cat
  track('gallery:filter', { category: cat })
}

const openLightbox = (img) => {
  lightboxImg.value = img
  lightboxOpen.value = true
  track('gallery:image_open', { label: img.label, category: img.category })
}
const closeLightbox = () => {
  if (lightboxImg.value) track('gallery:image_close', { label: lightboxImg.value.label })
  lightboxOpen.value = false
}

const handleKey = (e) => { if (e.key === 'Escape') closeLightbox() }
onMounted(() => window.addEventListener('keydown', handleKey))
onUnmounted(() => window.removeEventListener('keydown', handleKey))
</script>

<style scoped>
.gallery-filters { display: flex; justify-content: center; gap: var(--space-sm); margin-bottom: var(--space-2xl); flex-wrap: wrap; }
.filter-btn { padding: 10px 24px; border-radius: var(--radius-full); font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 600; color: var(--color-text-medium); background: var(--color-bg-cream); border: 1px solid var(--color-border); transition: all var(--duration-fast); }
.filter-btn:hover, .filter-btn.active { background: var(--color-green-mid); color: white; border-color: var(--color-green-mid); }
.gallery-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-md); }
.gallery-item { position: relative; border-radius: var(--radius-md); overflow: hidden; cursor: pointer; aspect-ratio: 4/3; }
.gallery-img { width: 100%; height: 100%; object-fit: cover; transition: transform var(--duration-slow); }
.gallery-item:hover .gallery-img { transform: scale(1.05); }
.gallery-overlay { position: absolute; inset: 0; background: rgba(0,0,0,.4); display: flex; align-items: flex-end; padding: var(--space-md); opacity: 0; transition: opacity var(--duration-normal); }
.gallery-item:hover .gallery-overlay { opacity: 1; }
.gallery-label { color: white; font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 600; }

.lightbox { position: fixed; inset: 0; background: rgba(0,0,0,.92); display: flex; flex-direction: column; align-items: center; justify-content: center; z-index: var(--z-modal); padding: var(--space-xl); }
.lightbox-close { position: absolute; top: 20px; right: 24px; font-size: 36px; color: white; background: none; border: none; cursor: pointer; z-index: 1; }
.lightbox-img { max-width: 90vw; max-height: 80vh; border-radius: var(--radius-sm); object-fit: contain; }
.lightbox-caption { color: rgba(255,255,255,.8); font-size: var(--text-base); margin-top: var(--space-md); }

@media (max-width: 768px) { .gallery-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .gallery-grid { grid-template-columns: 1fr; } }
</style>
