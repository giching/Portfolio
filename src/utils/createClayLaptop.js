import * as THREE from 'three'

/**
 * 創建 MacBook Pro 風格的銀色筆記型電腦 3D 模型
 * @returns {THREE.Group} 筆電模型群組
 */
export function createClayLaptop() {
  const laptop = new THREE.Group()

  // MacBook Pro 銀色鋁合金材質
  const aluminumMaterial = new THREE.MeshStandardMaterial({
    color: 0xb8b8bc,
    roughness: 0.35,
    metalness: 0.6,
  })

  // 深色邊框材質
  const darkBezelMaterial = new THREE.MeshStandardMaterial({
    color: 0x2a2a2a,
    roughness: 0.3,
    metalness: 0.1,
  })

  // 螢幕材質 - 深灰色（接近關機狀態）
  const screenMaterial = new THREE.MeshStandardMaterial({
    color: 0x3a3a3a,
    roughness: 0.05,
    metalness: 0.1,
  })

  // 黑色鍵盤按鍵材質
  const keyMaterial = new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    roughness: 0.7,
    metalness: 0.05,
  })

  // 觸控板材質 - 略淺的銀色
  const touchpadMaterial = new THREE.MeshStandardMaterial({
    color: 0xa8a8ac,
    roughness: 0.25,
    metalness: 0.4,
  })

  // === 底座（更薄的設計）===
  const baseThickness = 0.12
  const baseWidth = 4.2
  const baseDepth = 2.8

  // 主底座
  const baseGeometry = new THREE.BoxGeometry(baseWidth, baseThickness, baseDepth)
  baseGeometry.translate(0, baseThickness / 2, 0)
  const base = new THREE.Mesh(baseGeometry, aluminumMaterial)
  base.castShadow = true
  base.receiveShadow = true
  laptop.add(base)

  // 底座前緣圓角（更細）
  const frontEdgeGeometry = new THREE.CylinderGeometry(0.06, 0.06, baseWidth, 20)
  frontEdgeGeometry.rotateZ(Math.PI / 2)
  const frontEdge = new THREE.Mesh(frontEdgeGeometry, aluminumMaterial)
  frontEdge.position.set(0, 0.06, baseDepth / 2)
  frontEdge.castShadow = true
  laptop.add(frontEdge)

  // === 鍵盤區域 ===
  const keyboardAreaWidth = 3.4
  const keyboardAreaDepth = 1.3

  // 鍵盤凹槽背景
  const keyboardBase = new THREE.Mesh(
    new THREE.BoxGeometry(keyboardAreaWidth, 0.01, keyboardAreaDepth),
    new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      roughness: 0.8,
      metalness: 0.0,
    })
  )
  keyboardBase.position.set(0, baseThickness + 0.005, -0.35)
  laptop.add(keyboardBase)

  // 鍵盤按鍵 - 更精細的排列
  const keyRows = 5
  const keyCols = 12
  const keyWidth = 0.24
  const keyHeight = 0.03
  const keyDepth = 0.22
  const keyGap = 0.025

  for (let row = 0; row < keyRows; row++) {
    for (let col = 0; col < keyCols; col++) {
      // 跳過一些位置模擬實際鍵盤佈局
      if (row === 0 && (col === 0 || col === 11)) continue

      const keyGeometry = new THREE.BoxGeometry(keyWidth, keyHeight, keyDepth)
      const key = new THREE.Mesh(keyGeometry, keyMaterial)

      const startX = -1.55
      const startZ = -0.9

      key.position.set(
        startX + col * (keyWidth + keyGap),
        baseThickness + keyHeight / 2 + 0.01,
        startZ + row * (keyDepth + keyGap)
      )
      key.castShadow = true
      laptop.add(key)
    }
  }

  // 空白鍵（較大）
  const spacebarGeometry = new THREE.BoxGeometry(1.5, keyHeight, keyDepth)
  const spacebar = new THREE.Mesh(spacebarGeometry, keyMaterial)
  spacebar.position.set(0, baseThickness + keyHeight / 2 + 0.01, -0.9 + 4 * (keyDepth + keyGap))
  spacebar.castShadow = true
  laptop.add(spacebar)

  // === 觸控板 ===
  const touchpadWidth = 1.4
  const touchpadDepth = 0.9
  const touchpadGeometry = new THREE.BoxGeometry(touchpadWidth, 0.008, touchpadDepth)
  const touchpad = new THREE.Mesh(touchpadGeometry, touchpadMaterial)
  touchpad.position.set(0, baseThickness + 0.004, 0.85)
  laptop.add(touchpad)

  // === 螢幕部分 ===
  const screenWidth = 4.0
  const screenHeight = 2.6
  const screenThickness = 0.08

  // 螢幕框架群組（方便後續旋轉）
  const screenGroup = new THREE.Group()
  screenGroup.position.set(0, baseThickness, -baseDepth / 2 + 0.1)

  // 螢幕外框（銀色邊框較細）
  const screenFrameGeometry = new THREE.BoxGeometry(screenWidth, screenHeight, screenThickness)
  const screenFrame = new THREE.Mesh(screenFrameGeometry, aluminumMaterial)
  screenFrame.position.set(0, screenHeight / 2 + 0.05, -screenThickness / 2)
  screenFrame.castShadow = true
  screenGroup.add(screenFrame)

  // 黑色邊框（bezel）
  const bezelThickness = 0.12
  const bezelGeometry = new THREE.BoxGeometry(
    screenWidth - 0.08,
    screenHeight - 0.08,
    0.01
  )
  const bezel = new THREE.Mesh(bezelGeometry, darkBezelMaterial)
  bezel.position.set(0, screenHeight / 2 + 0.05, 0.01)
  screenGroup.add(bezel)

  // 螢幕顯示區域
  const displayWidth = screenWidth - 0.35
  const displayHeight = screenHeight - 0.3
  const screenDisplayGeometry = new THREE.PlaneGeometry(displayWidth, displayHeight)
  const screenDisplay = new THREE.Mesh(screenDisplayGeometry, screenMaterial)
  screenDisplay.position.set(0, screenHeight / 2 + 0.05, 0.02)
  screenDisplay.name = 'screenDisplay'
  screenGroup.add(screenDisplay)

  // 攝像頭（螢幕頂部中央的小點）
  const cameraGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.01, 16)
  cameraGeometry.rotateX(Math.PI / 2)
  const cameraDot = new THREE.Mesh(cameraGeometry, new THREE.MeshStandardMaterial({
    color: 0x1a1a1a,
    roughness: 0.3,
    metalness: 0.1,
  }))
  cameraDot.position.set(0, screenHeight - 0.08, 0.015)
  screenGroup.add(cameraDot)

  // 螢幕稍微向後傾斜（約 100 度打開角度）
  screenGroup.rotation.x = -0.15

  laptop.add(screenGroup)

  // 儲存螢幕顯示區域的參考，方便後續添加文字
  laptop.userData.screenDisplay = screenDisplay

  return laptop
}

/**
 * 創建螢幕上的文字紋理
 * @param {string} text 要顯示的文字
 * @returns {THREE.CanvasTexture} Canvas 紋理
 */
export function createScreenTextTexture(text = 'hello, there!') {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 340
  const ctx = canvas.getContext('2d')

  // 深色背景
  ctx.fillStyle = '#1a1a2e'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // 文字樣式
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 48px Arial, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // 繪製文字
  ctx.fillText(text, canvas.width / 2, canvas.height / 2)

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true

  return texture
}

/**
 * 更新螢幕內容為米黃色背景
 * @returns {THREE.CanvasTexture} Canvas 紋理
 */
export function createBeigeScreenTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 340
  const ctx = canvas.getContext('2d')

  // 米黃色背景
  ctx.fillStyle = '#f5f0e1'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true

  return texture
}
