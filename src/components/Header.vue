<template>
  <nav class="nav_container">
    <h1 class="main_title">Chi Ching</h1>
    <ul class="menu_list">
      <li><a href="" class="menu_item">About Me</a></li>
      <li><a href="" class="menu_item">Design</a></li>
    </ul>
    <button class="menu_btn">
      <span></span>
      <span></span>
      <span></span>
    </button>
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
    // border-bottom: 1px solid #bdbdbd;
    position: sticky;
    top: 0;
    background-color: #ffffff9c;
    backdrop-filter: blur(0.5rem);
    z-index: 5;
}
.main_title{
    color: $primary-color;
    font-family: $font-family-display;
    font-size: clamp(1.25rem,2vw,2.5rem);
}
.menu_list{
  display: none;
  align-items: center;
  gap: clamp(0.5rem,1.2vw,1rem);
    @include md{
    display: flex;
  }
  .menu_item{
    text-decoration: none;
    color: #333;
    transition: all .3s ease;
    font-size: clamp(1rem,1.2vw,2rem);
    display: inline-block;
    &:hover{
      color: $primary-color;
      transform: scale(1.05);
    }
  }
}
.menu_btn{
  flex-direction: column;
  gap: 0.25rem;
  background-color: transparent;
  border: none;
  cursor: pointer;
    display: flex;
  @include md{
  display: none;
  }
  span{
    width: 1.5rem;
    height: 0.1rem;
    background-color: #333;
  }
}

</style>
