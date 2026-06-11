<template>
  <div class="contact-page">
    <PageBanner tag="संपर्क करें" title="Contact Us" subtitle="हमसे बात करें — We'd love to hear from you" />

    <!-- Contact Cards -->
    <section class="section">
      <div class="container">
        <div class="contact-cards">
          <div class="cc card" v-for="c in contactCards" :key="c.title">
            <span class="cc-icon">{{ c.icon }}</span>
            <h3 class="cc-title">{{ c.title }}</h3>
            <p class="cc-desc">{{ c.description }}</p>
          </div>
        </div>

        <div class="contact-grid">
          <!-- Form -->
          <div class="contact-form-wrap">
            <h2 class="form-title">Send Us a Message</h2>
            <p class="form-subtitle">Fill out the form and we'll get back to you within 24 hours.</p>

            <form v-if="!submitted" class="contact-form" @submit.prevent="handleSubmit">
              <div class="form-group">
                <label for="name">Your Name *</label>
                <input id="name" v-model="form.name" type="text" required placeholder="आपका नाम" />
              </div>
              <div class="form-group">
                <label for="phone">Mobile Number *</label>
                <input id="phone" v-model="form.phone" type="tel" required placeholder="+91 XXXXX XXXXX" />
              </div>
              <div class="form-group">
                <label for="state">Your State</label>
                <select id="state" v-model="form.state">
                  <option value="">Select State</option>
                  <option v-for="s in states" :key="s">{{ s }}</option>
                </select>
              </div>
              <div class="form-group">
                <label for="product">Product Interest</label>
                <select id="product" v-model="form.product">
                  <option value="">Select Product</option>
                  <option>Agricultural Robotic Bull</option>
                  <option>Multifunctional Rover</option>
                  <option>Agriculture Tiller</option>
                  <option>Agriculture Sprayer</option>
                </select>
              </div>
              <div class="form-group full">
                <label for="message">Message</label>
                <textarea id="message" v-model="form.message" rows="4" placeholder="अपना संदेश लिखें..."></textarea>
              </div>
              <div class="form-actions">
                <button type="submit" class="btn btn-primary">Send Message</button>
                <a :href="contactInfo.whatsappUrl" target="_blank" class="btn btn-whatsapp" @click="track('click:whatsapp', { location: 'contact_form' })">WhatsApp पर Message करें</a>
              </div>
            </form>

            <div v-else class="form-success">
              <span class="success-icon">✅</span>
              <h3>Message Sent!</h3>
              <p>हम जल्द आपसे संपर्क करेंगे</p>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="contact-sidebar">
            <div class="sidebar-call">
              <h3>Call Us Directly</h3>
              <p>हमारी team सुबह 9 बजे से शाम 6 बजे तक available है</p>
              <a :href="'tel:' + contactInfo.phone" class="sidebar-phone" @click="track('click:phone', { location: 'contact_sidebar' })">{{ contactInfo.phone }}</a>
              <a :href="contactInfo.whatsappUrl" target="_blank" class="btn btn-whatsapp" style="width: 100%; margin-top: var(--space-md);" @click="track('click:whatsapp', { location: 'contact_sidebar' })">WhatsApp</a>
            </div>

            <div class="sidebar-reasons">
              <h3>Why Fill This Form?</h3>
              <div v-for="r in reasons" :key="r.title" class="reason-card">
                <span class="reason-icon">{{ r.icon }}</span>
                <div>
                  <strong>{{ r.title }}</strong>
                  <p>{{ r.description }}</p>
                </div>
              </div>
            </div>

            <div class="sidebar-highlight">500+ Farmers Already Enquired</div>

            <div class="sidebar-areas">
              <h4>Service Areas</h4>
              <ul>
                <li v-for="area in serviceAreas" :key="area">{{ area }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CTASection />
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import PageBanner from '@/components/common/PageBanner.vue'
import CTASection from '@/components/common/CTASection.vue'
import { contactInfo, footerLinks } from '@/data/navigation'
import { useAnalytics } from '@/composables/useAnalytics'

const { track } = useAnalytics()
const serviceAreas = footerLinks.serviceAreas
const submitted = ref(false)
const form = reactive({ name: '', phone: '', state: '', product: '', message: '' })
const states = ['Uttar Pradesh', 'Punjab', 'Haryana', 'Rajasthan', 'Madhya Pradesh', 'Bihar', 'Uttarakhand', 'Other']

// PII-safe payload: never include name, phone, or message body.
const handleSubmit = () => {
  track('form:contact_submit', {
    state: form.state || 'unspecified',
    product: form.product || 'unspecified',
    has_message: Boolean(form.message && form.message.trim()),
  })
  submitted.value = true
}

const contactCards = [
  { icon: '📞', title: 'Call Us Now', description: '+91 98298 57728' },
  { icon: '💬', title: 'WhatsApp Us', description: 'Chat with us anytime on WhatsApp' },
  { icon: '✉️', title: 'Email Us', description: 'info@kisanrover.com' },
  { icon: '📍', title: 'Our Area', description: 'North India — 25+ Villages Served' },
]

const reasons = [
  { icon: '🆓', title: 'Completely Free', description: 'No cost, no obligation consultation' },
  { icon: '⚡', title: 'Quick Response', description: 'Our team calls within 24 hours' },
  { icon: '🎯', title: 'Personalized Advice', description: 'We recommend based on your crop and farm' },
  { icon: '🤝', title: 'After-Sales Support', description: 'Full training and ongoing support' },
]
</script>

<style scoped>
.contact-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-lg); margin-bottom: var(--space-2xl); }
.cc { padding: var(--space-lg); text-align: center; }
.cc-icon { font-size: 2rem; display: block; margin-bottom: var(--space-sm); }
.cc-title { font-size: var(--text-base); font-weight: 700; margin-bottom: 4px; }
.cc-desc { font-size: var(--text-sm); color: var(--color-text-light); }

