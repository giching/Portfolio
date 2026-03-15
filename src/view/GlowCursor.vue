<template>
  <canvas 
    ref="particleCanvas" 
    class="particle-canvas"
  ></canvas>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Props
const props = defineProps({
  // 粒子顏色
  color: {
    type: String,
    default: '#ffffffff'
  },
  // 粒子數量上限
  maxParticles: {
    type: Number,
    default: 60
  },
  // 粒子大小
  size: {
    type: Number,
    default: 24
  }
})

const particleCanvas = ref(null)
let ctx = null
let animationId = null
let particles = []

// 粒子類
class Particle {
  constructor(x, y, color, size) {
    this.x = x
    this.y = y
    this.size = size * (0.5 + Math.random() * 0.5)
    this.color = color
    this.opacity = 1
    this.decay = 0.02 + Math.random() * 0.02
    this.vx = (Math.random() - 0.5) * 1
    this.vy = (Math.random() - 0.5) * 1
  }

  update() {
    this.x += this.vx
    this.y += this.vy
    this.opacity -= this.decay
    this.size *= 0.98
    return this.opacity > 0
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = hexToRgba(this.color, this.opacity)
    ctx.fill()
  }
}

// 十六進位轉 RGBA（支援 6 位和 8 位 hex）
function hexToRgba(hex, alpha) {
  // 移除 # 符號
  hex = hex.replace('#', '')
  
  let r, g, b
  
  if (hex.length === 6) {
    // 6 位 hex: #RRGGBB
    r = parseInt(hex.substring(0, 2), 16)
    g = parseInt(hex.substring(2, 4), 16)
    b = parseInt(hex.substring(4, 6), 16)
  } else if (hex.length === 8) {
    // 8 位 hex: #RRGGBBAA
    r = parseInt(hex.substring(0, 2), 16)
    g = parseInt(hex.substring(2, 4), 16)
    b = parseInt(hex.substring(4, 6), 16)
    // 忽略原本的 alpha，使用傳入的 alpha
  } else {
    // 預設顏色
    return `rgba(255, 178, 241, ${alpha})`
  }
  
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

function handleMouseMove(e) {
  // 限制粒子數量
  if (particles.length < props.maxParticles) {
    particles.push(new Particle(e.clientX, e.clientY, props.color, props.size))
  }
}

function animate() {
  if (!ctx) return
  
  ctx.clearRect(0, 0, particleCanvas.value.width, particleCanvas.value.height)
  
  particles = particles.filter(p => {
    p.draw(ctx)
    return p.update()
  })
  
  animationId = requestAnimationFrame(animate)
}

function resizeCanvas() {
  if (particleCanvas.value) {
    particleCanvas.value.width = window.innerWidth
    particleCanvas.value.height = window.innerHeight
  }
}

onMounted(() => {
  ctx = particleCanvas.value.getContext('2d')
  resizeCanvas()
  
  window.addEventListener('mousemove', handleMouseMove)
  window.addEventListener('resize', resizeCanvas)
  
  animate()
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('resize', resizeCanvas)
  if (animationId) cancelAnimationFrame(animationId)
})
</script>

<style scoped>
.particle-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 9999;
}
</style>
