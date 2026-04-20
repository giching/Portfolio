<template>
  <div class="wrapper" ref="wrapper">
    <Header @scroll-top="$emit('scroll-top')" @navigate="(view) => $emit('navigate', view)" currentView="Index" />
    <main class="content-wrapper" ref="contentWrapper">
      <div class="section-box">
        <div class="intro-box">
          <h2 class="main-title">I'm Chi Ching<br> UI/UX Designer</h2>
          <p class="intro">擁有 5 年產品設計底子，並具備前端實作經驗的 UI/UX 設計師。我專精於從使用者介面設計到前端技術實作的全流程開發，擅長運用 Figma 結合 Design System 建構具備高度一致性與系統化的介面。<br>憑藉對 HTML/CSS 的掌握，我能實現精準切版並確保完好的響應式體驗。從技術底層與研發團隊高效協作，消除溝通隔閡，並極大化還原設計細節。<br>
在 B2B 複雜系統邏輯領域擁有深厚實戰經驗，曾參與多項專案成功取得 AA 級無障礙網站標章。我致力於在UIUX領域深耕，將腦海的藍圖化為現實。</p>
          <button type="button" class="CTA-btn">Contact Me</button>
          <ul class="stats-list">
            <li class="stats-item">
              <p class="num">5+</p>
              <p class="item-name">Web Projects</p>
            </li>
            <li class="stats-item">
              <p class="num">5+</p>
              <p class="item-name">Web Accessibility</p>
            </li>
            <li class="stats-item">
              <p class="num">10+</p>
              <p class="item-name">App Projects</p>
            </li>
          </ul>
        </div>
        <div class="r-img">
          <img src="../assets/img/index/me.png" alt="">
        </div>
      </div>
      <ul class="skill-box">
        <li v-for="(skill, index) in skills" :key="index" class="skill-item">
          <div class="icon-img">
            <img :src="skill.icon" :alt="skill.name"/>
          </div>
          <p class="skill-name">{{ skill.name }}</p>
          <p class="skill-intro">{{ skill.intro }}</p>
        </li>
      </ul>
      <div ref="experienceTrigger" style="height:0;overflow:hidden;"></div>
      <div class="experience-box" ref="experienceBox">
        <h2 class="box-title">Experience</h2>
        <div class="experience-list-wrapper">
          <ul class="experience-list" ref="experienceList">
            <li v-for="(exp, index) in experiences" :key="index">
              <h3 class="year">{{ exp.year }}</h3>
              <p class="experience-name">{{ exp.company }}</p>
              <p class="experienc-title">{{ exp.title }}</p>
              <span class="experienc-content">{{ exp.content }}</span>
              <ul v-if="exp.learnings && exp.learnings.length" class="learning-detail">
                <li v-for="(learning, lIdx) in exp.learnings" :key="lIdx">{{ learning }}</li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
      <div class="showcase">
        <div class="carousel-container">
          <div class="carousel-ring" ref="carouselRing">
            <div v-for="(img, i) in showcaseImages" :key="i" class="carousel-img"></div>
          </div>
        </div>
        <div class="carousel-controls">
          <button class="carousel-btn prev" @click="prevSlide" aria-label="Previous">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button class="carousel-btn pause" @click="togglePause" :aria-label="isPaused ? 'Play' : 'Pause'">
            <svg v-if="!isPaused" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>
          </button>
          <button class="carousel-btn next" @click="nextSlide" aria-label="Next">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 6 15 12 9 18"/></svg>
          </button>
        </div>
          <button type="button" class="go-design-btn" @click="$emit('navigate', 'Showcase')">View More</button>
          <img src="../assets/img/index/big_dec.svg" alt="" class="dec-img dec1">
          <img src="../assets/img/index/outline_big_dec.svg" alt="" class="dec-img dec2">
        </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, nextTick } from 'vue'
import Header from '../components/Header.vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

import meImg from '../assets/img/index/me.png'
import test01 from '../assets/img/index/test01.jpg'
import test02 from '../assets/img/index/test02.jpg'
import uiIcon from '../assets/img/index/ui-icon.svg'
import graphicIcon from '../assets/img/index/graphic-icon.svg'
import webIcon from '../assets/img/index/web-icon.svg'
import motionIcon from '../assets/img/index/motion-icon.svg'

