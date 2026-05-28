<template>
  <div id="kisan-app">
    <Navbar />
    <main>
      <RouterView v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </main>
    <Footer />
    <WhatsAppFloat />
  </div>
</template>

<script setup>
import Navbar from '@/components/common/Navbar.vue'
import Footer from '@/components/common/Footer.vue'
import WhatsAppFloat from '@/components/common/WhatsAppFloat.vue'
</script>

<style scoped>
#kisan-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  margin-top: var(--nav-height);
}
</style>
