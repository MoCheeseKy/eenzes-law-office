import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Eyebrow } from "@/components/site/primitives"
import { countUp, EASE, gsap, MOTION_OK, MOTION_REDUCED, SplitText, useGSAP } from "@/lib/motion"
import { hero, stats } from "@/lib/site-content"

export function Hero() {
  const scope = useRef(null)
  const headline = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Full intro with movement; with "reduce motion" on (Windows turns it on
      // when animation effects are off) the same sequence plays as plain fades.
      mm.add({ full: MOTION_OK, reduced: MOTION_REDUCED }, (context) => {
        const move = context.conditions.full
        const q = gsap.utils.selector(scope)

        gsap.set(q("[data-hero-fade], [data-hero-stat]"), { opacity: 0, y: move ? 24 : 0 })
        gsap.set(q("[data-eyebrow-rule]"), move
          ? { scaleX: 0, transformOrigin: "left center" }
          : { opacity: 0 })

        const tl = gsap.timeline({ defaults: { ease: move ? EASE : "power1.out" } })

        tl.from(q("[data-hero-image]"), move
          ? { opacity: 0, scale: 1.12, xPercent: 4, duration: 2, ease: "power2.out" }
          : { opacity: 0, duration: 1.6 })
          .to(q("[data-eyebrow-rule]"), move ? { scaleX: 1, duration: 0.7 } : { opacity: 1, duration: 0.7 }, 0.15)
          .to(q("[data-hero-eyebrow]"), { opacity: 1, y: 0, duration: 0.7 }, 0.25)

        // Headline reveals line by line — rising from behind a mask, or fading
        // in with reduced motion. The tween stays standalone so SplitText can
        // revert just it when it re-splits.
        const split = SplitText.create(headline.current, {
          type: "lines",
          mask: move ? "lines" : undefined,
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, move
              ? { yPercent: 110, duration: 1.1, stagger: 0.11, delay: 0.35, ease: "power4.out" }
              : { opacity: 0, duration: 0.9, stagger: 0.15, delay: 0.35, ease: "power1.out" }),
        })

        tl.to(
          q("[data-hero-body], [data-hero-actions]"),
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 },
          0.85,
        ).to(
          q("[data-hero-stat]"),
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.09 },
          1.05,
        )

        // Numbers tick up once the strip is in place.
        q("[data-count]").forEach((el, i) => {
          const tween = countUp(el, { duration: 1.5 })
          if (tween) tl.add(tween, 1.1 + i * 0.09)
        })

        // The statue drifts while the hero scrolls away (not with reduced motion).
        const parallax = move
          ? gsap.to(q("[data-hero-image]"), {
              yPercent: 9,
              ease: "none",
              scrollTrigger: {
                trigger: scope.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            })
          : null

        return () => {
          tl.kill()
          split.revert()
          parallax?.scrollTrigger?.kill()
        }
      })

      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section
      id="top"
      ref={scope}
      // Absorbs the nav bar (-mt-20 pt-20) and, from md up, leaves room for the
      // contact strip, so strip + nav + hero fill exactly one screen.
      className="relative -mt-20 flex min-h-svh flex-col overflow-hidden bg-navy pt-20 md:min-h-[calc(100svh-var(--topbar-h))]"
    >
      {/* Lady Justice — clipped so the slightly enlarged photo (scale-105) can't
          poke out past the dark gradient and cut through the headline. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full overflow-hidden select-none lg:w-[62%]">
        <img
          src="/Hero-Patung-Lady-Justice.png"
          alt=""
          aria-hidden
          data-hero-image
          className="h-full w-full scale-105 object-cover object-[60%_18%] opacity-35 mix-blend-luminosity lg:opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/25 lg:via-navy/55" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy to-transparent" />
      </div>

      <div className="container-page relative flex flex-1 flex-col">
        <div className="flex max-w-2xl flex-1 flex-col justify-center py-8 sm:py-12 lg:py-16">
          <Eyebrow tone="light" data-hero-eyebrow data-hero-fade>
            {hero.eyebrow}
          </Eyebrow>

          <h1
            ref={headline}
            className="display-serif mt-6 text-[2.05rem] text-white sm:mt-8 sm:text-5xl lg:text-[4.1rem]"
          >
            {hero.titleLines.map((line, i) => (
              <span key={i} className="block">
                <span className={line.italic ? "italic text-white/80" : ""}>
                  {line.text}
                </span>
                {line.suffix ?? ""}
              </span>
            ))}
          </h1>

          <p
            data-hero-body
            data-hero-fade
            className="mt-5 max-w-xl text-[16px] leading-relaxed font-normal text-white/65 sm:mt-7 sm:text-[17px]"
          >
            {hero.body}
          </p>

          <div
            data-hero-actions
            data-hero-fade
            className="mt-7 flex flex-wrap items-center gap-3 sm:mt-10"
          >
            <Button
              asChild
              className="group h-12 rounded-none bg-white px-6 text-[13.5px] font-medium tracking-wide text-navy transition-transform hover:-translate-y-0.5 hover:bg-white/90"
            >
              <a href="#contact">
                {hero.primaryCta}
                <ArrowRight className="ml-6 size-3.5 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-none border-white/25 bg-transparent px-6 text-[13.5px] font-medium tracking-wide text-white transition-transform hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
            >
              <a href="#expertise">{hero.secondaryCta}</a>
            </Button>
          </div>
        </div>

        {/* Stats strip */}
        <dl className="grid grid-cols-2 border-t border-white/12 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              data-hero-stat
              className={[
                "py-5 sm:py-8 lg:py-10",
                i % 2 === 1 ? "border-l border-white/12 pl-6" : "",
                "lg:border-l lg:border-white/12 lg:pl-8",
                i === 0 ? "lg:border-l-0 lg:pl-0" : "",
              ].join(" ")}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span
                  data-count
                  className="font-display block text-2xl font-medium tabular-nums text-white sm:text-3xl lg:text-[2.6rem]"
                >
                  {stat.value}
                </span>
                <span className="eyebrow mt-2 block text-white/65 sm:mt-3">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
