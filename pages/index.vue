<template>
  <main class="gallery-page">
    <CategoryNav
      :categories="categories"
      :counts="categoryCounts"
      :active="activeCategory"
      @select="activeCategory = $event"
    />

    <div class="search-bar">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search templates..."
        class="search-input"
      />
    </div>

    <div v-if="filteredTemplates.length === 0" class="empty-state">
      <p>No templates found{{ searchQuery ? ` for "${searchQuery}"` : '' }}</p>
    </div>

    <div v-else class="template-grid">
      <TemplateCard
        v-for="tpl in filteredTemplates"
        :key="tpl.fullName"
        :template="tpl"
        @click="openModal(tpl)"
      />
    </div>

    <TemplateModal
      v-if="selectedTemplate"
      :template="selectedTemplate"
      @close="selectedTemplate = null"
    />
  </main>
</template>

<script setup lang="ts">
const { data } = await useFetch('/api/templates')

const templates = computed(() => data.value?.templates ?? [])
const categories = computed(() => data.value?.categories ?? [])

const activeCategory = ref('All')
const searchQuery = ref('')
const selectedTemplate = ref<ReturnType<typeof useTemplates>['filtered']['value'][0] | null>(null)

const categoryCounts = computed(() => {
  const counts: Record<string, number> = {}
  for (const cat of categories.value) {
    if (cat === 'All') {
      counts[cat] = templates.value.length
    } else {
      counts[cat] = templates.value.filter((t) => t.category === cat).length
    }
  }
  return counts
})

const filteredTemplates = computed(() => {
  let result = templates.value

  if (activeCategory.value !== 'All') {
    result = result.filter((t) => t.category === activeCategory.value)
  }

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.fullName.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    )
  }

  return result
})

function openModal(tpl: typeof templates.value[0]) {
  selectedTemplate.value = tpl
}
</script>

<style scoped>
.gallery-page {
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 24px 64px;
}

.search-bar {
  margin: 24px 0;
}

.search-input {
  width: 100%;
  max-width: 480px;
  padding: 10px 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-card);
  font-size: 14px;
  color: var(--color-text);
  outline: none;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.search-input::placeholder {
  color: var(--color-text-secondary);
}

.search-input:focus {
  border-color: var(--color-secondary);
  box-shadow: 0 0 0 3px rgba(128, 161, 193, 0.15);
}

.template-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  color: var(--color-text-secondary);
  font-size: 15px;
}

@media (max-width: 1200px) {
  .template-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 768px) {
  .gallery-page {
    padding: 0 16px 48px;
  }
  .template-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .template-grid {
    grid-template-columns: 1fr;
  }
}
</style>
