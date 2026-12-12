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

<style lang="scss" scoped src="@/assets/scss/header.scss"></style>
