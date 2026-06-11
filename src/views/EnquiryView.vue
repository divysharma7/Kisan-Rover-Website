<template>
  <div class="enquiry-page">
    <PageBanner tag="मुफ्त जानकारी लें" title="Free Enquiry" subtitle="अपनी खेती के लिए सही machine चुनें — हम आपकी मदद करेंगे" />

    <section class="section">
      <div class="container enquiry-grid">
        <!-- Form -->
        <div class="enquiry-form-wrap">
          <h2 class="form-title">Get a Free Consultation</h2>
          <p class="form-subtitle">मुफ्त में जानकारी पाएं — Fill the form and our team will contact you with the best machine for your farm.</p>

          <form v-if="!submitted" class="enquiry-form" @submit.prevent="handleSubmit">
            <div class="form-group">
              <label for="name">Full Name / पूरा नाम *</label>
              <input id="name" v-model="form.name" type="text" required placeholder="आपका नाम" />
            </div>
            <div class="form-group">
              <label for="phone">Mobile No. / मोबाइल नंबर *</label>
              <input id="phone" v-model="form.phone" type="tel" required placeholder="+91 XXXXX XXXXX" />
            </div>
            <div class="form-group">
              <label for="state">State / राज्य</label>
              <select id="state" v-model="form.state">
                <option value="">Select State</option>
                <option v-for="s in states" :key="s">{{ s }}</option>
              </select>
            </div>
            <div class="form-group">
              <label for="district">District / जिला</label>
              <input id="district" v-model="form.district" type="text" placeholder="Your district" />
            </div>
            <div class="form-group">
              <label for="village">Village / गाँव (optional)</label>
              <input id="village" v-model="form.village" type="text" placeholder="Your village" />
            </div>
            <div class="form-group">
              <label for="farmSize">Farm Size / खेत का आकार</label>
              <select id="farmSize" v-model="form.farmSize">
                <option value="">Select Size</option>
                <option v-for="s in farmSizes" :key="s">{{ s }}</option>
              </select>
            </div>
            <div class="form-group">
              <label for="product">Product Interest / कौनसी machine?</label>
              <select id="product" v-model="form.product">
                <option value="">Select Product</option>
                <option>Agricultural Robotic Bull</option>
                <option>Multifunctional Rover</option>
                <option>Agriculture Tiller</option>
                <option>Agriculture Sprayer</option>
                <option>Not Sure — Need Guidance</option>
              </select>
            </div>
            <div class="form-group">
              <label for="crop">Crop Type / फसल का प्रकार</label>
              <select id="crop" v-model="form.crop">
                <option value="">Select Crop</option>
                <option v-for="c in crops" :key="c">{{ c }}</option>
              </select>
            </div>
            <div class="form-group">
              <label for="source">How did you hear about us?</label>
              <select id="source" v-model="form.source">
                <option value="">Select</option>
                <option v-for="s in sources" :key="s">{{ s }}</option>
              </select>
            </div>
            <div class="form-group full">
              <label for="message">Message / संदेश (optional)</label>
              <textarea id="message" v-model="form.message" rows="3" placeholder="कोई भी सवाल या जानकारी..."></textarea>
            </div>
            <div class="form-actions full">
              <button type="submit" class="btn btn-primary" style="width:100%;">Submit Enquiry</button>
              <a :href="contactInfo.whatsappUrl" target="_blank" class="btn btn-whatsapp" style="width:100%;" @click="track('click:whatsapp', { location: 'enquiry_form' })">WhatsApp पर Direct Message</a>
            </div>
          </form>

          <div v-else class="form-success">
            <span class="success-icon">✅</span>
            <h3>Enquiry Received!</h3>
            <p>बहुत अच्छा! हम 24 घंटे में आपसे संपर्क करेंगे</p>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="enquiry-sidebar">
          <div class="sidebar-call">
            <span style="font-size:1.5rem;">📞</span>
            <h3>Prefer to Call?</h3>
            <p>Mon-Sat, 9 AM - 6 PM</p>
            <a :href="'tel:' + contactInfo.phone" class="sidebar-phone">{{ contactInfo.phone }}</a>
            <a :href="contactInfo.whatsappUrl" target="_blank" class="btn btn-whatsapp" style="width:100%; margin-top: var(--space-md);" @click="track('click:whatsapp', { location: 'enquiry_success' })">WhatsApp</a>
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
import { contactInfo } from '@/data/navigation'
import { useAnalytics } from '@/composables/useAnalytics'