// skill list
const skills = [
  { name: 'UIUX', intro: '運用 Figma 進行 Web (RWD) 與 Mobile App 介面設計；建立並維護公司元件庫（Design System），透過 Auto Layout 及 Variants 建立高度彈性的組件，有效統一跨產品視覺規範並大幅提升開發協作效率。', icon: uiIcon },
  { name: 'Graphic Design', intro: '精通 Illustrator 與 Photoshop，具備視覺設計實績，涵蓋數位素材（如 Banner）、卡證設計及各類實體宣傳品製作。了解印前作業流程，能獨立與印刷廠對接協作，確保色彩精準度與最終成品品質。', icon: graphicIcon },
  { name: 'Web Develop', intro: '具備手動切版實務經驗，能獨立完成多樣化的網頁版面開發。熟練運用 SCSS 進行樣式管理，透過變數與模組化架構提升程式碼的可維護性。專精於 RWD 響應式開發，確保產品在不同裝置下皆能擁有一致且完美的視覺呈現。', icon: webIcon },
  { name: 'Motion Graphic', intro: '擅長運用 After Effects 製作數位動態視覺，包含產品宣傳影片與系統操作演示。同時了解 Lottie 動畫技術，能產出輕量化且不失真的網頁動畫，提升介面的互動趣味性，創造更流暢的使用者體驗。', icon: motionIcon },
]

// experience list
const experiences = [
      {
    year: '2024.06',
    company: '全誼/新誼資訊',
    title: 'UIUX網頁設計師',
    content: '負責從介面設計、交互原型到前端切版的全流程實作。初期使用 Adobe XD 與 Zeplin 優化開發協作流程，後期全面導入 Figma 進行元件化設計，有效整合網頁端與 App 端研發需求。運用 HTML/CSS 搭配 Angular 框架將設計稿轉換為程式碼。除此之外，平面設計與多媒體製作也在工作範圍內，主要是 DM、海報等行銷宣傳物設計，並獨立對接印刷廠商進行校色與材質發包，確保成品品質。在動畫方面，經常製作 2D 平面教學與宣傳影片，透過影像降低使用者的學習門檻。',
        learnings: [
      '製作 3 件以上官網重新設計，並負責 20 個以上跨網頁與 App 端的功能模組介面設計。',
      '完成 3 個符合 AA 級無障礙標準 之網站。',
      '運用 HTML、CSS 搭配 Angular 框架，將設計稿 100% 轉換成網頁且具備RWD。',
      '於 2024 年成功推動設計工具轉型，導入 Figma 協作規範，提升設計與研發端 30% 以上的溝通效率。',
      '設計 10 款以上 的實體 DM 與大型活動海報，並全程管控印刷品質。',
      '獨立製作多支 2D 平面軟體教學影片，將複雜的系統邏輯轉化為直觀的動態視覺，有效降低客服溝通成本。',
    ]
  },
    {
    year: '2023.12',
    company: '產業新尖兵-前端工程師培訓',
    title: '受訓學員',
    content: '完成為期4個月的全端工程師課程，從零開始構建具備前後端串接功能的 Web。負責從系統架構規劃、資料庫設計到前後端全端開發。在最終專題中擔任小組長，統籌 5 人開發團隊，於 4 週內從零到一完成具備高度商業邏輯之系統。並透過任務拆解與進度追蹤，確保團隊在能產出高完程度的成品。',
        learnings: [
      '開發 20 頁以上系統介面與 90 項以上功能模組。',
    '完成 12 個以上實作小專案，包含高還原度切版（如 Microsoft 官網複刻）至具備複雜邏輯的網頁',
    '能將 Figma 設計稿 100% 精準還原為 HTML/SCSS 網頁，並確保跨瀏覽器相容性。',
    ]
  },
  {
    year: '2023.07',
    company: '鼎新電腦',
    title: '服務顧問師',
    content: '負責ERP軟體（Tiptop、T100）的故障排除，包括解決操作異常和修正報表列印錯誤。定期進行軟體維護及系統整合，以確保高效穩定運行。運用SQL和4GL語言進行數據分析和系統定制，提升系統性能及用戶體驗。與團隊及開發部門合作，共同優化工作流程和軟體功能。在維運系統期間，我意識到強大的功能若缺乏直覺的體驗，將大幅增加企業的溝通成本與操作錯誤率。這份對企業運作邏輯的深刻理解，成為我轉向 UI/UX 領域的基石。',
    learnings: [
      '協助5家客戶進行瀏覽器方案包，將軟體升級到能與Edge相容，並正常運作。',
      '協助3家客戶整合內部其他相關軟體，如Tiptop與EasyFlow整合',
      '協助2家客戶更新T100軟體、整合T100軟體與其他軟體',
      '協助5家以上客戶更新T100單支程式，如採購單、銷售單等程式模組',
    ]
  },

]

