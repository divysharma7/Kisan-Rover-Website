<template>
  <section class="page-banner">
    <div class="container">
      <span v-if="tag" class="banner-tag">{{ tag }}</span>
      <h1 class="banner-title">{{ title }}</h1>
      <p v-if="subtitle" class="banner-subtitle">{{ subtitle }}</p>
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <RouterLink to="/">Home</RouterLink>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">{{ title }}</span>
      </nav>
    </div>
  </section>
</template>
<script setup>
defineProps({ tag: { type: String, default: '' }, title: { type: String, required: true }, subtitle: { type: String, default: '' } })
</script>
<style scoped>
.page-banner { background: var(--color-green-dark); color: white; padding: var(--space-3xl) 0 var(--space-2xl); text-align: center; }
.banner-tag { display: inline-block; font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 600; color: var(--color-amber-light); text-transform: uppercase; letter-spacing: .1em; margin-bottom: var(--space-sm); }
.banner-title { font-size: var(--text-5xl); font-weight: 900; color: white; margin-bottom: var(--space-md); }
.banner-subtitle { font-size: var(--text-lg); color: rgba(255,255,255,.75); max-width: 600px; margin: 0 auto var(--space-lg); }
.breadcrumb { font-size: var(--text-sm); color: rgba(255,255,255,.6); }
.breadcrumb a { color: rgba(255,255,255,.7); transition: color var(--duration-fast); }
.breadcrumb a:hover { color: white; }
.breadcrumb-sep { margin: 0 var(--space-sm); }
.breadcrumb-current { color: var(--color-amber-light); }
</style>
