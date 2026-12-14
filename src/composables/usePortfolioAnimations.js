import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TRACK_DURATION = 1
const HOLD_DURATION = 0.18

export function getHeaderHeight() {
  return document.querySelector('.site-header')?.offsetHeight || 76
}

export function usePortfolioAnimations({
  pageRef,
  experienceSectionRef,
  experienceViewportRef,
  experienceTrackRef,
  lang,
  isReady = ref(true)
}) {
  let gsapCtx = null
  let gsapMm = null
  let resizeObserver = null
  let heroEntranceTl = null
  let ambientFloats = []
  let statReelsInitialized = false

  function initStatReels() {
    if (statReelsInitialized || !gsapCtx || !pageRef.value) return
    statReelsInitialized = true

    gsapCtx.add(() => {
      const statTracks = pageRef.value.querySelectorAll('.stat-reel-track')
      statTracks.forEach((track, idx) => {
        const target = Number(track.dataset.target) || 0
        const total = target + 1
        gsap.fromTo(
          track,
          { yPercent: 0 },
          {
            yPercent: -(target / total) * 100,
            duration: idx === 0 ? 1.5 : 1.25,
            delay: 0.45 + idx * 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.hero-stats',
              start: 'top 95%',
              once: true
            }
          }
        )
      })
    })
  }

  function playHeroEntrance() {
    if (heroEntranceTl) {
      heroEntranceTl.play(0)
    }
    ambientFloats.forEach((tween) => tween.play(0))
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      initStatReels()
    }
    ScrollTrigger.refresh()
  }

  function getExperienceScrollAmount() {
    if (!experienceTrackRef.value || !experienceViewportRef.value) return 0
    const items = experienceTrackRef.value.querySelectorAll('.experience-item')
    const lastItem = items[items.length - 1]
    if (!lastItem) return 0

    const viewportRect = experienceViewportRef.value.getBoundingClientRect()
    const lastItemCenter = lastItem.offsetLeft + lastItem.offsetWidth / 2
    const targetCenterInViewport = Math.max(
      lastItem.offsetWidth / 2,
      window.innerWidth / 2 - viewportRect.left
    )

    return Math.max(0, lastItemCenter - targetCenterInViewport)
  }

  function initPageAnimations() {
    if (gsapMm) {
      gsapMm.revert()
      gsapMm = null
    }
    if (gsapCtx) {
      gsapCtx.revert()
      gsapCtx = null
    }
    heroEntranceTl = null
    ambientFloats = []
    statReelsInitialized = false
    if (!pageRef.value || !experienceSectionRef.value || !experienceTrackRef.value) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    gsapCtx = gsap.context(() => {
      if (prefersReducedMotion) {
        const statTracks = pageRef.value.querySelectorAll('.stat-reel-track')
        statTracks.forEach((track) => {
          const target = Number(track.dataset.target) || 0
          const total = target + 1
          gsap.set(track, { yPercent: -(target / total) * 100 })
        })
      }

      // 1. Hero & Header Entrance Choreography
      if (!prefersReducedMotion) {
        gsap.set(['.hero-section .contact-btn', '.skill-icon-slot'], { transition: 'none' })
        const heroTl = gsap.timeline({
          paused: !isReady.value,
          defaults: { ease: 'power3.out' }
        })
        heroEntranceTl = heroTl

        heroTl
          .from(
            '.site-header',
            {
              y: -18,
              opacity: 0,
              duration: 0.55,
              clearProps: 'transform,opacity'
            },
            0
          )
          .from(
            '.hero-outline-blob',
            {
              opacity: 0,
              scale: 0.85,
              duration: 0.9,
              clearProps: 'opacity,transform'
            },
            0.05
          )
          .from(
            '.hero-title span',
            {
              y: 32,
              opacity: 0,
              duration: 0.75,
              stagger: 0.12,
              clearProps: 'transform,opacity'
            },
            0.1
          )
          .from(
            '.hero-bio',
            {
              y: 22,
              opacity: 0,
              duration: 0.7,
              clearProps: 'transform,opacity'
            },
            '-=0.45'
          )
          .from(
            '.hero-section .contact-btn',
            {
              y: 18,
              opacity: 0,
              scale: 0.96,
              duration: 0.6,
              clearProps: 'transform,opacity,transition'
            },
            '-=0.45'
          )
          .from(
            '.stat-item',
            {
              y: 20,
              opacity: 0,
              duration: 0.6,
              stagger: 0.12,
              clearProps: 'transform,opacity'
            },
            '-=0.4'
          )
          .from(
            '.portrait-blob-yellow',
            {
              opacity: 0,
              scale: 0.86,
              rotation: -6,
              duration: 0.9,
              clearProps: 'opacity'
            },
            0.18
          )
          .from(
            '.portrait-blob-outline-wrap',
            {
              opacity: 0,
              scale: 0.9,
              rotation: 8,
              duration: 1,
              clearProps: 'opacity'
            },
            0.26
          )
          .from(
            '.portrait-photo-mask',
            {
              opacity: 0,
              y: 26,
              scale: 0.96,
              duration: 0.85,
              clearProps: 'transform,opacity'
            },
            0.24
          )
          .from(
            '.portrait-accent',
            {
              opacity: 0,
              scale: 0.72,
              duration: 0.75,
              stagger: 0.12,
              ease: 'back.out(1.4)',
              clearProps: 'opacity,transform'
            },
            0.34
          )

        // Subtle ambient float for Hero decorative blobs
        ambientFloats = [
          gsap.to('.portrait-blob-yellow', {
            y: -10,
            x: 6,
            rotation: 2.5,
            duration: 4.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            delay: 1.1,
            paused: !isReady.value
          }),
          gsap.to('.portrait-blob-outline-wrap', {
            y: 8,
            x: -7,
            rotation: -2,
            duration: 5.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            delay: 1.3,
            paused: !isReady.value
          }),
          gsap.to('.portrait-accent--left', {
            y: -7,
            x: -4,
            rotation: -4,
            duration: 4.8,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            delay: 1.2,
            paused: !isReady.value
          }),
          gsap.to('.portrait-accent--right', {
            y: 6,
            x: 5,
            rotation: 4,
            duration: 5.2,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            delay: 1.4,
            paused: !isReady.value
          })
        ]

        // 2. Skills Section Editorial Curtain Reveal
        // Each column unveils its icon, title, and description via crisp clip-path wipes.
        const skillsSectionEl = pageRef.value.querySelector('.skills-section')
        const isSkillsInInitialView =
          skillsSectionEl &&
          skillsSectionEl.getBoundingClientRect().top < window.innerHeight * 0.84

        const skillsTl = gsap.timeline(
          isSkillsInInitialView
            ? {}
            : {
                scrollTrigger: {
                  trigger: '.skills-section',
                  start: 'top 84%',
                  once: true
                }
              }
        )

        skillsTl
          .fromTo(
            '.skill-icon-slot',
            { clipPath: 'inset(0% 0% 100% 0%)', y: -12, opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: 'power3.out',
              clearProps: 'clipPath,transform,opacity,transition'
            },
            0
          )
          .fromTo(
            '.skill-title',
            { clipPath: 'inset(0% 0% 100% 0%)', y: -12, opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              opacity: 1,
              duration: 0.58,
              ease: 'power3.out',
              clearProps: 'clipPath,transform,opacity'
            },
            0.08
          )
          .fromTo(
            '.skill-desc',
            { clipPath: 'inset(0% 0% 100% 0%)', y: -14, opacity: 0 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: 'power3.out',
              clearProps: 'clipPath,transform,opacity'
            },
            0.16
          )

        if (isSkillsInInitialView) {
          heroTl.add(skillsTl, 1.05)
        }

        // 3. Experience Section Entrance Reveal
        gsap.from('.experience-title', {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: experienceSectionRef.value,
            start: 'top 82%',
            once: true
          }
        })

        gsap.from('.experience-item', {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: experienceSectionRef.value,
            start: 'top 82%',
            once: true
          }
        })
      }

      // 4. Experience Pinned Horizontal Slider (desktop only; mobile uses native horizontal swipe)
      gsapMm = gsap.matchMedia()
      gsapMm.add('(min-width: 769px)', () => {
        if (experienceViewportRef.value) {
          experienceViewportRef.value.scrollLeft = 0
        }

        const expTl = gsap.timeline({
          scrollTrigger: {
            trigger: experienceSectionRef.value,
            start: 'top top',
            end: () => `+=${Math.max(500, getExperienceScrollAmount() * 1.3)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.4,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        })

        expTl
          .to(experienceTrackRef.value, {
            x: () => -getExperienceScrollAmount(),
            ease: 'none',
            duration: TRACK_DURATION
          })
          .to({}, { duration: HOLD_DURATION })
      })

      // 5. Showcase & Footer Scroll Reveals (after pinned section so pinSpacing is accounted for)
      if (!prefersReducedMotion) {
        gsap.from('.showcase-display-title', {
          y: 42,
          opacity: 0,
          scale: 0.96,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.showcase-section',
            start: 'top 85%',
            once: true
          }
        })

        gsap.set('.project-card', {
          opacity: 0,
          y: 40,
          scale: 0.97,
          transition: 'none'
        })

        ScrollTrigger.batch('.project-card', {
          start: 'top 88%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.72,
              stagger: 0.1,
              ease: 'power3.out',
              overwrite: true,
              clearProps: 'transform,opacity,transition'
            })
          }
        })

        gsap.from('.site-footer', {
          y: 16,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.site-footer',
            start: 'top 98%',
            once: true
          }
        })
      }
    }, pageRef.value)

    if (!prefersReducedMotion && isReady.value) {
      initStatReels()
    }

    ScrollTrigger.refresh()
  }

  watch(isReady, (ready) => {
    if (ready) {
      playHeroEntrance()
    }
  })

  function handleWindowLoad() {
    ScrollTrigger.refresh()
  }

  watch(lang, async () => {
    await nextTick()
    ScrollTrigger.refresh()
  })

  onMounted(() => {
    window.addEventListener('load', handleWindowLoad)

    nextTick(() => {
      initPageAnimations()
      resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh()
      })
      if (experienceViewportRef.value) {
        resizeObserver.observe(experienceViewportRef.value)
      }
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh()
        })
      }
    })
  })

  onUnmounted(() => {
    if (gsapMm) {
      gsapMm.revert()
      gsapMm = null
    }
    if (gsapCtx) {
      gsapCtx.revert()
      gsapCtx = null
    }
    if (resizeObserver) {
      resizeObserver.disconnect()
      resizeObserver = null
    }
    window.removeEventListener('load', handleWindowLoad)
  })
}
