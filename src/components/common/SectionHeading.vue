<template>
  <div class="section-heading" :class="{ centered: center }">
    <span v-if="tag" class="section-tag">{{ tag }}</span>
    <h2 class="section-title">{{ title }}</h2>
    <p v-if="subtitle" class="section-subtitle" :class="{ 'mx-auto': center }">{{ subtitle }}</p>
  </div>
</template>
<script setup>
defineProps({ tag: { type: String, default: '' }, title: { type: String, required: true }, subtitle: { type: String, default: '' }, center: { type: Boolean, default: false } })
</script>
<style scoped>
.section-heading { margin-bottom: var(--space-2xl); }
.centered { text-align: center; }
.mx-auto { margin-left: auto; margin-right: auto; }
</style>
