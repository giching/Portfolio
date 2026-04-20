<template>
  <div class="wrapper">
    <Header @navigate="(view) => $emit('navigate', view)" currentView="Showcase" />
    <main class="content-wrapper">
      <h2 style="padding-top: 100px; text-align: center; color: #333;">Design Showcase</h2>
      <!-- Future showcase content goes here -->
    </main>
  </div>
</template>

<script setup>
import Header from '../components/Header.vue'

defineEmits(['navigate'])
</script>

<style lang="scss" scoped>
.wrapper {
  min-height: 100vh;
  background-color: #f5f5f5;
}
.content-wrapper {
  padding: 2rem;
}
</style>