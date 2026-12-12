<template>
  <header class="site-header" :class="{ scrolled: isScrolled }">
    <nav class="nav-container" aria-label="Main Navigation">
      <a href="#about" class="brand-logo" @click.prevent="handleNav('about')">
        Chi Ching
      </a>

      <div class="nav-actions">
        <a
          href="#about"
          class="nav-link"
          :class="{ active: activeSection === 'about' }"
          @click.prevent="handleNav('about')"
        >
          <Transition name="blob-pop">
            <img
              v-if="activeSection === 'about'"
              :src="blobNavActive"
              alt=""
              aria-hidden="true"
              class="nav-active-blob nav-active-blob--about"
            />
          </Transition>
          <span>{{ lang === 'zh' ? 'About' : 'About' }}</span>
        </a>

        <a
          href="#showcase"
          class="nav-link"
          :class="{ active: activeSection === 'showcase' }"
          @click.prevent="handleNav('showcase')"
        >
          <Transition name="blob-pop">
            <img
              v-if="activeSection === 'showcase'"
              :src="blobNavActive"
              alt=""
              aria-hidden="true"
              class="nav-active-blob nav-active-blob--showcase"
            />
          </Transition>
          <span>{{ lang === 'zh' ? 'Showcase' : 'Showcase' }}</span>
        </a>

        <button
          type="button"
          class="lang-btn"
          :aria-label="lang === 'zh' ? 'Switch to English' : '切換為繁體中文'"
          @click="$emit('toggle-lang')"
        >
          {{ lang === 'zh' ? 'EN' : '中' }}
        </button>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import blobNavActive from '@/assets/img/figma/blob-nav-active.svg'

defineProps({
  activeSection: {
    type: String,
    default: 'about'
  },
  lang: {
    type: String,
    default: 'zh'
  }
})

const emit = defineEmits(['navigate', 'toggle-lang'])

const isScrolled = ref(false)

function handleNav(section) {
  emit('navigate', section)
}

function onScroll() {
  isScrolled.value = window.scrollY > 12
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style lang="scss" scoped>
.site-header {
  position: sticky;
  top: 0;
  left: 0;
  width: 100%;
  backdrop-filter: blur(8px);
  background-color: #ffffff5f;
  z-index: $z-index-nav;
  transition: box-shadow 0.25s ease;

  &.scrolled {
    box-shadow: 0 2px 16px rgba(199, 199, 199, 0.5);
  }
}

.nav-container {
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
}

.brand-logo {
  font-family: $font-family-display;
  font-weight: 400;
  font-size: clamp(28px, 3.28vw, 42px);
  line-height: 1.24;
  color: $primary-color;
  text-decoration: none;
  white-space: nowrap;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.85;
  }
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  font-family: $font-family-nav;
  font-weight: 700;
  font-size: 16px;
  line-height: normal;
  color: $text-color-nav;
  text-decoration: none;
  white-space: nowrap;
  z-index: 1;
  transition: color 0.2s ease;

  &:hover {
    color: $primary-color;
  }
}

.nav-active-blob {
  position: absolute;
  top: -8.5px;
  z-index: -1;
  pointer-events: none;
  max-width: none;

  &--about {
    left: 8px;
  }

  &--showcase {
    left: 50%;
    transform: translateX(-50%);
  }
}

.blob-pop-enter-active,
.blob-pop-leave-active {
  transition: opacity 0.28s ease, scale 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.blob-pop-enter-from,
.blob-pop-leave-to {
  opacity: 0;
  scale: 0.72;
}

@media (prefers-reduced-motion: reduce) {
  .blob-pop-enter-active,
  .blob-pop-leave-active {
    transition: none;
  }
}

.lang-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  padding: 4px 8px;
  border: 1px solid $primary-color;
  border-radius: 8px;
  background-color: transparent;
  font-family: $font-family-sans;
  font-weight: 700;
  font-size: 16px;
  line-height: normal;
  color: $primary-color;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: $primary-color;
    color: $text-color-light;
  }
}
</style>