const showcaseImages = [meImg, test01, test02, meImg, test01, meImg, test02, test01]
const CAROUSEL_COUNT = showcaseImages.length
const CAROUSEL_ANGLE = 360 / CAROUSEL_COUNT
const CAROUSEL_GAP = 30 // 圖片之間的間距 (px)

function getCarouselRadius() {
  if (!carouselRing.value) return 400
  const container = carouselRing.value.parentElement
  const itemWidth = container ? container.offsetWidth : 300
  return Math.round((itemWidth + CAROUSEL_GAP) / (2 * Math.sin(Math.PI / CAROUSEL_COUNT)))
}

const emit = defineEmits(['scroll-top', 'scroll-back', 'navigate'])
const wrapper = ref(null)
const contentWrapper = ref(null)
const experienceBox = ref(null)
const experienceTrigger = ref(null)
const experienceList = ref(null)
const carouselRing = ref(null)
const isPaused = ref(false)

let ctx = null
let emitted = false // 防止重複觸發

// 3D Carousel
let autoRotateTween = null
let currentAngle = 180
let carouselImgs = null // 緩存 DOM，避免每幀重複選取
let carouselRadius = 400
let resizeObserver = null
let mainResizeObserver = null

function rotateTo(angle) {
  if (!carouselRing.value) return
  gsap.to(carouselRing.value, {
    rotationY: angle,
    duration: 0.7,
    ease: 'power2.inOut',
    overwrite: 'auto',
    onComplete: () => {
      currentAngle = angle
      if (!isPaused.value) {
        startAutoRotate()
      }
    }
  })
}

function snapAngle(angle) {
  return Math.round(angle / CAROUSEL_ANGLE) * CAROUSEL_ANGLE
}

function nextSlide() {
  stopAutoRotate()
  rotateTo(snapAngle(currentAngle) - CAROUSEL_ANGLE)
}

function prevSlide() {
  stopAutoRotate()
  rotateTo(snapAngle(currentAngle) + CAROUSEL_ANGLE)
}

function togglePause() {
  isPaused.value = !isPaused.value
  if (isPaused.value) {
    stopAutoRotate()
  } else {
    startAutoRotate()
  }
}

function startAutoRotate() {
  stopAutoRotate()
  if (!carouselRing.value) return
  // Sync currentAngle from the actual element state
  currentAngle = gsap.getProperty(carouselRing.value, 'rotationY') || currentAngle
  autoRotateTween = gsap.to(carouselRing.value, {
    rotationY: currentAngle - 360,
    duration: 60,
    ease: 'none',
    repeat: -1,
    overwrite: 'auto',
    onRepeat() {
      // Keep angle in a sane range to avoid floating point drift
      currentAngle = gsap.getProperty(carouselRing.value, 'rotationY')
    }
  })
}

function stopAutoRotate() {
  if (autoRotateTween) {
    autoRotateTween.kill()
    autoRotateTween = null
    if (carouselRing.value) {
      currentAngle = gsap.getProperty(carouselRing.value, 'rotationY')
    }
  }
}

// Rebuild carousel layout (used on init and resize)
function layoutCarousel() {
  if (!carouselRing.value || !carouselImgs) return
  carouselRadius = getCarouselRadius()
  gsap.set(carouselImgs, {
    rotateY: (i) => i * -CAROUSEL_ANGLE,
    transformOrigin: `50% 50% ${carouselRadius}px`,
    z: -carouselRadius,
  })
}

function initCarousel() {
  if (!carouselRing.value) return
  carouselImgs = carouselRing.value.querySelectorAll('.carousel-img')
  const imgs = carouselImgs
  carouselRadius = getCarouselRadius()

  gsap.timeline()
    .set(carouselRing.value, { rotationY: 180 })
    .set(imgs, {
      rotateY: (i) => i * -CAROUSEL_ANGLE,
      transformOrigin: `50% 50% ${carouselRadius}px`,
      z: -carouselRadius,
      backgroundImage: (i) => `url(${showcaseImages[i]})`,
      backgroundPosition: 'top top',
      backgroundSize: 'cover',
      backfaceVisibility: 'hidden'
    })
    .from(imgs, {
      duration: 1.2,
      y: 150,
      opacity: 0,
      stagger: 0.08,
      ease: 'expo.out',
      onComplete: startAutoRotate
    })

  // Watch for resize to recalculate radius
  if (resizeObserver) resizeObserver.disconnect()
  resizeObserver = new ResizeObserver(() => {
    layoutCarousel()
  })
  resizeObserver.observe(carouselRing.value.parentElement)
}

