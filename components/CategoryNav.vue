<template>
  <nav class="category-nav" aria-label="Filter by category">
    <button
      v-for="cat in categories"
      :key="cat"
      class="category-pill"
      :class="{ active: cat === active }"
      @click="$emit('select', cat)"
    >
      {{ cat }}
      <span class="pill-count">{{ counts[cat] ?? 0 }}</span>
    </button>
  </nav>
</template>

<script setup lang="ts">
defineProps<{
  categories: string[]
  counts: Record<string, number>
  active: string
}>()

defineEmits<{
  select: [category: string]
}>()
</script>

<style scoped>
.category-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 24px 0 0;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.category-nav::-webkit-scrollbar {
  height: 4px;
}

.category-nav::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: 2px;
}

.category-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 500;
  font-family: var(--font-mono);
  color: var(--color-text-secondary);
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  cursor: pointer;
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.category-pill:hover {
  border-color: var(--color-primary);
  color: var(--color-text);
}

.category-pill.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-text);
  font-weight: 600;
}

.pill-count {
  font-size: 11px;
  font-weight: 400;
  opacity: 0.7;
}

.category-pill.active .pill-count {
  opacity: 0.85;
}
</style>
