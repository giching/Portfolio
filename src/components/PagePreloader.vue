<template>
  <div ref="overlayRef" class="site-preloader" aria-hidden="true">
    <svg
      ref="svgRef"
      class="preloader-svg"
      viewBox="66 48 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g ref="faceRef">
        <!-- Left eye (drops first -> top dot of C:) -->
        <g ref="leftEyePosRef">
          <g ref="leftEyeScaleRef">
            <circle cx="0" cy="0" r="27.587" fill="currentColor" />
          </g>
        </g>

        <!-- Right eye (drops second, winks -> bottom dot of C:) -->
        <g ref="rightEyePosRef">
          <g ref="rightEyeScaleRef">
            <circle cx="0" cy="0" r="27.587" fill="currentColor" />
          </g>
        </g>

        <!-- Smile curve (draws on -> rotates 90deg CW to become C) -->
        <g transform="translate(0, 33.343)">
          <path
            ref="smilePathRef"
            d="M211.525,213.879C199.782,240.749,197.647,274.293,224.722,292.64C248.47,308.716,283.866,307.984,307.873,292.857C335.896,275.183,336.012,242.711,322.374,215.584"
            fill="none"
            stroke="currentColor"
            stroke-width="35"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </g>
      </g>
    </svg>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'

const emit = defineEmits(['reveal', 'done'])

const VIEWBOX_TOP = 48
const VIEWBOX_SIZE = 400
const EYE_RADIUS = 27.587
const LEFT_EYE_X = 228.413
const RIGHT_EYE_X = 312.707
const EYE_LAND_Y = 167.903
const FACE_PIVOT = '267.2535 247.8005'

const overlayRef = ref(null)
const svgRef = ref(null)
const faceRef = ref(null)
const leftEyePosRef = ref(null)
const leftEyeScaleRef = ref(null)
const rightEyePosRef = ref(null)
const rightEyeScaleRef = ref(null)
const smilePathRef = ref(null)

let gsapCtx = null
let loadFallbackTimer = null

function waitForPageReady() {
  return new Promise((resolve) => {
    if (document.readyState === 'complete') {
      resolve()
      return
    }
    const finish = () => {
      window.removeEventListener('load', finish)
      if (loadFallbackTimer) {
        clearTimeout(loadFallbackTimer)
        loadFallbackTimer = null
      }
      resolve()
    }
    window.addEventListener('load', finish, { once: true })
    loadFallbackTimer = setTimeout(finish, 1500)
  })
}