const { track } = useAnalytics()
const submitted = ref(false)
const form = reactive({ name: '', phone: '', state: '', district: '', village: '', farmSize: '', product: '', crop: '', source: '', message: '' })

const states = ['Uttar Pradesh', 'Punjab', 'Haryana', 'Rajasthan', 'Madhya Pradesh', 'Bihar', 'Uttarakhand', 'Other']
const farmSizes = ['Less than 1 acre', '1-3 acres', '3-5 acres', '5-10 acres', 'More than 10 acres']
const crops = ['Wheat / गेहूं', 'Rice / चावल', 'Sugarcane / गन्ना', 'Cotton / कपास', 'Mustard / सरसों', 'Vegetables / सब्जियाँ', 'Other']
const sources = ['WhatsApp', 'YouTube', 'Facebook/Instagram', 'Newspaper/TV', 'Friend/Farmer', 'Other']

// PII-safe payload: never include name, phone, village, district, or message body.
const handleSubmit = () => {
  track('form:enquiry_submit', {
    state: form.state || 'unspecified',
    farm_size: form.farmSize || 'unspecified',
    product: form.product || 'unspecified',
    crop: form.crop || 'unspecified',
    source: form.source || 'unspecified',
    has_message: Boolean(form.message && form.message.trim()),
  })
  submitted.value = true
}

const reasons = [
  { icon: '🆓', title: 'Completely Free', description: 'No cost, no obligation' },
  { icon: '⚡', title: 'Quick Response', description: 'Call within 24 hours' },
  { icon: '🎯', title: 'Personalized Advice', description: 'Based on your crop and farm' },
  { icon: '🤝', title: 'After-Sales Support', description: 'Full training included' },
]
</script>

<style scoped>
.enquiry-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: var(--space-2xl); }
.form-title { font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-sm); }
.form-subtitle { font-size: var(--text-base); color: var(--color-text-light); margin-bottom: var(--space-xl); }

.enquiry-form { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-md); }
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-group.full, .form-actions.full { grid-column: 1 / -1; }
.form-group label { font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 600; color: var(--color-text-medium); }
.form-group input, .form-group select, .form-group textarea { padding: 12px 16px; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-family: var(--font-body); font-size: var(--text-base); transition: border-color var(--duration-fast); }
.form-group input:focus, .form-group select:focus, .form-group textarea:focus { outline: none; border-color: var(--color-green-mid); }
.form-actions { display: flex; flex-direction: column; gap: var(--space-sm); }

.form-success { text-align: center; padding: var(--space-3xl); }
.success-icon { font-size: 3rem; display: block; margin-bottom: var(--space-md); }
.form-success h3 { font-size: var(--text-2xl); margin-bottom: var(--space-sm); }
.form-success p { color: var(--color-text-light); }

.sidebar-call { background: var(--color-green-dark); color: white; padding: var(--space-xl); border-radius: var(--radius-md); margin-bottom: var(--space-xl); text-align: center; }
.sidebar-call h3 { color: white; margin: var(--space-sm) 0; }
.sidebar-call p { font-size: var(--text-sm); color: rgba(255,255,255,.75); margin-bottom: var(--space-md); }
.sidebar-phone { display: block; font-family: var(--font-heading); font-size: var(--text-2xl); font-weight: 800; color: var(--color-amber-light); margin-bottom: var(--space-sm); }

.sidebar-reasons { margin-bottom: var(--space-xl); }
.sidebar-reasons h3 { margin-bottom: var(--space-md); }
.reason-card { display: flex; gap: var(--space-md); margin-bottom: var(--space-md); }
.reason-icon { font-size: 1.5rem; flex-shrink: 0; }
.reason-card strong { font-size: var(--text-sm); display: block; margin-bottom: 2px; }
.reason-card p { font-size: var(--text-xs); color: var(--color-text-light); margin: 0; }

.sidebar-highlight { background: var(--color-bg-cream); border: 2px solid var(--color-amber); border-radius: var(--radius-md); padding: var(--space-lg); text-align: center; font-family: var(--font-heading); font-weight: 700; font-size: var(--text-lg); color: var(--color-green-dark); }

@media (max-width: 900px) {
  .enquiry-grid { grid-template-columns: 1fr; }
  .enquiry-form { grid-template-columns: 1fr; }
}
</style>
