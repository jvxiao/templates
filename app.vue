<template>
  <div class="app-layout">
    <header class="app-header">
      <div class="header-inner">
        <h1 class="app-title">Template Gallery</h1>
        <p class="app-subtitle">Browse {{ templates.length }} web templates</p>
      </div>
    </header>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
const { data } = await useFetch('/api/templates')
const templates = computed(() => data.value?.templates ?? [])

const categoryOptions = computed(() => data.value?.categories?.filter(c => c !== 'All') ?? [])

useSeoMeta({
  title: () => `Template Gallery — ${templates.value.length} Free HTML, Bootstrap & CSS Templates`,
  description: () => `Browse ${templates.value.length} free HTML, Bootstrap and CSS website templates across ${categoryOptions.value.length} categories — portfolio, business, admin dashboards, restaurant, photography, and more. Live previews included.`,
  ogTitle: () => `Template Gallery — ${templates.value.length} Free HTML, Bootstrap & CSS Templates`,
  ogDescription: () => `Browse ${templates.value.length} free HTML, Bootstrap and CSS website templates across ${categoryOptions.value.length} categories with live previews.`,
  ogUrl: () => 'https://templates.jvxiao.cn',
  twitterTitle: () => `Template Gallery — ${templates.value.length} Free HTML, Bootstrap & CSS Templates`,
  twitterDescription: () => `Browse ${templates.value.length} free HTML, Bootstrap and CSS website templates across ${categoryOptions.value.length} categories with live previews.`,
})
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  background: var(--color-surface);
}

.app-header {
  background: var(--color-card);
  border-bottom: 1px solid var(--color-border);
  padding: 32px 0 24px;
}

.header-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 24px;
}

.app-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.5px;
}

.app-subtitle {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-text-secondary);
  margin-top: 4px;
}

@media (max-width: 768px) {
  .app-header {
    padding: 24px 0 20px;
  }
  .header-inner {
    padding: 0 16px;
  }
  .app-title {
    font-size: 22px;
  }
}
</style>
