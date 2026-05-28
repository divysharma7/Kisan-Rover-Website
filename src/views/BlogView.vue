<template>
  <div class="blog-page">
    <PageBanner tag="खेती की जानकारी" title="Blog & News" subtitle="खेती की नई जानकारी — Stay updated with the latest agri-tech trends" />

    <section class="section">
      <div class="container">
        <div class="blog-filters">
          <button v-for="cat in categories" :key="cat" class="filter-btn" :class="{ active: activeFilter === cat }" @click="activeFilter = cat">{{ cat }}</button>
        </div>

        <!-- Featured -->
        <div v-if="featuredPost && activeFilter === 'All'" class="featured-blog card">
          <div class="featured-blog-img">
            <img src="/Kisan_R.webp" alt="Featured article" />
          </div>
          <div class="featured-blog-content">
            <div class="blog-meta-badges">
              <span class="blog-category-badge">{{ featuredPost.category }}</span>
              <span class="blog-featured-badge">FEATURED</span>
            </div>
            <h2 class="featured-blog-title">{{ featuredPost.title }}</h2>
            <p class="featured-blog-desc">{{ featuredPost.description }}</p>
            <div class="blog-meta">
              <span>{{ featuredPost.author }}</span>
              <span>{{ featuredPost.date }}</span>
              <span>{{ featuredPost.readTime }}</span>
            </div>
          </div>
        </div>

        <!-- Grid -->
        <div class="blog-grid">
          <div v-for="post in filteredPosts" :key="post.id" class="blog-card card">
            <div class="blog-card-img">
              <img src="/Kisan_R.webp" :alt="post.title" />
            </div>
            <div class="blog-card-content">
              <span class="blog-category-badge small">{{ post.category }}</span>
              <h3 class="blog-card-title">{{ post.title }}</h3>
              <p class="blog-card-desc">{{ post.description }}</p>
              <div class="blog-meta">
                <span>{{ post.author }}</span>
                <span>{{ post.date }}</span>
                <span>{{ post.readTime }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CTASection />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import PageBanner from '@/components/common/PageBanner.vue'
import CTASection from '@/components/common/CTASection.vue'
import { blogPosts } from '@/data/products'

const categories = ['All', 'Farming Tips', 'Technology', 'Maintenance', 'Success Story']
const activeFilter = ref('All')

const featuredPost = computed(() => blogPosts.find(p => p.featured))

const filteredPosts = computed(() => {
  const posts = blogPosts.filter(p => !p.featured)
  if (activeFilter.value === 'All') return posts
  return posts.filter(p => p.category === activeFilter.value)
})
</script>

<style scoped>
.blog-filters { display: flex; justify-content: center; gap: var(--space-sm); margin-bottom: var(--space-2xl); flex-wrap: wrap; }
.filter-btn { padding: 10px 24px; border-radius: var(--radius-full); font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 600; color: var(--color-text-medium); background: var(--color-bg-cream); border: 1px solid var(--color-border); transition: all var(--duration-fast); }
.filter-btn:hover, .filter-btn.active { background: var(--color-green-mid); color: white; border-color: var(--color-green-mid); }

.featured-blog { display: grid; grid-template-columns: 1fr 1fr; overflow: hidden; margin-bottom: var(--space-2xl); }
.featured-blog-img { height: 100%; min-height: 300px; }
.featured-blog-img img { width: 100%; height: 100%; object-fit: cover; }
.featured-blog-content { padding: var(--space-2xl); display: flex; flex-direction: column; justify-content: center; }
.blog-meta-badges { display: flex; gap: var(--space-sm); margin-bottom: var(--space-md); }
.blog-category-badge { padding: 4px 12px; border-radius: var(--radius-full); background: var(--color-green-mid); color: white; font-size: var(--text-xs); font-weight: 600; }
.blog-category-badge.small { font-size: 10px; }
.blog-featured-badge { padding: 4px 12px; border-radius: var(--radius-full); background: var(--color-amber); color: var(--color-text-dark); font-size: var(--text-xs); font-weight: 700; }
.featured-blog-title { font-size: var(--text-2xl); font-weight: 800; margin-bottom: var(--space-md); }
.featured-blog-desc { font-size: var(--text-base); color: var(--color-text-medium); line-height: var(--leading-relaxed); margin-bottom: var(--space-lg); }
.blog-meta { display: flex; gap: var(--space-lg); font-size: var(--text-sm); color: var(--color-text-light); }

.blog-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl); }
.blog-card { overflow: hidden; }
.blog-card-img { height: 180px; }
.blog-card-img img { width: 100%; height: 100%; object-fit: cover; }
.blog-card-content { padding: var(--space-lg); }
.blog-card-title { font-size: var(--text-base); font-weight: 700; margin: var(--space-sm) 0; line-height: var(--leading-snug); }
.blog-card-desc { font-size: var(--text-sm); color: var(--color-text-light); line-height: var(--leading-relaxed); margin-bottom: var(--space-md); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

@media (max-width: 900px) {
  .featured-blog { grid-template-columns: 1fr; }
  .blog-grid { grid-template-columns: 1fr; }
}
</style>
