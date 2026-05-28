<template>
  <div class="awards-page">
    <PageBanner tag="पुरस्कार एवं उपलब्धियाँ" title="Awards & Recognition" subtitle="राष्ट्रीय एवं अंतर्राष्ट्रीय मान्यता — Real Awards, Real Impact" />

    <!-- Stats Bar -->
    <section class="awards-stats">
      <div class="container stats-grid">
        <div v-for="s in awardStats" :key="s.label" class="stat-item">
          <div class="stat-num">{{ s.value }}</div>
          <div class="stat-lbl">{{ s.label }}</div>
        </div>
      </div>
    </section>

    <!-- Awards Section -->
    <section class="awards-main">
      <div class="container">
        <div class="section-header">
          <span class="atag">हमारी उपलब्धियाँ</span>
          <h2 class="ah">Our Awards &amp; Honours</h2>
          <p class="asub">Every award is proof that innovation for Indian farmers is recognized at the highest levels — national and global.</p>
        </div>
        <div class="divider-deco">
          <div class="dline left"></div>
          <svg width="40" height="20" viewBox="0 0 80 32" fill="none"><ellipse cx="10" cy="16" rx="6" ry="9" fill="#f0a500" opacity=".7" transform="rotate(-30 10 16)"/><ellipse cx="22" cy="10" rx="6" ry="9" fill="#f0a500" opacity=".8" transform="rotate(-15 22 10)"/><ellipse cx="34" cy="8" rx="6" ry="9" fill="#f0a500" transform="rotate(0 34 8)"/><ellipse cx="46" cy="10" rx="6" ry="9" fill="#f0a500" opacity=".8" transform="rotate(15 46 10)"/><ellipse cx="58" cy="16" rx="6" ry="9" fill="#f0a500" opacity=".7" transform="rotate(30 58 16)"/><line x1="34" y1="17" x2="34" y2="32" stroke="#f0a500" stroke-width="1.5"/></svg>
          <div class="dline right"></div>
        </div>

        <!-- Featured: ASME ISHOW -->
        <div class="featured-award">
          <div class="feat-img">
            <img src="/6_20260526_003013_0005.webp" alt="ASME ISHOW 2025 Award Ceremony" />
          </div>
          <div class="feat-body">
            <span class="feat-badge">🏆 International Award</span>
            <h2 class="feat-title">ASME ISHOW India 2025 Winner</h2>
            <div class="feat-org">American Society of Mechanical Engineers (ASME) — India Ventures</div>
            <p class="feat-desc">Kisan Rover — Solar-Powered Agricultural Robotic Bull — was selected as one of 3 winners from 7 shortlisted Indian ventures. We received <strong>$30,000 in grant funding</strong>, design &amp; engineering support, and access to ASME's global innovation network.</p>
            <div class="feat-tags">
              <span class="ftag">April 2025</span>
              <span class="ftag hl">$30,000 Grant</span>
              <span class="ftag">Hyderabad, India</span>
            </div>
          </div>
        </div>

        <!-- Award Cards Grid -->
        <div class="awards-grid">
          <div v-for="a in awardsData" :key="a.title" class="award-card">
            <div class="award-img">
              <img :src="a.image" :alt="a.title" loading="lazy" />
              <span class="award-card-badge" :style="{ background: a.badgeColor }">{{ a.badge }}</span>
            </div>
            <div class="award-body">
              <span class="award-tag" :style="{ color: a.badgeColor }">{{ a.org }}</span>
              <h3 class="award-title">{{ a.title }}</h3>
              <p class="award-org-sub">{{ a.orgFull }}</p>
              <p class="award-desc">{{ a.description }}</p>
            </div>
            <div class="award-footer">
              <span class="award-year" :style="{ color: a.badgeColor }">{{ a.year }}</span>
              <span class="award-stat">{{ a.stat }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Media Coverage -->
    <section class="media-section">
      <div class="container">
        <div class="section-header">
          <span class="atag">मीडिया कवरेज</span>
          <h2 class="ah">Featured In National Media</h2>
          <p class="asub">From The Hindu to India Today — Kisan Rover's story has been covered by India's most respected publications.</p>
        </div>
        <div class="divider-deco">
          <div class="dline left"></div>
          <svg width="40" height="20" viewBox="0 0 80 32" fill="none"><ellipse cx="10" cy="16" rx="6" ry="9" fill="#f0a500" opacity=".7" transform="rotate(-30 10 16)"/><ellipse cx="22" cy="10" rx="6" ry="9" fill="#f0a500" opacity=".8" transform="rotate(-15 22 10)"/><ellipse cx="34" cy="8" rx="6" ry="9" fill="#f0a500" transform="rotate(0 34 8)"/><ellipse cx="46" cy="10" rx="6" ry="9" fill="#f0a500" opacity=".8" transform="rotate(15 46 10)"/><ellipse cx="58" cy="16" rx="6" ry="9" fill="#f0a500" opacity=".7" transform="rotate(30 58 16)"/><line x1="34" y1="17" x2="34" y2="32" stroke="#f0a500" stroke-width="1.5"/></svg>
          <div class="dline right"></div>
        </div>
        <div class="media-grid">
          <div v-for="m in mediaData" :key="m.title" class="media-card">
            <div class="media-img"><img :src="m.image" :alt="m.source" loading="lazy" /></div>
            <div class="media-body">
              <div class="media-source" :style="{ color: m.color }">{{ m.source }}</div>
              <div class="media-title">{{ m.title }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CTASection />
  </div>
</template>

<script setup>
import PageBanner from '@/components/common/PageBanner.vue'
import CTASection from '@/components/common/CTASection.vue'

const awardStats = [
  { value: '$30K', label: 'ASME ISHOW Grant Won' },
  { value: '₹1L+', label: 'Prize Money Received' },
  { value: '10+', label: 'National Awards & Recognitions' },
  { value: '1M+', label: 'Samsung Newsroom Views' },
]

const awardsData = [
  {
    title: 'Samsung #SolveForTomorrow 2024 — Final 10 Teams',
    org: 'Samsung India',
    orgFull: 'Samsung India & Samsung Newsroom IN — Youth Track',
    badge: 'National',
    badgeColor: '#1428a0',
    image: '/11_20260526_003013_0010.webp',
    description: "Selected among the Top 10 finalists in Samsung's national innovation challenge. Featured on Samsung Newsroom with 537K+ views and 1M+ video views.",
    year: '2024',
    stat: '537K+ Twitter Views',
  },
  {
    title: 'Indian Silicon Valley Challenge — Special Mention + ₹1 Lakh',
    org: 'The Hindu \u2022 India Today',
    orgFull: 'Scaler School of Technology — Bengaluru, Karnataka',
    badge: 'The Hindu',
    badgeColor: '#e8001d',
    image: '/3_20260526_003013_0002.webp',
    description: 'Ramdhan Lodha won a Special Mention and ₹1 lakh cash prize competing against 18,000+ students from across India. Featured as "Young Achiever" in The Hindu.',
    year: 'Nov 2023',
    stat: '₹1 Lakh Prize',
  },
  {
    title: 'GreenInnovation Energy Challenge 2025 — 2nd Runner Up',
    org: 'earthON + SwitchON Foundation',
    orgFull: 'earthON Foundation USA, SwitchON Foundation India, NGIN — New Delhi',
    badge: 'Runner Up',
    badgeColor: '#2d7a4a',
    image: '/15_20260526_003014_0014.webp',
    description: 'Awarded 2nd Runner Up at the prestigious GreenInnovation Energy Challenge held at India Habitat Centre, New Delhi.',
    year: 'March 2025',
    stat: 'New Delhi',
  },
  {
    title: 'Mercedes-Benz CSR 2024-25 Launchpad Program',
    org: 'Mercedes-Benz + T-Hub',
    orgFull: 'MBRDI (Mercedes-Benz R&D India) + T-Hub Hyderabad — Climate Tech Launchpad',
    badge: 'Selected',
    badgeColor: '#111',
    image: '/8_20260526_003013_0007.webp',
    description: 'Selected among 11 teams from 960 applications. Developed and tested the solar-electric hybrid agricultural machine with mentorship from MBRDI and T-Hub.',
    year: '2024-25',
    stat: 'Hyderabad',
  },
  {
    title: 'The Better India National Feature Story',
    org: 'The Better India',
    orgFull: "The Better India — India's largest solutions media platform",
    badge: 'Featured',
    badgeColor: '#2e4057',
    image: '/5_20260526_003013_0004.webp',
    description: '"Farmer\'s Son Designs Solar Weed Killer To Ease Backbreaking Manual Work on Fields" — Featured on Instagram with 2,189 likes and viral LinkedIn coverage.',
    year: 'May 2024',
    stat: '2,189 Likes',
  },
  {
    title: 'Seeds of Change — Eco Champions Programme',
    org: 'earthON + SwitchON',
    orgFull: 'EarthON Foundation USA, SwitchON Foundation India — Greenovation Challenges',
    badge: 'Eco Champion',
    badgeColor: '#e07b00',
    image: '/16_20260526_003014_0015.webp',
    description: 'Featured as an Eco Champion. Leverages solar energy for autonomous agricultural machines, enabling multi-functional precision farming.',
    year: '2025',
    stat: 'Global Recognition',
  },
]

const mediaData = [
  { image: '/3_20260526_003013_0002.webp', source: 'The Hindu', color: '#e8001d', title: 'Young Achiever: Weeding out farmer difficulties — Ramdhan Lodha' },
  { image: '/4_20260526_003013_0003.webp', source: 'India Today', color: '#e8001d', title: "Rajasthan farmer's son creates solar weed killer for safer farming" },
  { image: '/9_20260526_003013_0008.webp', source: 'Krishi Jagran', color: '#2e7d32', title: '18-Year-Old Set to Transform Small-Scale Farming with Solar-Powered Machine' },
  { image: '/7_20260526_003013_0006.webp', source: 'Deccan Chronicle', color: '#1b2a4a', title: 'Three Indian Startups Win Big at ASME ISHOW India 2025 in Hyderabad' },
  { image: '/12_20260526_003013_0011.webp', source: 'CNBC-TV18', color: '#e8001d', title: 'Samsung #SolveForTomorrow Finals — Youth Track, Ramdhan Lodha' },
  { image: '/13_20260526_003014_0012.webp', source: 'Hindi Print Media', color: '#ff6600', title: 'राजस्थान के 18 वर्षीय छात्र ने सौर ऊर्जा से खरपतवार नाशक बनाया' },
  { image: '/14_20260526_003014_0013.webp', source: 'Patrika & Mewar Halchal', color: '#ff6600', title: 'बिना पेट्रोल और डीजल के चलेगी मशीन — Mewar University' },
  { image: '/10_20260526_003013_0009.webp', source: 'Social Media', color: '#c0186a', title: 'Viral on Instagram, StartupG, Inside Update, North Eastern Chronicle & more' },
]
</script>

<style scoped>
.awards-stats { background: linear-gradient(135deg, #174f24, #2a7a42); padding: 52px 0; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; text-align: center; }
.stat-num { font-family: var(--font-heading); font-size: clamp(32px, 4vw, 50px); font-weight: 900; color: #ffd166; line-height: 1; }
.stat-lbl { font-size: 13px; color: rgba(255,255,255,.72); margin-top: 8px; }

.section-header { text-align: center; margin-bottom: 4px; }
.atag { display: inline-block; background: rgba(23,79,36,.1); color: #174f24; font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; padding: 5px 16px; border-radius: 100px; margin-bottom: 14px; font-family: var(--font-heading); }
.ah { font-size: clamp(26px, 3.5vw, 42px); margin-bottom: 12px; }
.asub { font-size: 16px; color: #6b6b6b; max-width: 600px; line-height: 1.75; margin: 0 auto; }

.divider-deco { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 14px 0 44px; }
.dline { height: 1px; width: 60px; }
.dline.left { background: linear-gradient(to right, transparent, #f0a500); }
.dline.right { background: linear-gradient(to left, transparent, #f0a500); }

.awards-main { background: #faf5ea; padding: 88px 0; }

.featured-award { background: #1e3d5c; border-radius: 24px; overflow: hidden; display: grid; grid-template-columns: 1fr 1fr; margin-bottom: 28px; }
.feat-img { height: 380px; overflow: hidden; }
.feat-img img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
.feat-body { padding: 40px 36px; display: flex; flex-direction: column; justify-content: center; }
.feat-badge { display: inline-flex; align-items: center; gap: 6px; background: #f0a500; color: #fff; font-size: 10px; font-weight: 800; padding: 4px 13px; border-radius: 100px; margin-bottom: 18px; font-family: var(--font-heading); letter-spacing: .08em; text-transform: uppercase; width: fit-content; }
.feat-title { color: #fff; font-size: clamp(20px, 2.5vw, 28px); margin-bottom: 8px; line-height: 1.2; }
.feat-org { color: #ffd166; font-size: 13px; font-weight: 700; font-family: var(--font-heading); margin-bottom: 14px; }
.feat-desc { color: rgba(255,255,255,.82); font-size: 14px; line-height: 1.75; margin-bottom: 20px; }
.feat-desc strong { color: #ffd166; }
.feat-tags { display: flex; gap: 10px; flex-wrap: wrap; }
.ftag { background: rgba(255,255,255,.15); color: #fff; padding: 6px 14px; border-radius: 100px; font-size: 12px; font-weight: 600; font-family: var(--font-heading); }
.ftag.hl { background: rgba(240,165,0,.25); color: #ffd166; }

.awards-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.award-card { background: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,.07); transition: all .35s; }
.award-card:hover { transform: translateY(-5px); box-shadow: 0 20px 60px rgba(0,0,0,.14); }
.award-img { height: 220px; overflow: hidden; position: relative; }
.award-img img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform .5s; }
.award-card:hover .award-img img { transform: scale(1.04); }
.award-card-badge { position: absolute; top: 12px; left: 12px; padding: 4px 12px; border-radius: 100px; font-size: 10px; font-weight: 800; letter-spacing: .07em; text-transform: uppercase; font-family: var(--font-heading); color: #fff; }
.award-body { padding: 22px 24px; }
.award-tag { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; font-family: var(--font-heading); margin-bottom: 8px; display: block; }
.award-title { font-family: var(--font-heading); font-size: 17px; font-weight: 800; color: #1a1a1a; margin-bottom: 6px; line-height: 1.3; }
.award-org-sub { font-size: 13px; color: #6b6b6b; margin-bottom: 10px; line-height: 1.5; }
.award-desc { font-size: 13px; color: #3d3d3d; line-height: 1.7; }
.award-footer { border-top: 1px solid #f0ead0; padding: 14px 24px; display: flex; align-items: center; justify-content: space-between; }
.award-year { font-size: 12px; font-weight: 700; font-family: var(--font-heading); }
.award-stat { font-size: 11px; color: #6b6b6b; }

.media-section { background: #fff; padding: 60px 0 88px; }
.media-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.media-card { background: #fff; border-radius: 16px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,.07); transition: all .3s; }
.media-card:hover { transform: translateY(-4px); box-shadow: 0 10px 30px rgba(0,0,0,.12); }
.media-img { height: 180px; overflow: hidden; }
.media-img img { width: 100%; height: 100%; object-fit: cover; object-position: top; transition: transform .4s; }
.media-card:hover .media-img img { transform: scale(1.05); }
.media-body { padding: 16px 18px; }
.media-source { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; font-family: var(--font-heading); margin-bottom: 6px; }
.media-title { font-size: 13px; font-weight: 700; color: #1a1a1a; line-height: 1.4; }

@media (max-width: 900px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .featured-award { grid-template-columns: 1fr; }
  .feat-img { height: 220px; }
  .feat-body { padding: 24px 20px; }
  .awards-grid { grid-template-columns: 1fr; }
  .media-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .media-grid { grid-template-columns: 1fr; }
  .award-img { height: 180px; }
}
</style>
