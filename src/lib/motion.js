import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText)

export { gsap, ScrollTrigger, SplitText, useGSAP }

export const EASE = "power3.out"

/** Everything animated is wrapped in this so reduced-motion users get a static page. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)"

/**
 * Fades + lifts every `[data-reveal]` inside `scope` as it scrolls into view.
 * Elements are batched, so items that enter together animate as one stagger.
 */
export function useReveal(
  scope,
  {
    selector = "[data-reveal]",
    y = 28,
    duration = 0.9,
    stagger = 0.09,
    start = "top 85%",
  } = {},
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray(selector, scope.current)
        if (!items.length) return

        gsap.set(items, { opacity: 0, y })

        const triggers = ScrollTrigger.batch(items, {
          start,
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration,
              ease: EASE,
              stagger,
              overwrite: true,
            }),
        })

        return () => triggers.forEach((trigger) => trigger.kill())
      })

      return () => mm.revert()
    },
    { scope },
  )
}

/**
 * Drifts an element as the section scrolls past it. Positive `distance`
 * moves it down (slower than the page), negative moves it up.
 */
export function useParallax(scope, { selector, distance = 12, trigger } = {}) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const target = scope.current?.querySelector(selector)
        if (!target) return

        const tween = gsap.fromTo(
          target,
          { yPercent: -distance / 2 },
          {
            yPercent: distance / 2,
            ease: "none",
            scrollTrigger: {
              trigger: trigger ? scope.current.querySelector(trigger) : scope.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        )

        return () => tween.scrollTrigger?.kill()
      })

      return () => mm.revert()
    },
    { scope },
  )
}

/** Counts a numeric label up from zero, keeping its original digit padding. */
export function countUp(element, { duration = 1.6, delay = 0 } = {}) {
  const raw = element.textContent.trim()
  const target = Number(raw)
  if (Number.isNaN(target)) return null

  const pad = raw.length
  const counter = { value: 0 }

  return gsap.to(counter, {
    value: target,
    duration,
    delay,
    ease: "power2.out",
    onUpdate: () => {
      element.textContent = String(Math.round(counter.value)).padStart(pad, "0")
    },
  })
}
