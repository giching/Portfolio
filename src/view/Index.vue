<template>
  <div class="page-two">
    <Header />
  </div>
</template>

<script setup>
import Header from '../components/Header.vue'
</script>

<style lang="scss" scoped>
.page-two {
  width: 100vw;
  min-height: 100vh;
  background-color: #ffffff;
}

.page-two-text {
  font-family: 'Rowdies', sans-serif;
  font-size: 2rem;
  font-weight: 700;
  color: #333;
  animation: slideUp 0.8s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
