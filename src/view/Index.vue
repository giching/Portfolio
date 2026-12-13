<template>
  <div ref="pageRef" class="portfolio-page">
    <PagePreloader
      v-if="showPreloader"
      @reveal="handlePreloaderReveal"
      @done="handlePreloaderDone"
    />

    <Header
      :active-section="activeSection"
      :lang="lang"
      @navigate="scrollToSection"
      @toggle-lang="toggleLang"
    />

    <main>
      <!-- Hero / About Section -->
      <section id="about" class="hero-section">
        <div class="hero-inner">
          <div class="hero-outline-blob" aria-hidden="true">
            <img :src="blobHeroOutline" alt="" />
          </div>

          <div class="hero-content">
            <h1 class="hero-title">
              <span>I’m Chi Ching</span>
              <span>UIUX Designer</span>
            </h1>

            <p class="hero-bio">{{ currentContent.bio }}</p>

            <a :href="`mailto:${contactEmail}`" class="contact-btn">
              <img :src="iconMail" alt="" aria-hidden="true" class="contact-btn-icon" />
              <span>{{ currentContent.contactBtn }}</span>
            </a>

            <div class="hero-stats">
              <div
                v-for="stat in currentContent.stats"
                :key="stat.id"
                class="stat-item"
              >
                <p class="stat-num" :aria-label="`${stat.value}${stat.suffix || ''}`">
                  <span class="stat-reel" aria-hidden="true">
                    <span class="stat-reel-track" :data-target="stat.value">
                      <span
                        v-for="n in getStatReel(stat.value)"
                        :key="n"
                        class="stat-reel-digit"
                      >
                        {{ n }}
                      </span>
                    </span>
                  </span>
                  <span v-if="stat.suffix" class="stat-plus" aria-hidden="true">
                    {{ stat.suffix }}
                  </span>
                </p>
                <p class="stat-label">{{ stat.label }}</p>
                <p v-if="stat.sub" class="stat-sub">{{ stat.sub }}</p>
              </div>
            </div>
          </div>

          <div class="hero-portrait-wrap">
            <div class="hero-portrait-stage">
              <img
                :src="blobPortraitYellow"
                alt=""
                aria-hidden="true"
                class="portrait-blob-yellow"
              />
              <div class="portrait-blob-outline-wrap" aria-hidden="true">
                <img :src="blobPortraitOutline" alt="" class="portrait-blob-outline" />
              </div>
              <div
                class="portrait-photo-mask"
                :style="portraitMaskStyle"
              >
                <img
                  :src="heroPortrait"
                  alt="Chi Ching portrait"
                  fetchpriority="high"
                  decoding="async"
                  class="portrait-photo"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Skills Strip Section -->
      <section class="skills-section" aria-label="Skills">
        <ul class="skills-grid">
          <li
            v-for="skill in currentContent.skills"
            :key="skill.name"
            class="skill-card"
          >
            <div class="skill-icon-slot" :class="{ 'skill-icon-slot--inset': skill.inset }">
              <img :src="skill.icon" :alt="skill.name" />
            </div>
            <h2 class="skill-title">{{ skill.name }}</h2>
            <p class="skill-desc">{{ skill.intro }}</p>
          </li>
        </ul>
      </section>

      <!-- Work Experience Section (GSAP Horizontal Slider) -->
      <section
        id="experience"
        ref="experienceSectionRef"
        class="experience-section"
        aria-labelledby="experience-heading"
      >
        <div class="experience-inner">
          <div class="experience-heading-col">
            <h2 id="experience-heading" class="experience-title">Experience</h2>
          </div>

          <div class="experience-slider-col">
            <div ref="experienceViewportRef" class="experience-viewport">
              <div ref="experienceTrackRef" class="experience-timeline">
                <article
                  v-for="(exp, idx) in currentContent.experiences"
                  :key="exp.year"
                  class="experience-item"
                >
                  <div class="experience-year-row">
                    <span class="experience-year">{{ exp.year }}</span>
                    <div
                      v-if="exp.isCurrent"
                      class="experience-line-wrap experience-line-wrap--ongoing"
                      aria-hidden="true"
                    >
                      <span class="experience-ongoing-line"></span>
                    </div>
                    <div v-else class="experience-line-wrap" aria-hidden="true">
                      <img
                        :src="idx === 0 ? lineTimeline1 : lineTimeline2"
                        alt=""
                        class="experience-line"
                      />
                    </div>
                  </div>

                  <p class="experience-company">{{ exp.company }}</p>
                  <h3 class="experience-role">{{ exp.title }}</h3>
                  <p class="experience-desc">{{ exp.content }}</p>

                  <ul v-if="exp.learnings.length" class="experience-bullets">
                    <li v-for="(item, lIdx) in exp.learnings" :key="lIdx">
                      {{ item }}
                    </li>
                  </ul>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Showcase Section -->
      <section id="showcase" class="showcase-section" aria-labelledby="showcase-heading">
        <!-- Background decorative blobs -->
        <div class="showcase-blob showcase-blob--yellow" aria-hidden="true">
          <img :src="blobShowcaseYellow" alt="" />
        </div>
        <div class="showcase-blob showcase-blob--pink" aria-hidden="true">
          <img :src="blobShowcasePink" alt="" />
        </div>

        <h2 id="showcase-heading" class="showcase-display-title">SHOWCASE</h2>

        <div class="showcase-grid">
          <article
            v-for="project in currentContent.projects"
            :key="project.id"
            class="project-card"
            :class="project.gridClass"
            :style="project.bg ? { backgroundColor: project.bg } : undefined"
            tabindex="0"
            role="button"
            :aria-label="project.name"
            @click="selectedProject = project"
            @keydown.enter.prevent="selectedProject = project"
            @keydown.space.prevent="selectedProject = project"
          >
            <!-- Specific artwork framing matching Figma -->
            <div v-if="project.frameType === 'campus'" class="campus-bezel">
              <img
                :src="project.image"
                :alt="project.name"
                loading="lazy"
                decoding="async"
                class="campus-img"
              />
            </div>
            <img
              v-else
              :src="project.image"
              :alt="project.name"
              loading="lazy"
              decoding="async"
              class="project-artwork"
              :class="`project-artwork--${project.frameType}`"
            />

            <div class="project-detail">
              <h3 class="project-name">{{ project.name }}</h3>
              <p class="project-desc">{{ project.shortDesc }}</p>
            </div>
          </article>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="site-footer">
      <p class="footer-copy">Copyright ©2026 Chiching. All rights reserved.</p>
    </footer>

    <!-- Project Preview Modal -->
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="selectedProject" class="modal-shell">
          <button
            v-if="selectedDetailImages.length"
            type="button"
            class="modal-close modal-close--floating"
            aria-label="Close"
            @click="selectedProject = null"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div
            class="modal-backdrop"
            :class="{ 'modal-backdrop--detail': selectedDetailImages.length }"
            role="dialog"
            aria-modal="true"
            :aria-labelledby="`project-modal-${selectedProject.id}`"
            @click.self="selectedProject = null"
          >
            <div
              class="modal-card modal-card--project"
              :class="{ 'modal-card--detail': selectedDetailImages.length }"
            >
              <button
                v-if="!selectedDetailImages.length"
                type="button"
                class="modal-close"
                aria-label="Close"
                @click="selectedProject = null"
              >
                ×
              </button>
              <template v-if="selectedDetailImages.length">
                <h3 :id="`project-modal-${selectedProject.id}`" class="sr-only">
                  {{ selectedProject.name }}
                </h3>
                <img
                  v-for="(src, idx) in selectedDetailImages"
                  :key="src"
                  :src="src"
                  :alt="`${selectedProject.name} - ${idx + 1}`"
                  :loading="idx === 0 ? 'eager' : 'lazy'"
                  decoding="async"
                  class="project-modal-detail-img"
                />
              </template>
              <template v-else>
                <div
                  class="project-modal-preview"
                  :class="{ 'project-modal-preview--cover': selectedProject.frameType === 'cover' }"
                  :style="selectedProject.bg ? { backgroundColor: selectedProject.bg } : undefined"
                >
                  <img :src="selectedProject.image" :alt="selectedProject.name" />
                </div>
                <div class="project-modal-body">
                  <span class="project-modal-tag">{{ selectedProject.category }}</span>
                  <h3 :id="`project-modal-${selectedProject.id}`" class="modal-title">
                    {{ selectedProject.name }}
                  </h3>
                  <p class="modal-subtitle">{{ selectedProject.shortDesc }}</p>
                </div>
              </template>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import Header from '@/components/Header.vue'
