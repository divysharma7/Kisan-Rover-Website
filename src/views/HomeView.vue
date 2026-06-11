<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg">
        <img
          v-for="(img, i) in heroImages"
          v-show="currentSlide === i"
          :key="img"
          :src="img"
          :alt="'Kisan Rover product ' + (i + 1)"
          class="hero-bg-img"
          :class="{ active: currentSlide === i }"
        />
        <div class="hero-overlay"></div>
      </div>
      <div class="hero-indicators">
        <button
          v-for="(_, i) in heroImages"
          :key="i"
          class="hero-dot"
          :class="{ active: currentSlide === i }"
          @click="onSlideDot(i)"
          :aria-label="'Slide ' + (i + 1)"
        ></button>
      </div>
      <div class="container hero-content">
        <h1 class="hero-title">Smart Agricultural Machines for Every Indian Farmer</h1>
        <p class="hero-subtitle">Solar + Battery Powered, Zero Fuel Costs, Maximum Productivity</p>
        <div class="hero-buttons">
          <RouterLink to="/enquiry" class="btn btn-primary btn-lg" @click="track('click:enquiry_cta', { location: 'home_hero' })">Get Free Consultation</RouterLink>
          <RouterLink to="/products" class="btn btn-amber btn-lg" @click="track('click:view_products', { location: 'home_hero' })">View Our Products</RouterLink>
        </div>
      </div>
    </section>

    <!-- Why Kisan Rover -->
    <section class="section why-section">
      <div class="container">
        <SectionHeading tag="किसान के लिए, किसान द्वारा" title="Why Farmers Choose Kisan Rover" :center="true" />
        <div class="why-grid">
          <div class="why-card card" v-for="item in whyCards" :key="item.title">
            <span class="why-icon">{{ item.icon }}</span>
            <h3 class="why-card-title">{{ item.title }}</h3>
            <p class="why-card-desc">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Products Preview -->
    <section class="section products-preview" style="background: var(--color-bg-cream);">
      <div class="container">
        <SectionHeading tag="हमारे Products" title="4 Powerful Machines" subtitle="Built for Modern Indian Farming" :center="true" />
        <div class="products-grid">
          <div v-for="product in products" :key="product.id" class="product-card card">
            <div class="product-img-wrap">
              <img :src="product.image" :alt="product.name" class="product-img" />
              <span v-if="product.badge" class="product-badge" :class="'badge-' + product.badgeColor">{{ product.badge }}</span>
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ product.name }}</h3>
              <p class="product-name-hi">{{ product.nameHi }}</p>
              <p class="product-desc">{{ product.description }}</p>
              <div class="product-actions">
                <RouterLink to="/enquiry" class="btn btn-primary btn-sm" @click="track('click:enquiry_cta', { location: 'home_product_card', product_name: product.name })">Enquire Now</RouterLink>
                <a :href="contactInfo.whatsappUrl" target="_blank" class="btn btn-whatsapp btn-sm" @click="track('click:whatsapp', { location: 'home_product_card', product_name: product.name })">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <StatsBar />

    <!-- How It Works -->
    <section class="section how-section">
      <div class="container">
        <SectionHeading tag="आसान प्रक्रिया" title="Get Your Machine in 3 Simple Steps" :center="true" />
        <div class="steps-grid">
          <div v-for="(step, i) in steps" :key="i" class="step-card card">
            <span class="step-number">{{ i + 1 }}</span>
            <h3 class="step-title">{{ step.title }}</h3>
            <p class="step-desc">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section testimonials-section" style="background: var(--color-bg-cream);">
      <div class="container">
        <SectionHeading tag="किसानों की कहानियाँ" title="What Farmers Say" :center="true" />
        <div class="testimonials-grid">
          <div v-for="t in testimonials" :key="t.name" class="testimonial-card card">
            <p class="testimonial-text">"{{ t.text }}"</p>
            <div class="testimonial-author">
              <img :src="t.image" :alt="t.name" class="testimonial-avatar" />
              <div>
                <strong>{{ t.name }}</strong>
                <span class="testimonial-location">{{ t.location }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Awards Preview -->
    <section class="section awards-preview">
      <div class="container">
        <SectionHeading tag="Awards & Recognition" title="Nationally Recognized" :center="true" />
        <div class="awards-grid">
          <div v-for="award in awards.slice(0, 3)" :key="award.id" class="award-card card">
            <span class="award-icon">🏆</span>
            <h3 class="award-title">{{ award.title }}</h3>
            <p class="award-desc">{{ award.description }}</p>
          </div>
        </div>
        <div style="text-align: center; margin-top: var(--space-xl);">
          <RouterLink to="/awards" class="btn btn-outline" @click="track('click:view_all', { section: 'awards', location: 'home' })">View All Awards</RouterLink>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <CTASection />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import StatsBar from '@/components/common/StatsBar.vue'
import CTASection from '@/components/common/CTASection.vue'
import { products, awards, testimonials } from '@/data/products'
import { contactInfo } from '@/data/navigation'
import { useAnalytics } from '@/composables/useAnalytics'

const { track } = useAnalytics()
const heroImages = products.map(p => p.image)
const currentSlide = ref(0)
let slideTimer = null

const goToSlide = (i) => {
  currentSlide.value = i
  resetTimer()
}

const onSlideDot = (i) => {
  track('hero:slide_change', { slide_index: i, method: 'dot' })
  goToSlide(i)
}

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % heroImages.length
}

const resetTimer = () => {
  clearInterval(slideTimer)
  slideTimer = setInterval(nextSlide, 4000)
}

onMounted(() => { slideTimer = setInterval(nextSlide, 4000) })
onUnmounted(() => { clearInterval(slideTimer) })

