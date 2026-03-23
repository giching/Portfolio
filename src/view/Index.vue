<template>
  <div class="wrapper" ref="wrapper">
    <Header @scroll-top="$emit('scroll-top')" />
    <main class="content-wrapper" ref="contentWrapper">
      <div class="section-box">
        <div class="intro-box">
          <h2 class="main-title">I'm Chi Ching<br> UI/UX Designer</h2>
          <p class="intro">我是一名 UI/UX 網頁設計師。我最核心的專長在於視覺轉譯（Visual Translation）——我擅長將複雜的原始圖形、數據與抽象概念，轉化為直覺且符合使用者心智模型的介面。
  在過去的專案中，我不只是『畫圖』，而是透過分析使用者行為，將視覺元素重新架構，轉化為流暢的導覽路徑。我深信好的設計應該是隱形的，目標是讓使用者在與精美圖形互動的同時，能毫無阻礙地完成任務。</p>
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
          <button type="button" class="go-design-btn">View More</button>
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
  { name: 'UIUX', intro: '專注於直覺式的介面設計與使用者路徑優化，透過 Responsive Web Design (RWD) 確保在各種裝置上都能提供一致且流暢的數位體驗。', icon: uiIcon },
  { name: 'Graphic Design', intro: '具備深厚的視覺傳達能力，擅長品牌視覺識別、插畫繪製與排版設計，能精準捕捉品牌核心並轉化為具吸引力的視覺語言。', icon: graphicIcon },
  { name: 'Web Develop', intro: '具備前端開發思維，熟悉 React、Vue 等框架，能跨越設計與開發的溝通鴻溝，確保設計稿 100% 完美落地還原。', icon: webIcon },
  { name: 'Motion Graphic', intro: '擅長透過動態說故事，將複雜的資訊視覺化。藉由流暢的轉場與動畫細節，提升產品的沉浸感與操作回饋。', icon: motionIcon },
]

// experience list
const experiences = [
  {
    year: '2023.07',
    company: '鼎新電腦',
    title: '服務顧問師',
    content: '擔任企業客戶與系統開發端的關鍵橋樑，主導ERP系統的售後諮詢與問題排除。透過深入的客情訪談，精確診斷客戶在操作流程中的痛點，並提供系統化的解決方案，確保企業營運流程與數位工具完美接軌。',
    learnings: [
      '擅長傾聽使用者痛點，將客戶非技術性的描述，精準轉譯為開發團隊可理解的邏輯需求與功能規格。',
      '具備在高複雜度 ERP 架構下定位問題的能力，建立起嚴謹的「輸入、處理、輸出」系統化設計思維。',
      '第一線觀察不同數位程度用戶的操作行為，深刻理解「好用的介面」如何大幅降低企業的教育訓練成本。',
    ]
  },
  {
    year: '2023.12',
    company: '產業新尖兵-前端工程師培訓',
    title: '受訓學員',
    content: '完成為期半年的全職技術實戰開發訓練，從零開始構建具備前後端串接功能的 Web App。在團隊專案中擔任核心前端開發並兼任 UI 設計，致力於產出高品質、高效能且符合 RWD 響應式規範的網頁產品。',
        learnings: [
      '現代前端框架實作：精通 React/Vue 開發邏輯，能自主實作複雜組件並與 API 進行非同步資料串接。',
    '設計與開發的完美轉譯：運用 SCSS 與 CSS 模組化技術，100% 還原設計稿細節，並確保代碼的維護性。',
    '互動視覺技術 (Three.js)：探索 3D 網頁技術，將動態視覺與 WebGL 結合，提升網頁的沉浸式體驗。',
    'Git 團隊協作與工程思維：熟悉 Gitflow 工作流，能與工程團隊高效協作，並具備評估設計方案技術可行性的能力。',
    ]
  },
    {
    year: '2024.06',
    company: '全誼/新誼資訊',
    title: 'UIUX網頁設計師',
    content: '主要負責為客戶提供網頁設計服務，從理解客戶需求出發，進行市場調研與競品分析，確立設計方向。在設計執行階段，我負責 Wireframe 構思、視覺風格定位、高保真 UI 設計及互動動態設計，並產出完整的設計交付文件。同時，我需與前端工程師緊密協作，確保設計稿能精準落地，並參與後續的品質驗收與優化調整，確保最終產品符合設計初衷與使用者期望。',
        learnings: [
      '維護Design System與元件庫',,
    ]
  }
]

const showcaseImages = [meImg, test01,test02, meImg, test01, meImg, test02, test01,]
const CAROUSEL_COUNT = showcaseImages.length
const CAROUSEL_ANGLE = 360 / CAROUSEL_COUNT
const CAROUSEL_GAP = 40 // 圖片之間的間距 (px)

function getCarouselRadius() {
  if (!carouselRing.value) return 400
  const container = carouselRing.value.parentElement
  const itemWidth = container ? container.offsetWidth : 300
  return Math.round((itemWidth + CAROUSEL_GAP) / (2.1 * Math.sin(Math.PI / CAROUSEL_COUNT)))
}

