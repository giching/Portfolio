<template>
  <nav class="nav_container">
    <h1 class="main_title"><a href="#" @click.prevent="$emit('navigate', 'Index')">Chi Ching</a></h1>
    <ul class="menu_list">
      <li><a href="#" @click.prevent="$emit('navigate', 'Index')" class="menu_item" :class="{ active: currentView === 'Index' }">About Me</a></li>
      <li><a href="#" @click.prevent="$emit('navigate', 'Showcase')" class="menu_item" :class="{ active: currentView === 'Showcase' }">Design</a></li>
    </ul>
    <button class="menu_btn">
      <span></span>
      <span></span>
      <span></span>
    </button>
  </nav>
</template>

<script setup>
defineProps({
  currentView: {
    type: String,
    default: 'Index'
  }
})
defineEmits(['navigate'])
</script>

<style lang="scss" scoped>
.nav_container{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    // border-bottom: 1px solid #bdbdbd;
    position: fixed;
    top: 0;
    background-color: #ffffff9c;
    backdrop-filter: blur(0.5rem);
    z-index: 5;
}
.main_title{
    font-family: $font-family-display;
    font-size: clamp(1.25rem,2vw,2.5rem);
    a{
      text-decoration: none;
    color: $primary-color;

    }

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
      text-decoration: underline;
    }
    &.active{
      color: $primary-color;
      font-weight: 500;
      text-decoration: none;
      cursor: default;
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
