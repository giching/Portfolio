<template>
  <div class="wrapper" ref="wrapper">
    <Header @scroll-top="$emit('scroll-top')" />
    <div class="content-wrapper">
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
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import Header from '../components/Header.vue'

import uiIcon from '../assets/img/index/ui-icon.svg'
import graphicIcon from '../assets/img/index/graphic-icon.svg'
import webIcon from '../assets/img/index/web-icon.svg'
import motionIcon from '../assets/img/index/motion-icon.svg'

// skill list
const skills = [
  { name: 'UIUX', intro: 'intro', icon: uiIcon },
  { name: 'Graphic Design', intro: 'intro', icon: graphicIcon },
  { name: 'Web Develop', intro: 'intro', icon: webIcon },
  { name: 'Motion Graphic', intro: 'intro', icon: motionIcon },
]

const emit = defineEmits(['scroll-top', 'scroll-back'])
const wrapper = ref(null)
let emitted = false // 防止重複觸發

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
})

onUnmounted(() => {
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('touchstart', onTouchStart)
  window.removeEventListener('touchmove', onTouchMove)
})
</script>

<style lang="scss" scoped>
.section-box{
  display: flex;
  justify-content: space-between;
  align-items: center;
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
    color: #595959;
    line-height: 150%;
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
  max-width: 1200px;
  margin: 0 auto;
  padding:2vw;
  .skill-item{
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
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
    font-size: clamp(0.725rem,0.85vw,1.25rem);
    color: #818181;
  }
  }
}
</style>
