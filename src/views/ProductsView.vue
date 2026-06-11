<template>
  <div class="products-page">
    <PageBanner tag="हमारे Products" title="Our Agricultural Machines" subtitle="बेहतर खेती के लिए बेहतर मशीनें — Built for Modern Indian Farming" />

    <section class="section">
      <div class="container">
        <SectionHeading tag="Solar + Battery Powered" title="4 Machines, Endless Possibilities" subtitle="Each machine is designed to solve real farming problems with clean energy and smart technology." :center="true" />

        <div class="products-list">
          <div v-for="product in products" :key="product.id" :id="product.id" class="product-detail card">
            <div class="product-detail-img">
              <img :src="product.image" :alt="product.name" />
              <span v-if="product.badge" class="product-badge" :class="'badge-' + product.badgeColor">{{ product.badge }}</span>
            </div>
            <div class="product-detail-content">
              <h2 class="product-detail-name">{{ product.name }}</h2>
              <p class="product-detail-hi">{{ product.nameHi }}</p>
              <p class="product-detail-desc">{{ product.description }}</p>

              <div class="specs-grid">
                <div v-for="spec in product.specs" :key="spec.label" class="spec-item">
                  <span class="spec-value">{{ spec.value }}</span>
                  <span class="spec-label">{{ spec.label }}</span>
                </div>
              </div>

              <ul class="features-list">
                <li v-for="feature in product.features" :key="feature">{{ feature }}</li>
              </ul>

              <div class="product-detail-actions">
                <RouterLink to="/enquiry" class="btn btn-primary" @click="track('click:enquiry_cta', { location: 'product_detail', product_name: product.name, product_id: product.id })">Enquire Now</RouterLink>
                <a :href="contactInfo.whatsappUrl" target="_blank" class="btn btn-whatsapp" @click="track('click:whatsapp', { location: 'product_detail', product_name: product.name, product_id: product.id })">WhatsApp करें</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <StatsBar />
    <CTASection />
  </div>
</template>

<script setup>
import PageBanner from '@/components/common/PageBanner.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import StatsBar from '@/components/common/StatsBar.vue'
import CTASection from '@/components/common/CTASection.vue'
import { products } from '@/data/products'
import { contactInfo } from '@/data/navigation'
import { useAnalytics } from '@/composables/useAnalytics'
const { track } = useAnalytics()
</script>

<style scoped>
.products-list { display: flex; flex-direction: column; gap: var(--space-2xl); }
.product-detail { display: grid; grid-template-columns: 1fr 1.2fr; overflow: hidden; }
.product-detail:nth-child(even) { direction: rtl; }
.product-detail:nth-child(even) > * { direction: ltr; }
.product-detail-img { position: relative; min-height: 400px; }
.product-detail-img img { width: 100%; height: 100%; object-fit: cover; }
.product-badge { position: absolute; top: 16px; left: 16px; padding: 6px 18px; border-radius: var(--radius-full); font-family: var(--font-heading); font-size: var(--text-xs); font-weight: 700; color: white; }
.badge-amber { background: var(--color-amber); color: var(--color-text-dark); }
.badge-saffron { background: var(--color-saffron); }
.badge-green { background: var(--color-green-mid); }
.product-detail-content { padding: var(--space-2xl); }
.product-detail-name { font-size: var(--text-3xl); font-weight: 800; margin-bottom: 4px; }
.product-detail-hi { font-size: var(--text-base); color: var(--color-text-light); margin-bottom: var(--space-md); }
.product-detail-desc { font-size: var(--text-base); color: var(--color-text-medium); line-height: var(--leading-relaxed); margin-bottom: var(--space-xl); }
.specs-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-md); margin-bottom: var(--space-xl); }
.spec-item { text-align: center; padding: var(--space-md); background: var(--color-bg-cream); border-radius: var(--radius-sm); }
.spec-value { display: block; font-family: var(--font-heading); font-size: var(--text-xl); font-weight: 800; color: var(--color-green-dark); }
.spec-label { font-size: var(--text-xs); color: var(--color-text-light); text-transform: uppercase; }
.features-list { list-style: none; padding: 0; margin: 0 0 var(--space-xl); display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xs); }
.features-list li { padding: 4px 0 4px 22px; position: relative; font-size: var(--text-sm); color: var(--color-text-medium); }
.features-list li::before { content: '✓'; position: absolute; left: 0; color: var(--color-green-mid); font-weight: 700; }
.product-detail-actions { display: flex; gap: var(--space-md); }

@media (max-width: 900px) {
  .product-detail { grid-template-columns: 1fr; }
  .product-detail:nth-child(even) { direction: ltr; }
  .product-detail-img { min-height: 250px; }
  .specs-grid { grid-template-columns: repeat(2, 1fr); }
  .features-list { grid-template-columns: 1fr; }
}
</style>
