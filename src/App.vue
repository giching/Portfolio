<script setup>
import { ref, shallowRef, nextTick } from 'vue'
import LaptopScene from './view/LaptopScene.vue'
import Index from './view/Index.vue'
import Showcase from './view/Showcase.vue'
import GlowCursor from './view/GlowCursor.vue'

const showIndex = ref(false)
const indexFadingIn = ref(false)   // Index 正在淡入中
const indexFadingOut = ref(false)  // Index 正在淡出中
const locked = ref(false)
const laptopSceneRef = ref(null)
const currentView = shallowRef(Index)

function onNavigate(viewName) {
  if (viewName === 'Index') {
    currentView.value = Index
  } else if (viewName === 'Showcase') {
    currentView.value = Showcase
  }
  // Scroll to top when navigating
  const layer = document.querySelector('.index-layer')
  if (layer) layer.scrollTop = 0
}

function onScrollProgress(progress) {
  if (locked.value) return

  if (progress >= 0.95) {
    // 先掛載但透明（fading-in class 讓初始 opacity = 0）
    indexFadingIn.value = true
    showIndex.value = true
    locked.value = true

    // 下一幀移除 fading-in，觸發 transition 淡入到 opacity: 1
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        indexFadingIn.value = false
      })
    })
  }
}

function onScrollBack() {
  // 1. 標記 Index 開始淡出（加上 fading-out class）
  indexFadingOut.value = true

  // 2. 同時讓 LaptopScene 在背後開始回捲（使用者看不到，因為 Index 還蓋在上面）
  laptopSceneRef.value?.scrollBack(() => {
    // 回捲動畫完成後解鎖
    locked.value = false
  })

  // 3. 等淡出動畫結束後才真正移除 Index
  setTimeout(() => {
    showIndex.value = false
    indexFadingOut.value = false
  }, 600) // 配合 CSS transition 時間
}
</script>

<template>
  <!-- 嗨!我是Chi Ching!這個網站外層是透過vibe code生成的，而內頁是由我自行完成!歡迎查看 -->
  <GlowCursor v-if="!showIndex" color="rgb(255, 225, 125)" />
  <LaptopScene
    ref="laptopSceneRef"
    @scroll-progress="onScrollProgress"
  />
  <div
    v-if="showIndex"
    class="index-layer"
    :class="{ 'fading-in': indexFadingIn, 'fading-out': indexFadingOut }"
  >
    <component :is="currentView" @scroll-back="onScrollBack" @navigate="onNavigate" />
  </div>
</template>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@100..900&family=Rowdies:wght@300;400;700&display=swap');

.index-layer {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 5;
  opacity: 1;
  transition: opacity 0.6s ease;
  overflow-y: auto;
  overflow-x: hidden;

  &.fading-in {
    opacity: 0;
    pointer-events: none;
  }

  &.fading-out {
    opacity: 0;
    pointer-events: none;
  }
}
</style>
