import { useEffect, useRef } from "react"

/**
 * Calls `callback(deltaSeconds)` every animation frame while `ref` is on screen.
 * Frames stop entirely when the element is scrolled out of view.
 */
export const useFrame = (ref, callback) => {
  const latest = useRef(callback)
  useEffect(() => {
    latest.current = callback
  })

  useEffect(() => {
    const element = ref.current
    if (!element) return
    let frame = 0
    let previous = 0

    const tick = (now) => {
      // Clamp so a background tab does not cause a jump when it returns.
      const delta = Math.min((now - previous) / 1000, 0.05)
      previous = now
      latest.current(delta)
      frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        previous = performance.now()
        frame = requestAnimationFrame(tick)
      }
    })
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [ref])
}