const emit = defineEmits(['scroll-top', 'scroll-back'])
const wrapper = ref(null)
const contentWrapper = ref(null)
const experienceBox = ref(null)
const experienceList = ref(null)
const carouselRing = ref(null)
const isPaused = ref(false)

let ctx = null
let emitted = false // 防止重複觸發

// 3D Carousel
let autoRotateTween = null
let currentAngle = 180

function getBgPos(i) {
  const ringRotation = gsap.getProperty(carouselRing.value, 'rotationY')
  return (100 - gsap.utils.wrap(0, 360, ringRotation - 180 - i * CAROUSEL_ANGLE) / 360 * 500) + 'px 0px'
}

function updateBgPositions() {
  if (!carouselRing.value) return
  gsap.set(carouselRing.value.querySelectorAll('.carousel-img'), {
    backgroundPosition: (i) => getBgPos(i)
  })
}

function rotateTo(angle) {
  if (!carouselRing.value) return
  currentAngle = angle
  gsap.to(carouselRing.value, {
    rotationY: angle,
    duration: 0.8,
    ease: 'power2.inOut',
    onUpdate: updateBgPositions,
    onComplete: () => {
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
  autoRotateTween = gsap.to(carouselRing.value, {
    rotationY: '-=360',
    duration: 120,
    ease: 'none',
    repeat: -1,
    onUpdate: () => {
      currentAngle = gsap.getProperty(carouselRing.value, 'rotationY')
      updateBgPositions()
    }
  })
}

function stopAutoRotate() {
  if (autoRotateTween) {
    autoRotateTween.kill()
    autoRotateTween = null
    currentAngle = gsap.getProperty(carouselRing.value, 'rotationY')
  }
}

function initCarousel() {
  if (!carouselRing.value) return
  const imgs = carouselRing.value.querySelectorAll('.carousel-img')

  gsap.timeline()
    .set(carouselRing.value, { rotationY: 180 })
    .set(imgs, {
      rotateY: (i) => i * -CAROUSEL_ANGLE,
      transformOrigin: `50% 50% ${getCarouselRadius()}px`,
      z: -getCarouselRadius(),
      backgroundImage: (i) => `url(${showcaseImages[i]})`,
      backgroundPosition: (i) => getBgPos(i),
      backgroundSize: 'cover',
      backfaceVisibility: 'hidden'
    })
    .from(imgs, {
      duration: 1.5,
      y: 200,
      opacity: 0,
      stagger: 0.1,
      ease: 'expo',
      onComplete: startAutoRotate
    })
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
          trigger: experienceBox.value,
          scroller: scrollerElement,
          start: "bottom center",
          end: () => `+=${getScrollAmount()}`,
          pin: contentWrapper.value,
          scrub: 2,
          invalidateOnRefresh: true
        }
      })
    }, wrapper.value)
  })
})

onUnmounted(() => {
  if (ctx) ctx.revert()
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('touchstart', onTouchStart)
  window.removeEventListener('touchmove', onTouchMove)

  stopAutoRotate()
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
  padding: 0.5rem 0;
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
  gap: 0.5rem;
  padding:3rem 0;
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
      line-height: 120%;
      list-style:disc;
      padding-left: 1.5rem;
      li {
        display: list-item;
      }
    }
  }

}
  .showcase {
    // max-height: 100vh;
    height:90vh;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    overflow: hidden;
    user-select: none;
    background-color: $primary-color;
    position: relative;
  }

  .carousel-controls {
    display: flex;
    gap: 1.5rem;
    z-index: 1;
  }

  .carousel-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid $primary-color;
    background: transparent;
    color: #fff;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.3s, color 0.3s;

    &:hover {
      background: $primary-color;
      color: #fff;
    }
  }

  .carousel-container {
    perspective: 1500px;
    width: 50%;
    height: 60%;
    position: relative;
    z-index: 3;
    @include md{
      width:calc(1200 / 1920 * 100%);
      height:calc(1080 / 1920 * 100%);
    }
  }

  .carousel-ring {
    width: 100%;
    height: 100%;
    position: absolute;
    transform-style: preserve-3d;
  }

  .carousel-img {
    width: 100%;
    height: 100%;
    position: absolute;
    border-radius: 12px;
    background-color: #fff;
  }
  .go-design-btn{
    border-radius: 999rem;
    background-color: #33333386;
    color: #fff;
    border: 0;
    padding: 0.725rem 2rem;
    font-size: clamp(0.725rem,1vw,1.25rem);
    transition: all 0.2s ease;
    z-index: 5;
    cursor: pointer;
    &:hover{
      transform: scale(1.05);
    }
  }
  .dec1{
bottom: -40%;
  animation: dec-rotate 240s linear infinite;
  transform-origin: center center;
  }
    .dec2{
    bottom: -50%;
      animation: dec-rotate2 240s linear infinite;
  transform-origin: center center;
  }
@keyframes dec-rotate {
  from { rotate: 360deg; }
  to { rotate: 0deg; }
}
@keyframes dec-rotate2 {
  from { rotate: 00deg; }
  to { rotate: 360deg; }
}
</style>
