<script setup>
import { ref } from 'vue'
import LaptopScene from './view/LaptopScene.vue'
import Index from './view/Index.vue'
import GlowCursor from './view/GlowCursor.vue'

const showPageTwo = ref(false)

function onTransitionComplete() {
  showPageTwo.value = true
}
</script>

<template>
  <!-- 嗨!我是Chi Ching!這個網站外層是透過vibe code生成的，而內頁是由我自行完成!歡迎查看 -->
  <GlowCursor v-if="!showPageTwo" color="#e295dcff" />
  <Transition name="page-fade" mode="out-in">
    <LaptopScene
      v-if="!showPageTwo"
      @transition-complete="onTransitionComplete"
    />
    <Index v-else />
  </Transition>
</template>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@100..900&family=Rowdies:wght@300;400;700&display=swap');

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.4s ease;
}
.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}
</style>
