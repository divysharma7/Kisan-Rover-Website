<template>
  <section class="stats-bar">
    <div class="container stats-grid">
      <div v-for="stat in stats" :key="stat.label" class="stat-item">
        <span class="stat-value">{{ stat.value }}</span>
        <span class="stat-label">{{ stat.label }}</span>
      </div>
    </div>
  </section>
</template>
<script setup>
import { stats } from '@/data/products'
</script>
<style scoped>
.stats-bar { background: var(--color-green-dark); padding: var(--space-2xl) 0; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-xl); text-align: center; }
.stat-value { display: block; font-family: var(--font-heading); font-size: var(--text-stat); font-weight: 800; color: var(--color-amber-light); line-height: var(--leading-tight); }
.stat-label { display: block; font-size: var(--text-sm); color: rgba(255,255,255,.75); margin-top: var(--space-xs); }
@media (max-width: 768px) { .stats-grid { grid-template-columns: repeat(2, 1fr); gap: var(--space-lg); } }
@media (max-width: 480px) { .stats-grid { grid-template-columns: 1fr; } }
</style>