import PagePreloader from '@/components/PagePreloader.vue'
import { contactEmail, portfolioContent } from '@/data/portfolioContent'
import {
  getHeaderHeight,
  usePortfolioAnimations
} from '@/composables/usePortfolioAnimations'

// Decorative & portrait Figma assets
import heroPortrait from '@/assets/img/figma/hero-portrait.webp'
import blobHeroOutline from '@/assets/img/figma/blob-hero-outline.svg'
import blobPortraitYellow from '@/assets/img/figma/blob-portrait-yellow.svg'
import blobPortraitOutline from '@/assets/img/figma/blob-portrait-outline.svg'
import maskPortrait from '@/assets/img/figma/mask-portrait.svg'
import iconMail from '@/assets/img/figma/icon-mail.svg'
import lineTimeline1 from '@/assets/img/figma/line-timeline-1.svg'
import lineTimeline2 from '@/assets/img/figma/line-timeline-2.svg'
import blobShowcaseYellow from '@/assets/img/figma/blob-showcase-yellow.svg'
import blobShowcasePink from '@/assets/img/figma/blob-showcase-pink.svg'

const lang = ref('zh')
const activeSection = ref('about')
const selectedProject = ref(null)
const showPreloader = ref(true)
const isPageReady = ref(false)

// Section refs for GSAP animations
const pageRef = ref(null)
const experienceSectionRef = ref(null)
const experienceViewportRef = ref(null)
const experienceTrackRef = ref(null)

