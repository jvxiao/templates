<template>
  <Teleport to="body">
    <div class="modal-backdrop" @click.self="$emit('close')" @keydown.escape="$emit('close')">
      <div class="modal-content" role="dialog" aria-label="Template preview">
        <button class="modal-close" @click="$emit('close')" aria-label="Close preview">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>

        <div class="modal-image">
          <img
            v-if="template.hasScreenshot"
            :src="screenshotUrl"
            :alt="template.name"
          />
          <div v-else class="modal-no-image">No Preview Available</div>
        </div>

        <div class="modal-info">
          <h2 class="modal-name">{{ template.name }}</h2>
          <div class="modal-meta">
            <span class="modal-category">{{ template.category }}</span>
            <span class="modal-id">#{{ template.id }}</span>
          </div>
          <a :href="template.url" target="_blank" class="modal-link">
            Open Live Demo
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3.5 2.5H2V11.5H11V10.5M7.5 2.5H11.5M11.5 2.5V6.5M11.5 2.5L5.5 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </Teleport>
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
defineEmits(['close'])

const screenshotUrl = computed(
  () => `/screenshots/${encodeURIComponent(props.template.fullName)}.webp`
)

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    // handled by @keydown.escape on backdrop
  }
}

onMounted(() => {
  document.body.style.overflow = 'hidden'
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 48px 24px 24px;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  overflow-y: auto;
}

.modal-content {
  position: relative;
  width: 100%;
  max-width: 960px;
  background: var(--color-card);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.modal-close {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 10;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--color-border);
  border-radius: 50%;
  color: var(--color-text);
  cursor: pointer;
  transition: background var(--transition-fast);
}

.modal-close:hover {
  background: var(--color-surface);
}

.modal-image {
  width: 100%;
  max-height: 70vh;
  overflow: auto;
  background: var(--color-surface-alt);
  border-bottom: 1px solid var(--color-border);
}

.modal-image img {
  width: 100%;
}

.modal-no-image {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  color: var(--color-text-secondary);
  font-family: var(--font-mono);
  font-size: 14px;
}

.modal-info {
  padding: 20px 24px 24px;
}

.modal-name {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 8px;
  word-break: break-word;
}

.modal-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.modal-category {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--color-text-secondary);
  background: var(--color-surface);
  padding: 3px 8px;
  border-radius: var(--radius-sm);
}

.modal-id {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-text-secondary);
}

.modal-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  background: var(--color-primary);
  border-radius: var(--radius-md);
  text-decoration: none;
  transition: background var(--transition-fast);
}

.modal-link:hover {
  background: var(--color-primary-hover);
  text-decoration: none;
}

@media (max-width: 768px) {
  .modal-backdrop {
    padding: 16px;
  }
  .modal-info {
    padding: 16px;
  }
}
</style>
