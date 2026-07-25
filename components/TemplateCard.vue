<template>
  <article class="card" :tabindex="0" @keydown.enter="$emit('click')">
    <div class="card-image">
      <img
        v-if="template.hasScreenshot"
        :src="screenshotUrl"
        :alt="template.name"
        loading="lazy"
        class="card-thumb"
      />
      <div v-else class="card-no-image">
        <span>No Preview</span>
      </div>

      <div class="card-overlay">
        <button class="preview-btn" @click.stop="$emit('click')">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M7 3H3V13H13V9M9 2H14M14 2V7M14 2L6.5 9.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Preview
        </button>
      </div>
    </div>

    <div class="card-body">
      <h3 class="card-title">{{ template.name }}</h3>
      <div class="card-meta">
        <span class="card-category">{{ template.category }}</span>
        <span class="card-id">#{{ template.id }}</span>
      </div>
      <a :href="template.url" target="_blank" class="card-link" @click.stop>
        Live Demo
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2.5 1.5H1.5V10.5H10.5V9.5M6.5 1.5H10.5M10.5 1.5V5.5M10.5 1.5L5 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </a>
    </div>
  </article>
</template>

<script setup lang="ts">
interface Template {
  id: string
  name: string
  fullName: string
  url: string
  category: string
  hasScreenshot: boolean
}

const props = defineProps<{ template: Template }>()
defineEmits(['click'])

const screenshotUrl = computed(
  () => `/screenshots/${encodeURIComponent(props.template.fullName)}.webp`
)
</script>

<style scoped>
.card {
  background: var(--color-card);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  overflow: hidden;
  cursor: pointer;
  transition: transform var(--transition-normal), box-shadow var(--transition-normal);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.card:focus-visible {
  outline: 2px solid var(--color-secondary);
  outline-offset: 2px;
}

.card-image {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--color-surface-alt);
}

.card-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  transition: transform 400ms ease;
}

.card:hover .card-thumb {
  transform: scale(1.03);
}

.card-no-image {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  font-size: 13px;
  font-family: var(--font-mono);
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity var(--transition-normal);
}

.card:hover .card-overlay {
  opacity: 1;
}

.overlay-text {
  color: white;
  font-size: 14px;
  font-weight: 600;
  font-family: var(--font-mono);
  letter-spacing: 0.5px;
}

.preview-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 18px;
  font-size: 13px;
  font-weight: 600;
  font-family: var(--font-body);
  color: #fff;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 20px;
  cursor: pointer;
  transition: all var(--transition-fast);
  transform: translateY(4px);
}

.preview-btn:hover {
  background: rgba(255, 255, 255, 0.25);
  border-color: rgba(255, 255, 255, 0.6);
  transform: translateY(0);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.card-body {
  padding: 12px 14px 14px;
}

.card-title {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-text);
  word-break: break-word;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 6px;
}

.card-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.card-category {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-text-secondary);
  background: var(--color-surface);
  padding: 2px 6px;
  border-radius: var(--radius-sm);
}

.card-id {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--color-text-secondary);
}

.card-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-secondary);
  text-decoration: none;
  transition: color var(--transition-fast);
}

.card-link:hover {
  color: #5A8AAA;
}
</style>