const currentContent = computed(() => portfolioContent[lang.value])

const selectedDetailImages = computed(() => {
  if (!selectedProject.value) return []
  if (selectedProject.value.detailImages?.length) return selectedProject.value.detailImages
  if (selectedProject.value.detailImage) return [selectedProject.value.detailImage]
  return []
})

const portraitMaskStyle = computed(() => ({
  maskImage: `url("${maskPortrait}")`,
  WebkitMaskImage: `url("${maskPortrait}")`
}))

function getStatReel(value) {
  const n = Math.max(0, Math.floor(Number(value) || 0))
  return Array.from({ length: n + 1 }, (_, i) => i)
}

function toggleLang() {
  lang.value = lang.value === 'zh' ? 'en' : 'zh'
}

function scrollToSection(sectionId) {
  activeSection.value = sectionId
  const el = document.getElementById(sectionId)
  if (!el) return
  const headerOffset = getHeaderHeight()
  const top = el.getBoundingClientRect().top + window.scrollY - headerOffset
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
}

function handleKeydown(e) {
  if (e.key === 'Escape') {
    selectedProject.value = null
  }
}

function handleScrollSpy() {
  const showcaseEl = document.getElementById('showcase')
  if (!showcaseEl) return
  const rect = showcaseEl.getBoundingClientRect()
  activeSection.value = rect.top <= 160 ? 'showcase' : 'about'
}

function handlePreloaderReveal() {
  isPageReady.value = true
}

function handlePreloaderDone() {
  showPreloader.value = false
}

watch(
  [isPageReady, selectedProject],
  ([ready, project]) => {
    document.body.style.overflow = !ready || project ? 'hidden' : ''
  },
  { immediate: true }
)

usePortfolioAnimations({
  pageRef,
  experienceSectionRef,
  experienceViewportRef,
  experienceTrackRef,
  lang,
  isReady: isPageReady
})

onMounted(() => {
  window.addEventListener('scroll', handleScrollSpy, { passive: true })
  window.addEventListener('keydown', handleKeydown)
  handleScrollSpy()
})

onUnmounted(() => {
  document.body.style.overflow = ''
  window.removeEventListener('scroll', handleScrollSpy)
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style lang="scss" scoped src="@/assets/scss/portfolio.scss"></style>
