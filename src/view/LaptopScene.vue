<template>
  <div class="scroll-container" ref="scrollContainer">
    <div class="scroll-content"></div>
    <div class="wall-text">Chi Ching</div>
    <canvas ref="canvas" class="webgl-canvas"></canvas>
    <div class="beige-overlay" ref="beigeOverlay"></div>
    <div class="scroll-down"><span class="scroll-line"></span> </div>
    <img src="../assets/img/welcome/dec.svg" alt="dec_pic" class="dec1">
    <img src="../assets/img/welcome/dec2.svg" alt="dec_pic" class="dec2">
    <img src="../assets/img/welcome/dec3.svg" alt="dec_pic" class="dec3">
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import lottie from 'lottie-web'
import { createScreenTextTexture } from '../utils/createClayLaptop'

import laptopModelUrl from '../assets/laptop.glb?url'
import welcomeAnimation from '../assets/welcome.json'


// 註冊 GSAP ScrollTrigger 插件
gsap.registerPlugin(ScrollTrigger)

// Emits
const emit = defineEmits(['scroll-progress'])

// Refs
const canvas = ref(null)
const scrollContainer = ref(null)
const beigeOverlay = ref(null)

// Three.js 變數
let scene, camera, renderer, laptop
let screenTextMaterial, screenTexture, screenCanvas, screenCtx, animationId
let screenMesh = null // 儲存螢幕 mesh 的參考
let lottieAnim = null // 儲存 Lottie 動畫實例

// 滾動狀態
let scrollProgress = 0
let isAutoScrolling = false // 是否正在自動滾動中

// 拖曳控制
const dragControl = {
  enabled: true,      // 是否啟用拖曳
  isDragging: false,
  previousX: 0,
  previousY: 0,
  rotationX: 0,
  rotationY: 0,
  velocityX: 0,
  velocityY: 0,
}

// 初始化 Three.js 場景
async function initScene() {
  // 創建場景（不設背景色，讓 canvas 透明以顯示後方 HTML 文字）
  scene = new THREE.Scene()

  // 創建相機
  camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  )
  camera.position.set(0, 2, 6)
  camera.lookAt(0, 1, 0)

  // 創建渲染器
  renderer = new THREE.WebGLRenderer({
    canvas: canvas.value,
    antialias: true,
    alpha: true,
  })
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0) // 透明背景
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  // 添加燈光
  setupLights()

  // 創建地面（接收陰影）
  createGround()

  // 創建筆電
  await createLaptopModel()

  // 設置滾動動畫
  setupScrollAnimation()

  // 設置拖曳旋轉
  setupDragRotation()

  // 開始渲染循環
  animate()

  // 監聽視窗大小變化
  window.addEventListener('resize', onWindowResize)
}

// 設置燈光
function setupLights() {
  // 1. 環境光：只提供基礎亮度，避免全黑
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
  scene.add(ambientLight);

  // 2. 主燈 (Key Light)：從右前方斜下照射，建立主要形體感
  const mainLight = new THREE.DirectionalLight(0xffffff,2);
  mainLight.position.set(5, 10, 7.5);
  mainLight.castShadow = true;
  // 優化陰影質量
  mainLight.shadow.mapSize.set(2048, 2048);
  mainLight.shadow.bias = -0.0001; // 減少陰影斷裂
  scene.add(mainLight);

  // 3. 補光 (Fill Light)：從左側輕微補足暗部細節
  const fillLight = new THREE.DirectionalLight(0xffffff, 0.4);
  fillLight.position.set(-5, 5, 2);
  scene.add(fillLight);

  // 4. 邊緣光 (Rim Light)：放在物體後方，創造輪廓線
  const rimLight = new THREE.SpotLight(0xffffff, 3);
  rimLight.position.set(0, 8, -10); // 從後方高處打
  rimLight.target.position.set(0, 0, 0);
  scene.add(rimLight);

  // 5. 特寫燈 (Computer Spot)：專注於電腦螢幕或桌面
  const spotLight = new THREE.SpotLight(0xffffff, 2);
  spotLight.position.set(2, 4, 2);
  spotLight.target.position.set(0, 0.6, 0);
  spotLight.angle = Math.PI / 6; // 縮小照射範圍
  spotLight.penumbra = 0.5;      // 邊緣軟化
  spotLight.decay = 2;
  spotLight.distance = 20;
  scene.add(spotLight);
  scene.add(spotLight.target);

  // const helper = new THREE.DirectionalLightHelper(spotLight, 5);
// scene.add(helper);

}

