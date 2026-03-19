<template>
  <div class="wrapper">
    <Header />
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
    <li class="skill-item">
      <p class="num">5+</p>
      <p class="skill-name">Web Projects</p>
    </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import Header from '../components/Header.vue'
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
</style>