.contact-grid { display: grid; grid-template-columns: 1.3fr 1fr; gap: var(--space-2xl); }
.form-title { font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-sm); }
.form-subtitle { font-size: var(--text-base); color: var(--color-text-light); margin-bottom: var(--space-xl); }

.contact-form { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md); }
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-group.full { grid-column: 1 / -1; }
.form-group label { font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 600; color: var(--color-text-medium); }
.form-group input, .form-group select, .form-group textarea { padding: 12px 16px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-family: var(--font-body); font-size: var(--text-base); transition: border-color var(--duration-fast); }
.form-group input:focus, .form-group select:focus, .form-group textarea:focus { outline: none; border-color: var(--color-green-mid); }
.form-actions { grid-column: 1 / -1; display: flex; gap: var(--space-md); }

.form-success { text-align: center; padding: var(--space-3xl); }
.success-icon { font-size: 3rem; display: block; margin-bottom: var(--space-md); }
.form-success h3 { font-size: var(--text-2xl); margin-bottom: var(--space-sm); }
.form-success p { color: var(--color-text-light); }

.sidebar-call { background: var(--color-green-dark); color: white; padding: var(--space-xl); border-radius: var(--radius-md); margin-bottom: var(--space-xl); }
.sidebar-call h3 { color: white; margin-bottom: var(--space-sm); }
.sidebar-call p { font-size: var(--text-sm); color: rgba(255,255,255,.75); margin-bottom: var(--space-md); }
.sidebar-phone { display: block; font-family: var(--font-heading); font-size: var(--text-2xl); font-weight: 800; color: var(--color-amber-light); }

.sidebar-reasons h3 { margin-bottom: var(--space-md); }
.reason-card { display: flex; gap: var(--space-md); margin-bottom: var(--space-md); }
.reason-icon { font-size: 1.5rem; flex-shrink: 0; }
.reason-card strong { font-size: var(--text-sm); display: block; margin-bottom: 2px; }
.reason-card p { font-size: var(--text-xs); color: var(--color-text-light); margin: 0; }

.sidebar-highlight { background: var(--color-bg-cream); border: 2px solid var(--color-amber); border-radius: var(--radius-md); padding: var(--space-lg); text-align: center; font-family: var(--font-heading); font-weight: 700; font-size: var(--text-lg); color: var(--color-green-dark); margin: var(--space-xl) 0; }

.sidebar-areas h4 { margin-bottom: var(--space-sm); }
.sidebar-areas ul { list-style: none; padding: 0; }
.sidebar-areas li { padding: 4px 0; font-size: var(--text-sm); color: var(--color-text-medium); padding-left: 16px; position: relative; }
.sidebar-areas li::before { content: '•'; position: absolute; left: 0; color: var(--color-green-mid); }

@media (max-width: 900px) {
  .contact-cards { grid-template-columns: repeat(2, 1fr); }
  .contact-grid { grid-template-columns: 1fr; }
  .contact-form { grid-template-columns: 1fr; }
}
@media (max-width: 480px) { .contact-cards { grid-template-columns: 1fr; } }
</style>