// 創建地面
function createGround() {
  const groundGeometry = new THREE.PlaneGeometry(30, 30)
  const groundMaterial = new THREE.ShadowMaterial({
    opacity: 0.3,
  })
  const ground = new THREE.Mesh(groundGeometry, groundMaterial)
  ground.rotation.x = -Math.PI / 2
  ground.position.y = 0
  ground.receiveShadow = true
  scene.add(ground)
}


// 創建筆電
async function createLaptopModel() {
  const loader = new GLTFLoader()
  
  try {
    const gltf = await loader.loadAsync(laptopModelUrl)
    laptop = gltf.scene
    
    // 調整模型大小和位置（GLTF 模型通常需要調整縮放）
    laptop.scale.set(0.02, 0.02, 0.02)
    laptop.position.set(0, 0.5, 0)
    
    // 設置陰影並自訂各部件材質
    laptop.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
        
        const name = child.name.toLowerCase()
        console.log('Found mesh:', child.name, '-> lowercased:', name)
        
        const isKeyboard = name.includes('key') || name.includes('keyboard') || name.includes('button')
        // 偵測螢幕 - 包含 SCREEN (會被轉成 screen)
        const isScreen = name === 'screen' || name.includes('screen') || name.includes('display') || name.includes('monitor') || name.includes('lcd')
        
        if (child.material) {
          const oldMaterial = child.material
          if (oldMaterial.map) oldMaterial.map.dispose()
          
          let newMaterial
          
          if (isKeyboard) {
            // 鍵盤 - 保留原始材質，不做修改
            console.log('Mesh:', child.name, '(保留鍵盤材質)')
            return
          } else if (isScreen) {
            // 螢幕 - 使用 Lottie 動畫紋理
            screenMesh = child
            
            // 創建螢幕 Canvas 元素
            screenCanvas = document.createElement('canvas')
            screenCanvas.width = 1024
            screenCanvas.height = 640
            screenCtx = screenCanvas.getContext('2d')
            
            // 繪製初始白色背景
            screenCtx.fillStyle = '#ffffff'
            screenCtx.fillRect(0, 0, screenCanvas.width, screenCanvas.height)
            
            // 創建隱藏的 div 容器給 Lottie
            const lottieContainer = document.createElement('div')
            lottieContainer.style.cssText = 'position:fixed;left:-9999px;top:0;width:512px;height:512px;'
            document.body.appendChild(lottieContainer)
            
            // 載入 Lottie 動畫
            lottieAnim = lottie.loadAnimation({
              container: lottieContainer,
              renderer: 'canvas',
              loop: true,
              autoplay: true,
              animationData: welcomeAnimation
            })
            
            // 取得 Lottie 創建的 canvas
            const lottieCanvas = lottieContainer.querySelector('canvas')
            
            // 每幀將 Lottie Canvas 複製到螢幕 Canvas
            lottieAnim.addEventListener('enterFrame', () => {
              // 繪製白色背景
              screenCtx.fillStyle = '#ffffff'
              screenCtx.fillRect(0, 0, screenCanvas.width, screenCanvas.height)
              
              // 計算置中位置
              const animSize = 400
              const offsetX = (screenCanvas.width - animSize) / 2
              const offsetY = (screenCanvas.height - animSize) / 2
              
              // 將 Lottie 動畫複製到螢幕 Canvas 中央
              if (lottieCanvas) {
                screenCtx.drawImage(lottieCanvas, offsetX, offsetY, animSize, animSize)
              }
              
              if (screenTexture) {
                screenTexture.needsUpdate = true
              }
            })
            
            // 創建 Canvas 紋理
            screenTexture = new THREE.CanvasTexture(screenCanvas)
            screenTexture.flipY = true
            screenTexture.colorSpace = THREE.SRGBColorSpace
            screenTexture.needsUpdate = true
            
            newMaterial = new THREE.MeshBasicMaterial({
              map: screenTexture,
              color: 0xffffff,
              side: THREE.DoubleSide,
            })
            screenTextMaterial = newMaterial
            
            // 將螢幕往外移動（正 Z 軸方向）
            child.position.z += 0.2
            
            console.log('Mesh:', child.name, '(螢幕 - Lottie 動畫紋理)', 'position:', child.position)
          } else {
            // 外殼 - 銀色
            newMaterial = new THREE.MeshStandardMaterial({
              color: 0xc0c0c0, // 銀色
              roughness: 0.3,
              metalness: 0.8,
            })
            console.log('Mesh:', child.name, '(外殼 - 銀色)')
          }
          
          child.material = newMaterial
          oldMaterial.dispose()
        }
      }
    })
    
    scene.add(laptop)
    
    console.log('Laptop GLTF model loaded successfully')
  } catch (error) {
    console.error('Error loading laptop GLTF model:', error)
  }
}

