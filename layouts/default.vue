<template>
  <div>
    
    <a href="#main-content" class="skip-link">Skip to main content</a>
    
    <Navbar />
    
    <div class="page-wrapper">
      <main id="main-content">
        <PixelSkyline v-if="$route.path !== '/'" />
        <slot />
      </main>
      <Footer />
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useLanguage } from '~/composables/useLanguage'

const { initLanguage, lang } = useLanguage()

useHead({
  htmlAttrs: {
    lang: computed(() => lang.value === 'id' ? 'id' : 'en')
  }
})

onMounted(initLanguage)
</script>
