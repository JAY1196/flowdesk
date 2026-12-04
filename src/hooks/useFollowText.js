import { useEffect, useRef, useState } from 'react'

const RADIUS = 280
const MAX_DEG = 10
const LERP = 0.22

function canEnableFollowText() {
  if (typeof window === 'undefined') return false
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return finePointer && !reducedMotion
}

/**
 * Animates per-letter tilt toward the cursor inside containerRef.
 * To remove this effect: delete this file and FollowTextHeadline.jsx,
 * and render a plain <h1> in HeroSection.jsx.
 */
export default function useFollowText(containerRef, letterCount) {
  const [enabled, setEnabled] = useState(canEnableFollowText)
  const letterRefs = useRef([])

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateEnabled = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches)
    }

    pointerQuery.addEventListener('change', updateEnabled)
    motionQuery.addEventListener('change', updateEnabled)
    return () => {
      pointerQuery.removeEventListener('change', updateEnabled)
      motionQuery.removeEventListener('change', updateEnabled)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const container = containerRef.current
    if (!container) return

    let centers = []
    const currentAngles = new Float32Array(letterCount)
    let pointerX = 0
    let pointerY = 0
    let pointerActive = false
    let isVisible = true
    let rafId = 0

    const measureCenters = () => {
      const sx = window.scrollX
      const sy = window.scrollY
      centers = letterRefs.current.slice(0, letterCount).map((el) => {
        if (!el) return null
        const rect = el.getBoundingClientRect()
        return {
          x: rect.left + rect.width / 2 + sx,
          y: rect.top + rect.height / 2 + sy,
        }
      })
    }

    const resetTransforms = () => {
      for (let i = 0; i < letterCount; i += 1) {
        currentAngles[i] = 0
        const el = letterRefs.current[i]
        if (el) el.style.transform = ''
      }
    }

    const tick = () => {
      rafId = 0
      if (!isVisible || document.hidden) return

      let needsAnotherFrame = false

      for (let i = 0; i < letterCount; i += 1) {
        const el = letterRefs.current[i]
        const c = centers[i]
        if (!el || !c) continue

        let target = 0
        if (pointerActive) {
          const dx = pointerX - c.x
          const dy = pointerY - c.y
          const dist = Math.hypot(dx, dy)
          if (dist < RADIUS) {
            const t = 1 - dist / RADIUS
            const eased = t * t * (3 - 2 * t)
            const dir = Math.max(-1, Math.min(1, dx / 120))
            target = dir * eased * MAX_DEG
          }
        }

        const next = currentAngles[i] + (target - currentAngles[i]) * LERP
        if (Math.abs(next) < 0.02 && target === 0) {
          if (currentAngles[i] !== 0) {
            currentAngles[i] = 0
            el.style.transform = ''
          }
        } else {
          currentAngles[i] = next
          el.style.transform = `rotate(${next.toFixed(2)}deg)`
          needsAnotherFrame = true
        }
      }

      if (pointerActive || needsAnotherFrame) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const handlePointerMove = (e) => {
      pointerX = e.pageX
      pointerY = e.pageY
      pointerActive = true
      startLoop()
    }

    const handlePointerLeave = () => {
      pointerActive = false
      startLoop()
    }

    const handleVisibilityChange = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      } else if (!document.hidden && pointerActive) {
        startLoop()
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (!isVisible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        } else if (isVisible && pointerActive) {
          startLoop()
        }
      },
      { threshold: 0 },
    )

    measureCenters()
    observer.observe(container)
    window.addEventListener('resize', measureCenters, { passive: true })
    container.addEventListener('pointermove', handlePointerMove, { passive: true })
    container.addEventListener('pointerleave', handlePointerLeave)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', measureCenters)
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      resetTransforms()
    }
  }, [enabled, containerRef, letterCount])

  return { enabled, letterRefs }
}
