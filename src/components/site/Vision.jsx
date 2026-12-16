import { useRef } from "react"
import { gsap, SplitText, useGSAP, useReveal } from "@/lib/motion"
import { vision } from "@/lib/site-content"

export function Vision() {
  const scope = useRef(null)
  const quote = useRef(null)

  useReveal(scope, { selector: "[data-reveal]", y: 18 })

  // The quote brightens word by word as the section scrolls through.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Opacity only, so it also runs for visitors with reduced motion.
      mm.add("all", () => {
        const split = SplitText.create(quote.current, {
          type: "words",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.words, {
              opacity: 0.14,
              ease: "none",
              stagger: 0.4,
              scrollTrigger: {
                trigger: scope.current,
                start: "top 78%",
                end: "bottom 72%",
                scrub: 0.6,
              },
            }),
        })

        return () => split.revert()
      })

      return () => mm.revert()
    },
    { scope },
  )

  return (
    <section ref={scope} className="bg-mist py-20 lg:py-28">
      <div className="container-page">
        <figure className="mx-auto max-w-3xl text-center">
          <span
            aria-hidden
            data-reveal
            className="font-display block text-5xl leading-none text-blue"
          >
            &ldquo;
          </span>
          <blockquote
            ref={quote}
            className="font-display mt-7 text-[1.45rem] leading-[1.55] text-navy sm:text-[1.9rem]"
          >
            {vision.lead}
            <span className="text-blue-400 italic">{vision.italic}</span>
            {vision.rest}
          </blockquote>
          <figcaption
            data-reveal
            className="mt-10 flex items-center justify-center gap-4"
          >
            <span aria-hidden className="h-px w-10 bg-navy/25" />
            <span className="eyebrow text-navy/70">{vision.caption}</span>
            <span aria-hidden className="h-px w-10 bg-navy/25" />
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
