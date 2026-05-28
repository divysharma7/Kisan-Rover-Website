<template>
  <div class="about">
    <PageBanner tag="किसान रोवर" title="About Us" subtitle="हमारे बारे में — Transforming Indian Agriculture Since 2019" />

    <!-- About Intro -->
    <section class="section">
      <div class="container about-intro">
        <div class="about-img-wrap">
          <img src="/1774065095403.webp" alt="Kisan Rover in action" class="about-img" />
          <div class="about-badge about-badge-top">500+ Farmers Empowered</div>
          <div class="about-badge about-badge-bottom">Since 2019</div>
        </div>
        <div class="about-content">
          <SectionHeading tag="हमारी कहानी" title="From Vision to Reality" subtitle="भारतीय किसानों के लिए, भारत में बनाया गया" />
          <p class="about-text">Kisan Rover was born from a simple observation — small Indian farmers needed affordable, sustainable alternatives to traditional farming equipment. Our founder, Ramdhan Lodha, grew up watching farmers struggle with outdated methods and rising fuel costs.</p>
          <p class="about-text">Today, we build solar + battery powered agricultural machines that serve 500+ farmers across 25+ villages in North India, helping them save thousands on fuel while increasing productivity.</p>
          <ul class="about-features">
            <li>Solar + Battery powered — zero fuel costs</li>
            <li>6-in-1 multipurpose functions in one machine</li>
            <li>Budget-friendly for small farms under 5 acres</li>
            <li>5+ National Awards for innovation in agri-tech</li>
            <li>Serving 25+ villages across North India</li>
          </ul>
          <div class="about-actions">
            <RouterLink to="/products" class="btn btn-primary">देखें Products</RouterLink>
            <RouterLink to="/contact" class="btn btn-outline">Contact Us</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="section" style="background: var(--color-bg-cream);">
      <div class="container">
        <SectionHeading tag="Mission & Vision" title="What Drives Us" :center="true" />
        <div class="mv-grid">
          <div class="mv-card card" v-for="item in mvCards" :key="item.title">
            <span class="mv-icon">{{ item.icon }}</span>
            <h3 class="mv-title">{{ item.title }}</h3>
            <p class="mv-desc">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Journey Timeline -->
    <section class="section">
      <div class="container timeline-wrap">
        <SectionHeading tag="Our Journey" title="The Kisan Rover Story" />
        <div class="timeline">
          <div v-for="event in timeline" :key="event.year" class="timeline-item">
            <span class="timeline-year">{{ event.year }}</span>
            <div class="timeline-content">
              <h4>{{ event.title }}</h4>
              <p>{{ event.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Founder -->
    <section class="section" style="background: var(--color-bg-cream);">
      <div class="container founder-wrap">
        <div class="founder-img-wrap">
          <img src="/20260315_133733.webp" alt="Ramdhan Lodha" class="founder-img" />
          <div class="founder-overlay">
            <strong>Ramdhan Lodha</strong>
            <span>Founder & CEO</span>
          </div>
        </div>
        <div class="founder-content">
          <SectionHeading tag="Founder" title="Ramdhan Lodha" subtitle="Jhalawar, Rajasthan • Mewar University" />
          <p class="about-text">A passionate innovator from rural Rajasthan, Ramdhan Lodha founded Kisan Rover with a mission to revolutionize Indian agriculture. Growing up on a farm, he witnessed firsthand the challenges faced by small farmers.</p>
          <p class="about-text">His journey from concept to 500+ farmers and multiple national awards demonstrates the power of grassroots innovation in solving real problems.</p>
          <blockquote class="founder-quote">"Necessity is the mother of invention. When I saw my fellow farmers struggling, I knew technology could help them."</blockquote>
          <div class="founder-awards">
            <div class="founder-award">🏆 ASME ISHOW 2025 / $30K Winner</div>
            <div class="founder-award">📱 Samsung SolveForTomorrow / Final 10</div>
            <div class="founder-award">🏅 The Hindu / Young Achiever 2024</div>
            <div class="founder-award">🌿 GreenInnovation / 2nd Runner Up</div>
          </div>
          <div class="about-actions">
            <RouterLink to="/awards" class="btn btn-primary">View All Awards</RouterLink>
            <a :href="contactInfo.whatsappUrl" target="_blank" class="btn btn-whatsapp">WhatsApp Ramdhan</a>
          </div>
        </div>
      </div>
    </section>

    <CTASection />
  </div>
</template>

<script setup>
import PageBanner from '@/components/common/PageBanner.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import CTASection from '@/components/common/CTASection.vue'
import { contactInfo } from '@/data/navigation'

const mvCards = [
  { icon: '🎯', title: 'Our Mission', description: 'To empower every small Indian farmer with affordable, solar-powered technology that eliminates fuel costs and maximizes productivity.' },
  { icon: '👁', title: 'Our Vision', description: 'A future where no Indian farmer depends on fossil fuels — where clean energy and smart machines are accessible to every village.' },
  { icon: '💡', title: 'Our Values', description: 'Innovation rooted in empathy. We build FROM the farm, FOR the farm. Affordability, sustainability, and farmer-first design guide everything we do.' },
]

const timeline = [
  { year: '2019', title: 'The Spark', description: 'Ramdhan Lodha identifies the need for affordable electric farming equipment in rural Rajasthan.' },
  { year: '2020', title: 'First Prototype', description: 'Built the first working prototype of the Agricultural Robotic Bull in a small workshop.' },
  { year: '2022', title: 'Product Launch & Awards', description: 'Launched commercially and received first national recognition for agri-tech innovation.' },
  { year: '2024', title: '500+ Farmers, 25 Villages', description: 'Scaled to serve 500+ farmers across 25+ villages. Won ASME ISHOW, Samsung SolveForTomorrow, and more.' },
]
</script>

<style scoped>
.about-intro { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3xl); align-items: center; }
.about-img-wrap { position: relative; border-radius: var(--radius-lg); overflow: hidden; }
.about-img { width: 100%; height: 400px; object-fit: cover; }
.about-badge { position: absolute; background: white; padding: 8px 16px; border-radius: var(--radius-sm); font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 700; color: var(--color-green-dark); box-shadow: var(--shadow-md); }
.about-badge-top { top: 16px; left: 16px; }
.about-badge-bottom { bottom: 16px; right: 16px; }
.about-text { font-size: var(--text-base); color: var(--color-text-medium); line-height: var(--leading-relaxed); margin-bottom: var(--space-md); }
.about-features { list-style: none; padding: 0; margin: 0 0 var(--space-xl); }
.about-features li { padding: 6px 0; padding-left: 24px; position: relative; font-size: var(--text-sm); color: var(--color-text-medium); }
.about-features li::before { content: '✓'; position: absolute; left: 0; color: var(--color-green-mid); font-weight: 700; }
.about-actions { display: flex; gap: var(--space-md); flex-wrap: wrap; }

.mv-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl); }
.mv-card { padding: var(--space-xl); text-align: center; }
.mv-icon { font-size: 2.5rem; display: block; margin-bottom: var(--space-md); }
.mv-title { font-size: var(--text-lg); font-weight: 700; margin-bottom: var(--space-sm); }
.mv-desc { font-size: var(--text-sm); color: var(--color-text-light); line-height: var(--leading-relaxed); }