// // 繪製螢幕內容
// function drawScreenContent(text) {
//   if (!screenCtx) return
  
//   // 深色背景
//   screenCtx.fillStyle = '#1a1a2e'
//   screenCtx.fillRect(0, 0, screenCanvas.width, screenCanvas.height)
  
//   // 文字樣式
//   screenCtx.fillStyle = '#ffffff'
//   screenCtx.font = 'bold 64px Arial, sans-serif'
//   screenCtx.textAlign = 'center'
//   screenCtx.textBaseline = 'middle'
  
//   // 繪製文字
//   screenCtx.fillText(text, screenCanvas.width / 2, screenCanvas.height / 2)
// }

// 動態更新螢幕文字
function updateScreenText(text) {
  if (!screenCtx || !screenTexture) return
  
  drawScreenContent(text)
  screenTexture.needsUpdate = true
}

// 自動平滑滾到底部（zoom in 一氣呵成）
function autoScrollToBottom() {
  if (!scrollContainer.value || isAutoScrolling) return
  isAutoScrolling = true
  const maxScroll = scrollContainer.value.scrollHeight - scrollContainer.value.clientHeight
  gsap.to(scrollContainer.value, {
    scrollTop: maxScroll,
    duration: 1.7,
    ease: 'power2.inOut',
    onComplete() {
      isAutoScrolling = false
    },
  })
}

// 平滑回捲到頂部，完成後呼叫 callback
function scrollBack(onComplete) {
  if (!scrollContainer.value) return
  isAutoScrolling = false
  gsap.to(scrollContainer.value, {
    scrollTop: 0,
    duration: 1.3,
    ease: 'power2.inOut',
    onComplete,
  })
}

// 導出函數供外部使用
defineExpose({ updateScreenText, scrollBack })

// 舊的更新函數（保留相容性）
function updateScreenTextLegacy(text) {
  if (!screenTextMaterial || !laptop) return
  
  // 釋放舊紋理
  if (screenTextMaterial.map) {
    screenTextMaterial.map.dispose()
  }
  
  // 創建新紋理
  const newTexture = createScreenTextTexture(text)
  screenTextMaterial.map = newTexture
  screenTextMaterial.needsUpdate = true
}



// 設置滾動動畫
function setupScrollAnimation() {
  // 確保 ScrollTrigger 使用正確的滾動容器
  ScrollTrigger.scrollerProxy(scrollContainer.value, {
    scrollTop(value) {
      if (arguments.length) {
        scrollContainer.value.scrollTop = value
      }
      return scrollContainer.value.scrollTop
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight
      }
    }
  })

  // 直接監聽滾動事件來追蹤 scrollProgress（確保始終同步）
  scrollContainer.value.addEventListener('scroll', () => {
    const container = scrollContainer.value
    const maxScroll = container.scrollHeight - container.clientHeight
    scrollProgress = maxScroll > 0 ? container.scrollTop / maxScroll : 0
    
    // 當滾動時禁用拖曳並改變游標
    if (scrollProgress > 0.01) {
      dragControl.enabled = false
      dragControl.isDragging = false
      // 滾動時將游標改為 default
      if (canvas.value) {
        canvas.value.style.cursor = 'default'
      }
    } else {
      dragControl.enabled = true
      // 回到頂部時恢復 grab 游標
      if (canvas.value) {
        canvas.value.style.cursor = 'grab'
      }
    }
    
    ScrollTrigger.update()
  })

  // 創建主時間軸
  gsap.timeline({
    scrollTrigger: {
      trigger: '.scroll-content',
      scroller: scrollContainer.value,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 3,
      onUpdate: (self) => {
        updateScene(self.progress)
      },
    },
  })
}