onMounted(() => {
  if (!overlayRef.value || !svgRef.value) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const pageReadyPromise = waitForPageReady()

  gsapCtx = gsap.context(() => {
    const smileLen = smilePathRef.value.getTotalLength()

    if (prefersReducedMotion) {
      gsap.set(leftEyePosRef.value, { x: LEFT_EYE_X, y: EYE_LAND_Y })
      gsap.set(rightEyePosRef.value, { x: RIGHT_EYE_X, y: EYE_LAND_Y })
      gsap.set(smilePathRef.value, {
        strokeDasharray: smileLen,
        strokeDashoffset: 0,
        autoAlpha: 1
      })
      gsap.set(faceRef.value, { rotation: 90, svgOrigin: FACE_PIVOT })
      gsap.set(svgRef.value, { autoAlpha: 1 })

      gsap.to(overlayRef.value, {
        opacity: 0,
        duration: 0.25,
        delay: 0.2,
        ease: 'power2.out',
        onStart: () => emit('reveal'),
        onComplete: () => emit('done')
      })
      return
    }

    // Compute exact off-screen Y above the top edge of the browser viewport
    const rect = svgRef.value.getBoundingClientRect()
    const svgUnitsPerPx = rect.height > 0 ? VIEWBOX_SIZE / rect.height : 1
    const viewportTopY = VIEWBOX_TOP - rect.top * svgUnitsPerPx
    const offscreenY = viewportTopY - EYE_RADIUS - 48

    // Initial state before revealing SVG
    gsap.set(leftEyePosRef.value, { x: LEFT_EYE_X, y: offscreenY })
    gsap.set(rightEyePosRef.value, { x: RIGHT_EYE_X, y: offscreenY })
    gsap.set([leftEyeScaleRef.value, rightEyeScaleRef.value], {
      scaleX: 1,
      scaleY: 1,
      svgOrigin: '0 0'
    })
    gsap.set(faceRef.value, { rotation: 0, svgOrigin: FACE_PIVOT })
    gsap.set(smilePathRef.value, {
      strokeDasharray: smileLen + 2,
      strokeDashoffset: smileLen + 2,
      autoAlpha: 0
    })
    gsap.set(svgRef.value, { autoAlpha: 1 })

    const playExit = () => {
      if (!overlayRef.value) return
      overlayRef.value.style.pointerEvents = 'none'
      emit('reveal')

      const exitTl = gsap.timeline({
        onComplete: () => emit('done')
      })

      exitTl
        .to(svgRef.value, {
          scale: 0.92,
          y: -18,
          opacity: 0,
          duration: 0.36,
          ease: 'power2.in'
        })
        .to(
          overlayRef.value,
          {
            opacity: 0,
            duration: 0.44,
            ease: 'power2.inOut'
          },
          0.08
        )
    }

    const tl = gsap.timeline({
      onComplete: () => {
        pageReadyPromise.then(playExit)
      }
    })

    // 1. Left eye drops in from outside the top of the screen
    tl.to(
      leftEyePosRef.value,
      {
        y: EYE_LAND_Y,
        duration: 0.52,
        ease: 'back.out(1.28)'
      },
      0
    )
      .to(
        leftEyeScaleRef.value,
        {
          scaleX: 1.12,
          scaleY: 0.86,
          duration: 0.08,
          ease: 'power2.out',
          svgOrigin: '0 0'
        },
        0.38
      )
      .to(
        leftEyeScaleRef.value,
        {
          scaleX: 1,
          scaleY: 1,
          duration: 0.2,
          ease: 'back.out(2)',
          svgOrigin: '0 0'
        },
        0.46
      )

      // 2. Right eye drops in slightly staggered from outside the top of the screen
      .to(
        rightEyePosRef.value,
        {
          y: EYE_LAND_Y,
          duration: 0.52,
          ease: 'back.out(1.28)'
        },
        0.16
      )
      .to(
        rightEyeScaleRef.value,
        {
          scaleX: 1.12,
          scaleY: 0.86,
          duration: 0.08,
          ease: 'power2.out',
          svgOrigin: '0 0'
        },
        0.54
      )
      .to(
        rightEyeScaleRef.value,
        {
          scaleX: 1,
          scaleY: 1,
          duration: 0.2,
          ease: 'back.out(2)',
          svgOrigin: '0 0'
        },
        0.62
      )

      // 3. Both eyes blink together
      .to(
        [leftEyeScaleRef.value, rightEyeScaleRef.value],
        {
          scaleY: 0.06,
          duration: 0.1,
          ease: 'power2.in',
          svgOrigin: '0 0'
        },
        0.86
      )
      .to(
        [leftEyeScaleRef.value, rightEyeScaleRef.value],
        {
          scaleY: 1,
          duration: 0.12,
          ease: 'power2.out',
          svgOrigin: '0 0'
        },
        0.96
      )

      // 4. Smile draws in smoothly from left to right
      .set(smilePathRef.value, { autoAlpha: 1 }, 1.34)
      .to(
        smilePathRef.value,
        {
          strokeDashoffset: 0,
          duration: 0.56,
          ease: 'power2.inOut'
        },
        1.34
      )

      // 5. Right eye playful wink
      .to(
        rightEyeScaleRef.value,
        {
          scaleY: 0.16,
          duration: 0.12,
          ease: 'power2.in',
          svgOrigin: '0 0'
        },
        1.98
      )
      .to(
        rightEyeScaleRef.value,
        {
          scaleY: 1,
          duration: 0.16,
          ease: 'power2.out',
          svgOrigin: '0 0'
        },
        2.1
      )

      // 6. Whole smiley face rotates 90deg clockwise into the C: brand mark (+10 frames @ 30fps after wink)
      .to(
        faceRef.value,
        {
          rotation: 90,
          duration: 0.44,
          ease: 'back.out(1.45)',
          svgOrigin: FACE_PIVOT
        },
        2.71
      )

      // 7. Brief beat holding the C: mark before exiting
      .to({}, { duration: 0.34 })
  }, overlayRef.value)
})

onUnmounted(() => {
  if (loadFallbackTimer) {
    clearTimeout(loadFallbackTimer)
    loadFallbackTimer = null
  }
  if (gsapCtx) {
    gsapCtx.revert()
    gsapCtx = null
  }
})
</script>

<style lang="scss" scoped>
.site-preloader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  background-color: $bg-color-light;
  overflow: hidden;
  user-select: none;
}

.preloader-svg {
  width: min(74vw, 58vh, 520px);
  height: min(74vw, 58vh, 520px);
  color: $primary-color;
  overflow: visible;
  visibility: hidden;
  will-change: transform, opacity;
}
</style>
