import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useEffect } from "react"

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, SplitText)

export { gsap, ScrollTrigger, SplitText, useGSAP }

export const EASE = "power3.out"

/** Everything animated is wrapped in this so reduced-motion users get a static page. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)"

/**
 * "Reduce motion" is on (Windows turns it on when animation effects are off).
 * Those visitors still get soft opacity fades, just nothing that moves or scales.
 */
export const MOTION_REDUCED = "(prefers-reduced-motion: reduce)"

/**
 * Fades + lifts every `[data-reveal]` inside `scope` as it scrolls into view.
 * Elements are batched, so items that enter together animate as one stagger.
 * With reduced motion the lift is dropped and only the fade remains.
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

      mm.add({ full: MOTION_OK, reduced: MOTION_REDUCED }, (context) => {
        const items = gsap.utils.toArray(selector, scope.current)
        if (!items.length) return

        const lift = context.conditions.full ? y : 0
        gsap.set(items, { opacity: 0, y: lift })

        const triggers = ScrollTrigger.batch(items, {
          start,
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              opacity: 1,
              y: 0,
              duration: lift ? duration : 0.8,
              ease: lift ? EASE : "power1.out",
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

/**
 * Animates every in-page link (`href="#section"`) to its section instead of
 * jumping, leaving room for the sticky header. If a dialog or the mobile menu
 * is closing, it waits until the page can scroll again before moving.
 */
export function useAnchorScroll() {
  useEffect(() => {
    const reduced = window.matchMedia(MOTION_REDUCED)
    const headerHeight = () => document.querySelector("header")?.offsetHeight ?? 0
    const scrollLocked = () =>
      document.body.hasAttribute("data-scroll-locked") ||
      getComputedStyle(document.body).overflow === "hidden"

    const scrollToSection = (section, animate) => {
      const y =
        section.id === "top"
          ? 0
          : section.getBoundingClientRect().top + window.scrollY - headerHeight()
      gsap.to(window, {
        scrollTo: { y, autoKill: true },
        duration: animate ? (reduced.matches ? 0.8 : 1.1) : 0,
        ease: reduced.matches ? "power1.inOut" : "power3.inOut",
        overwrite: true,
        onComplete: () => {
          // Move keyboard focus along without a second jump.
          if (!section.hasAttribute("tabindex")) section.setAttribute("tabindex", "-1")
          section.focus({ preventScroll: true })
        },
      })
    }

    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest?.('a[href^="#"]')
      const id = link?.getAttribute("href").slice(1)
      const section = id && document.getElementById(id)
      if (!section) return

      event.preventDefault()
      history.pushState(null, "", `#${id}`)

      const started = performance.now()
      const whenUnlocked = () => {
        if (scrollLocked() && performance.now() - started < 1200) {
          requestAnimationFrame(whenUnlocked)
        } else {
          scrollToSection(section, true)
        }
      }
      whenUnlocked()
    }

    // Opening the site from a link such as /#contact: correct the position once
    // images and fonts have settled, since the browser's first jump happens early.
    const fixInitialHash = () => {
      const section = location.hash && document.getElementById(location.hash.slice(1))
      const [nav] = performance.getEntriesByType("navigation")
      if (section && nav?.type !== "reload" && nav?.type !== "back_forward") {
        scrollToSection(section, false)
      }
    }

    document.addEventListener("click", onClick)
    if (document.readyState === "complete") fixInitialHash()
    else window.addEventListener("load", fixInitialHash, { once: true })

    return () => {
      document.removeEventListener("click", onClick)
      window.removeEventListener("load", fixInitialHash)
    }
  }, [])
}