// 根據滾動進度更新場景
function updateScene(progress) {
  scrollProgress = progress
  
  // 當滾動開始時，禁用拖曳並將筆電歸位
  if (progress > 0.01) {
    dragControl.enabled = false
    dragControl.isDragging = false
    
    // 平滑歸位到中心
    dragControl.rotationX *= 0.8
    dragControl.rotationY *= 0.8
    dragControl.velocityX = 0
    dragControl.velocityY = 0
  } else {
    // 回到頂部時重新啟用拖曳
    dragControl.enabled = true
  }

  // 階段 1: 0% - 15% 文字淡出
  if (progress <= 0.15) {
    const textProgress = progress / 0.15
    if (screenTextMaterial) {
      screenTextMaterial.opacity = 1 - textProgress
    }
  } else {
    if (screenTextMaterial) {
      screenTextMaterial.opacity = 0
    }
  }

  // 階段 2: 15% - 100% Zoom In 進入螢幕
  if (progress > 0.15) {
    const zoomProgress = (progress - 0.15) / 0.85

    // 相機移動向螢幕
    camera.position.z = 6 - zoomProgress * 7.5
    camera.position.y = 2 - zoomProgress * 0.5
    
    // 調整看向的目標點
    const lookAtY = 1 + zoomProgress * 0.6
    camera.lookAt(0, lookAtY, -1.4)

    // 米黃色覆蓋層淡入
    if (beigeOverlay.value) {
      const overlayProgress = Math.max(0, (zoomProgress - 0.7) / 0.3)
      beigeOverlay.value.style.opacity = overlayProgress
    }

    // 持續通知父元件滾動進度
    emit('scroll-progress', progress)
  } else {
    camera.position.z = 6
    camera.position.y = 2
    camera.lookAt(0, 1, 0)
    
    if (beigeOverlay.value) {
      beigeOverlay.value.style.opacity = 0
    }

    emit('scroll-progress', progress)
  }
}

// 渲染循環
function animate() {
  animationId = requestAnimationFrame(animate)
  
  // 拖曳旋轉控制（只在啟用且沒有滾動時）
  if (laptop && dragControl.enabled && scrollProgress < 0.01) {
    // 應用慣性效果
    if (!dragControl.isDragging) {
      dragControl.velocityX *= 0.95
      dragControl.velocityY *= 0.95
      dragControl.rotationX += dragControl.velocityX
      dragControl.rotationY += dragControl.velocityY
    }
    
    // 限制上下旋轉範圍
    dragControl.rotationX = Math.max(-0.5, Math.min(0.5, dragControl.rotationX))
    
    laptop.rotation.x = dragControl.rotationX
    laptop.rotation.y = dragControl.rotationY
  }
  // 滾動時強制歸位到中心
  else if (laptop && scrollProgress >= 0.01) {
    // 每幀將旋轉值向 0 插值（強力歸位）
    const lerpFactor = 0.15 // 歸位速度
    dragControl.rotationX *= (1 - lerpFactor)
    dragControl.rotationY *= (1 - lerpFactor)
    
    // 當接近 0 時直接設為 0
    if (Math.abs(dragControl.rotationX) < 0.001) dragControl.rotationX = 0
    if (Math.abs(dragControl.rotationY) < 0.001) dragControl.rotationY = 0
    
    laptop.rotation.x = dragControl.rotationX
    laptop.rotation.y = dragControl.rotationY
  }
  
  renderer.render(scene, camera)
}

// 設置拖曳旋轉
function setupDragRotation() {
  const canvasEl = canvas.value
  canvasEl.addEventListener('mousedown', onMouseDown)
  window.addEventListener('mouseup', onMouseUp)
  window.addEventListener('mousemove', onMouseMove)
  
  // 觸控支援
  canvasEl.addEventListener('touchstart', onTouchStart, { passive: false })
  window.addEventListener('touchend', onTouchEnd)
  window.addEventListener('touchmove', onTouchMove, { passive: false })
  
  // 偵測滾輪：往下滾時自動 tween 到底部（一氣呵成的 zoom in）
  canvasEl.addEventListener('wheel', (event) => {
    event.preventDefault()
    if (isAutoScrolling) return

    if (event.deltaY > 0) {
      // 往下滾 → 自動飛進螢幕
      autoScrollToBottom()
    } else {
      // 往上滾 → 正常回捲
      scrollContainer.value.scrollTop += event.deltaY
    }
  }, { passive: false })
  
  // 設置初始游標
  canvasEl.style.cursor = 'grab'
}

// 滑鼠按下
function onMouseDown(event) {
  if (!dragControl.enabled) return
  
  dragControl.isDragging = true
  dragControl.previousX = event.clientX
  dragControl.previousY = event.clientY
  dragControl.velocityX = 0
  dragControl.velocityY = 0
  canvas.value.style.cursor = 'grabbing'
}

// 滑鼠放開
function onMouseUp() {
  dragControl.isDragging = false
  if (dragControl.enabled) {
    canvas.value.style.cursor = 'grab'
  }
}