.timeline { display: flex; flex-direction: column; gap: var(--space-xl); max-width: 600px; }
.timeline-item { display: flex; gap: var(--space-lg); }
.timeline-year { font-family: var(--font-heading); font-size: var(--text-xl); font-weight: 800; color: var(--color-green-mid); min-width: 60px; }
.timeline-content h4 { font-size: var(--text-base); font-weight: 700; margin-bottom: 4px; }
.timeline-content p { font-size: var(--text-sm); color: var(--color-text-light); line-height: var(--leading-relaxed); }

.founder-wrap { display: grid; grid-template-columns: 1fr 1.2fr; gap: var(--space-3xl); align-items: start; }
.founder-img-wrap { position: relative; border-radius: var(--radius-lg); overflow: hidden; }
.founder-img { width: 100%; height: 500px; object-fit: cover; }
.founder-overlay { position: absolute; bottom: 0; left: 0; right: 0; padding: var(--space-lg); background: linear-gradient(transparent, rgba(0,0,0,.7)); color: white; }
.founder-overlay strong { display: block; font-size: var(--text-xl); }
.founder-overlay span { font-size: var(--text-sm); color: rgba(255,255,255,.8); }
.founder-quote { font-style: italic; font-size: var(--text-lg); color: var(--color-green-dark); border-left: 4px solid var(--color-green-mid); padding-left: var(--space-lg); margin: var(--space-xl) 0; }
.founder-awards { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-sm); margin-bottom: var(--space-xl); }
.founder-award { font-size: var(--text-sm); padding: 8px 12px; background: white; border-radius: var(--radius-sm); border: 1px solid var(--color-border-light); }

@media (max-width: 900px) {
  .about-intro, .founder-wrap { grid-template-columns: 1fr; }
  .mv-grid { grid-template-columns: 1fr; }
  .founder-awards { grid-template-columns: 1fr; }
}
</style>