// 累積向上滾動量，超過閾值才觸發返回（避免誤觸）
let upScrollAccum = 0
const UP_SCROLL_THRESHOLD = 100

// 取得滾動容器（Index 被包在 .index-layer 裡，滾動在父層）
function getScrollParent() {
  return wrapper.value?.closest('.index-layer') || wrapper.value?.parentElement
}

function onWheel(e) {
  if (emitted) return
  const scrollEl = getScrollParent()
  const scrollTop = scrollEl ? scrollEl.scrollTop : window.scrollY

  if (scrollTop <= 0 && e.deltaY < 0) {
    upScrollAccum += Math.abs(e.deltaY)
    if (upScrollAccum >= UP_SCROLL_THRESHOLD) {
      upScrollAccum = 0
      emitted = true
      emit('scroll-back')
    }
  } else {
    upScrollAccum = 0
  }
}

// 觸控支援
let touchStartY = 0

function onTouchStart(e) {
  touchStartY = e.touches[0].clientY
}

function onTouchMove(e) {
  if (emitted) return
  const scrollEl = getScrollParent()
  const scrollTop = scrollEl ? scrollEl.scrollTop : window.scrollY

  if (scrollTop <= 0) {
    const deltaY = e.touches[0].clientY - touchStartY
    if (deltaY > 80) {
      emitted = true
      emit('scroll-back')
    }
  }
}

onMounted(() => {
  emitted = false
  window.addEventListener('wheel', onWheel, { passive: true })
  window.addEventListener('touchstart', onTouchStart, { passive: true })
  window.addEventListener('touchmove', onTouchMove, { passive: true })

  // Carousel init
  initCarousel()

  nextTick(() => {
    ctx = gsap.context(() => {
      const scrollerElement = getScrollParent() || window
      
      function getScrollAmount() {
        if (!experienceList.value) return 0
        const listWidth = experienceList.value.scrollWidth
        return Math.max(0, listWidth - window.innerWidth + 300)
      }

      gsap.to(experienceList.value, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: experienceTrigger.value,
          scroller: scrollerElement,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          pin: experienceBox.value,
          pinSpacing: true,
          scrub: 2,
          invalidateOnRefresh: true
        }
      })

      // 監聽外部容器高度變化 (如圖片、字體載入後撐開版面)，觸發 GSAP 重算
      mainResizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh()
      })
      if (contentWrapper.value) {
        mainResizeObserver.observe(contentWrapper.value)
      }
    }, wrapper.value)
  })
})

onUnmounted(() => {
  if (ctx) ctx.revert()
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('touchstart', onTouchStart)
  window.removeEventListener('touchmove', onTouchMove)

  stopAutoRotate()
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }
  if (mainResizeObserver) {
    mainResizeObserver.disconnect()
    mainResizeObserver = null
  }
})
</script>