// 滑鼠移動處理
function onMouseMove(event) {
  if (!dragControl.isDragging || !dragControl.enabled) return
  
  const deltaX = event.clientX - dragControl.previousX
  const deltaY = event.clientY - dragControl.previousY
  
  // 更新旋轉和速度
  dragControl.velocityY = deltaX * 0.005
  dragControl.velocityX = deltaY * 0.003
  dragControl.rotationY += dragControl.velocityY
  dragControl.rotationX += dragControl.velocityX
  
  dragControl.previousX = event.clientX
  dragControl.previousY = event.clientY
}

// 觸控開始
function onTouchStart(event) {
  if (!dragControl.enabled) return
  if (event.touches.length === 1) {
    event.preventDefault()
    dragControl.isDragging = true
    dragControl.previousX = event.touches[0].clientX
    dragControl.previousY = event.touches[0].clientY
    dragControl.velocityX = 0
    dragControl.velocityY = 0
  }
}

// 觸控結束
function onTouchEnd() {
  dragControl.isDragging = false
}

// 觸控移動
function onTouchMove(event) {
  if (!dragControl.isDragging || !dragControl.enabled || event.touches.length !== 1) return
  event.preventDefault()
  
  const deltaX = event.touches[0].clientX - dragControl.previousX
  const deltaY = event.touches[0].clientY - dragControl.previousY
  
  dragControl.velocityY = deltaX * 0.005
  dragControl.velocityX = deltaY * 0.003
  dragControl.rotationY += dragControl.velocityY
  dragControl.rotationX += dragControl.velocityX
  
  dragControl.previousX = event.touches[0].clientX
  dragControl.previousY = event.touches[0].clientY
}

// 視窗大小變化處理
function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
}

// 生命週期
onMounted(() => {
  initScene()
})

onUnmounted(() => {
  try {
    // 清理動畫循環
    if (animationId) {
      cancelAnimationFrame(animationId)
    }

    // 清理事件監聽器
    window.removeEventListener('resize', onWindowResize)
    window.removeEventListener('mouseup', onMouseUp)
    window.removeEventListener('mousemove', onMouseMove)
    window.removeEventListener('touchend', onTouchEnd)
    window.removeEventListener('touchmove', onTouchMove)

    // 清理 Lottie 動畫
    if (lottieAnim) {
      lottieAnim.destroy()
      lottieAnim = null
    }

    // 清理 ScrollTrigger
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())

    // 釋放 Three.js 資源
    if (renderer) {
      renderer.dispose()
    }
    if (scene) {
      scene.traverse((child) => {
        if (child.isMesh) {
          if (child.geometry) child.geometry.dispose()
          if (child.material) {
            if (child.material.map) child.material.map.dispose()
            child.material.dispose()
          }
        }
      })
    }
  } catch (e) {
    console.warn('Cleanup error (safe to ignore):', e)
  }
})
</script>

<style lang="scss" scoped>
.scroll-container {
  width: 100vw;
  height:100%;
  min-height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
  background-color: #E5ACBF;
}

.scroll-content {
  height: 140vh;
  width: 100%;
  pointer-events: none;
}

.webgl-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.wall-text {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -100%);
  z-index: 0;
  background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 85%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  font-family: 'Rowdies', sans-serif;
  font-size: clamp(1.25rem,16vw,80rem);
  font-weight: 700;
  letter-spacing: 0.1em;
  pointer-events: none;
  user-select: none;
  width: 100%;
  text-align: center;
}

.beige-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #ffffff;
  opacity: 0;
  pointer-events: none;
  z-index: 2;
  transition: opacity 0.1s ease;
}

.scroll-line{
    height: 25vh;
    width: 1px;
    background-color: #fff;
    display: block;
    position: relative;

  }
  .scroll-line::after{
    content: '';
    width: 0.5rem;
    height: 0.5rem;
    background-color: #FFF352;
    border-radius: 50%;
    display: block;
    position: absolute;
    left: 50%;
    top: 0;
    transform: translateX(-50%);
    animation: scroll-down 5s ease forwards infinite;
  }

  @keyframes scroll-down{
    0%{
      top: 0;
    }
    30%{
      opacity: 1;
    }
    100%{
      top: 100%;
      opacity: 0;
    }
  }
  .dec1,.dec2,.dec3{
    position: fixed;
    z-index: 0;
  }
  .dec1{
    top: -15%;
    left: -8%;
  }
    .dec2{
    bottom: -2%;
    left: -5%;
  }
    .dec3{
    bottom: -10%;
    right: -15%;
  }
</style>
