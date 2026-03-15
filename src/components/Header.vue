<template>
  <nav class="nav_container">
    <h1 class="main_title">Chi Ching</h1>
    <ul class="menu_list">
      <li>About Me</li>
      <li>Design</li>
    </ul>
  </nav>
</template>

<script setup>
</script>

<style lang="scss" scoped>
.nav_container{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    border-bottom: 1px solid #bdbdbd;
}
.main_title{
    color: $primary-color;
    font-family: $font-family-display;
}

</style>