const whyCards = [
  { icon: '🌱', title: 'Solar Powered', description: 'Zero fuel costs, eco-friendly farming with solar + battery dual power technology.' },
  { icon: '⚡', title: 'Advanced Technology', description: '6-in-1 multifunctional machines that handle tilling, spraying, transport and more.' },
  { icon: '💰', title: 'Affordable', description: 'Budget-friendly machines designed specifically for small farms under 5 acres.' },
]

const steps = [
  { title: 'Call / WhatsApp', description: 'Reach us on phone or WhatsApp. Tell us about your farm and needs.' },
  { title: 'Free Consultation', description: 'Our team visits your farm and recommends the best machine for your crops.' },
  { title: 'Install & Train', description: 'We deliver, install and train you on operating the machine. Full after-sales support.' },
]
</script>

<style scoped>
.hero { position: relative; min-height: 90vh; display: flex; align-items: center; overflow: hidden; }
.hero-bg { position: absolute; inset: 0; }
.hero-bg-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.08); transition: opacity 1.2s ease, transform 6s ease; }
.hero-bg-img.active { opacity: 1; transform: scale(1); }
.hero-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(23,79,36,.85) 0%, rgba(23,79,36,.6) 50%, rgba(0,0,0,.3) 100%); z-index: 1; }
.hero-indicators { position: absolute; bottom: 32px; left: 50%; transform: translateX(-50%); display: flex; gap: 10px; z-index: 3; }
.hero-dot { width: 12px; height: 12px; border-radius: 50%; border: 2px solid rgba(255,255,255,.6); background: transparent; cursor: pointer; transition: all var(--duration-normal); padding: 0; }
.hero-dot.active { background: var(--color-amber); border-color: var(--color-amber); transform: scale(1.25); }
.hero-dot:hover { border-color: white; }
.hero-content { position: relative; z-index: 2; max-width: 700px; color: white; }
.hero-title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 900; line-height: 1.1; margin-bottom: var(--space-lg); }
.hero-subtitle { font-size: var(--text-xl); color: rgba(255,255,255,.85); margin-bottom: var(--space-2xl); line-height: var(--leading-relaxed); }
.hero-buttons { display: flex; gap: var(--space-md); flex-wrap: wrap; }
.btn-lg { padding: 16px 40px; font-size: var(--text-lg); }

.why-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl); }
.why-card { padding: var(--space-xl); text-align: center; }
.why-icon { font-size: 2.5rem; display: block; margin-bottom: var(--space-md); }
.why-card-title { font-family: var(--font-heading); font-size: var(--text-xl); font-weight: 700; margin-bottom: var(--space-sm); }
.why-card-desc { font-size: var(--text-sm); color: var(--color-text-light); line-height: var(--leading-relaxed); }

.products-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-xl); }
.product-card { overflow: hidden; }
.product-img-wrap { position: relative; height: 240px; overflow: hidden; }
.product-img { width: 100%; height: 100%; object-fit: cover; transition: transform var(--duration-slow); }
.product-card:hover .product-img { transform: scale(1.04); }
.product-badge { position: absolute; top: 12px; left: 12px; padding: 4px 14px; border-radius: var(--radius-full); font-family: var(--font-heading); font-size: var(--text-xs); font-weight: 700; color: white; }
.badge-amber { background: var(--color-amber); color: var(--color-text-dark); }
.badge-saffron { background: var(--color-saffron); }
.badge-green { background: var(--color-green-mid); }
.product-info { padding: var(--space-lg); }
.product-name { font-size: var(--text-lg); font-weight: 700; margin-bottom: 2px; }
.product-name-hi { font-size: var(--text-sm); color: var(--color-text-light); margin-bottom: var(--space-sm); }
.product-desc { font-size: var(--text-sm); color: var(--color-text-medium); line-height: var(--leading-relaxed); margin-bottom: var(--space-lg); }
.product-actions { display: flex; gap: var(--space-sm); }
.btn-sm { padding: 8px 20px; font-size: var(--text-sm); }

.steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl); }
.step-card { padding: var(--space-xl); text-align: center; }
.step-number { display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 50%; background: var(--color-green-mid); color: white; font-family: var(--font-heading); font-size: var(--text-xl); font-weight: 800; margin-bottom: var(--space-md); }
.step-title { font-size: var(--text-lg); font-weight: 700; margin-bottom: var(--space-sm); }
.step-desc { font-size: var(--text-sm); color: var(--color-text-light); line-height: var(--leading-relaxed); }

.testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl); }
.testimonial-card { padding: var(--space-xl); }
.testimonial-text { font-size: var(--text-base); font-style: italic; color: var(--color-text-medium); line-height: var(--leading-relaxed); margin-bottom: var(--space-lg); }
.testimonial-author { display: flex; align-items: center; gap: var(--space-md); }
.testimonial-avatar { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; }
.testimonial-location { display: block; font-size: var(--text-sm); color: var(--color-text-light); }

.awards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl); }
.award-card { padding: var(--space-xl); text-align: center; }
.award-icon { font-size: 2.5rem; display: block; margin-bottom: var(--space-md); }
.award-title { font-size: var(--text-base); font-weight: 700; margin-bottom: var(--space-sm); }
.award-desc { font-size: var(--text-sm); color: var(--color-text-light); line-height: var(--leading-relaxed); }

@media (max-width: 900px) {
  .why-grid, .steps-grid, .testimonials-grid, .awards-grid { grid-template-columns: 1fr; }
  .products-grid { grid-template-columns: 1fr; }
  .hero { min-height: 70vh; }
}
</style>