<style lang="scss" scoped>
.section-box{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 8vh;
  .r-img{
    width: 548/1280 * 100%;
    transform: translateX(15%);
    img{
      width: 100%;
    }
  }
}
.intro-box{
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
  padding-left: 8vw;

  .main-title{
    font-size: clamp(2rem,4vw,4rem);
    font-weight: 600;
    line-height: 1.2;
    color: $primary-color;
    font-family: $font-family-display;
  }
  .intro{
    font-size: clamp(1rem,1vw,2rem);
    font-weight: 400;
    color: #333;
    line-height: 150%;
    padding-bottom: 1rem;
  }
}
.stats-list{
  display: flex;
  gap: 1.5rem;
  padding-top: 1.5rem;
  .stats-item{
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  .num{
    font-size: clamp(1rem,1.5vw,2rem);
    font-weight: 600;
    color: $primary-color;
  }
  .item-name{
    font-size: clamp(0.725rem,0.85vw,1.25rem);
    color: #818181;
  }
}
.skill-box{
  display:grid;
  grid-template-columns: repeat(4,1fr);
  gap:2rem;
  // max-width: 1200px;
  // margin: 0 auto;
  padding:1.5rem 8vw;
  .skill-item{
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    width: 100%;
    .icon-img{
      width: calc(32 / 270 * 100%);
      min-width: 1rem;
      img{
        width: 100%;
      }
    }
    .skill-name{
          font-size: clamp(1rem,1.5vw,2rem);
    font-weight: 600;
    color: $primary-color;
    }
      .skill-intro{
    font-size: clamp(0.85rem,1vw,1.25rem);
    line-height: 150%;
    color: #333;
  }
  }
}
.experience-box{
  background-color: $primary-color;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  height: 100vh;
  padding: 0;
  .box-title{
    vertical-align: middle;
    writing-mode: vertical-rl;
    font-size: clamp(2rem,4vw,4rem);
    font-family: $font-family-display;
    opacity: 0.7;
    margin: 0 2rem;
  }
  .experience-list-wrapper {
    flex: 1;
    overflow: hidden;
  }
  .experience-list{
    display: flex;
    gap: 2rem;
    width: max-content;
    padding-right: 15vw;
    > li{
      min-width: 20rem;
      max-width: 40rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .year{
      font-size: clamp(1.25rem,1.8vw,2.5rem);
      display: flex;
      align-items: center;
      gap: 0.5rem;
      &::after{
        content: '';
        display: inline-block;
        width: 100%;
        height: 1px;
        background-color: #fff;
      }
    }
    .experience-name{
      font-size: clamp(0.85rem,1.2vw,1.5rem);
      font-weight: 300;
    }
    .experienc-title{
      font-size: clamp(1rem,1.5vw,2rem);
      font-weight: 600;
      letter-spacing: 10%;
    }
    .experienc-content{
      font-size: clamp(0.725rem,1vw,1.25rem);
      line-height: 150%;
    }
    .learning-detail{
      font-size: clamp(0.725rem,1vw,1.25rem);
      line-height: 160%;
      list-style:disc;
      padding-left: 1.5rem;
      li {
        display: list-item;
      }
    }
  }

}
  .showcase {
    height: 90vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    overflow: hidden;
    user-select: none;
    background-color: $primary-color;
    position: relative;
    contain: layout style paint;
  }

  .carousel-controls {
    display: flex;
    gap: 1.5rem;
    z-index: 10;
  }

  .carousel-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid rgba(255,255,255,0.4);
    background: rgba(255,255,255,0.08);
    color: #fff;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.3s ease, border-color 0.3s ease, transform 0.2s ease;
    backdrop-filter: blur(4px);

    &:hover {
      background: rgba(255,255,255,0.2);
      border-color: rgba(255,255,255,0.8);
      transform: scale(1.08);
    }

    &:active {
      transform: scale(0.95);
    }
  }

  .carousel-container {
    perspective: 1200px;
    width: 40%;
    aspect-ratio: 16 / 10;
    max-height: 55%;
    position: relative;
    z-index: 3;
    @include md {
      width: calc(900 / 1920 * 100%);
    }
    @include xl {
      width: calc(700 / 1920 * 100%);
    }
  }

  .carousel-ring {
    width: 100%;
    height: 100%;
    position: absolute;
    transform-style: preserve-3d;
    will-change: transform;
  }

  .carousel-img {
    width: 100%;
    height: 100%;
    position: absolute;
    border-radius: 12px;
    background-color: #e8e8e8;
    will-change: transform;
    backface-visibility: hidden;
    box-shadow: 0 8px 32px rgba(0,0,0,0.25);
  }

  .go-design-btn {
    border-radius: 999rem;
    background-color: rgba(51,51,51,0.5);
    color: #fff;
    border: 1px solid rgba(255,255,255,0.15);
    padding: 0.725rem 2rem;
    font-size: clamp(0.725rem,1vw,1.25rem);
    transition: all 0.3s ease;
    z-index: 5;
    cursor: pointer;
    backdrop-filter: blur(4px);

    &:hover {
      transform: scale(1.05);
      background-color: rgba(51,51,51,0.7);
      border-color: rgba(255,255,255,0.3);
    }
  }

  .dec1 {
    bottom: -40%;
    animation: dec-rotate 240s linear infinite;
    transform-origin: center center;
    will-change: transform;
    contain: layout style;
  }

  .dec2 {
    bottom: -50%;
    animation: dec-rotate2 240s linear infinite;
    transform-origin: center center;
    will-change: transform;
    contain: layout style;
  }

@keyframes dec-rotate {
  from { transform: rotate(360deg) translateZ(0); }
  to   { transform: rotate(0deg) translateZ(0); }
}
@keyframes dec-rotate2 {
  from { transform: rotate(0deg) translateZ(0); }
  to   { transform: rotate(360deg) translateZ(0); }
}
</style>
