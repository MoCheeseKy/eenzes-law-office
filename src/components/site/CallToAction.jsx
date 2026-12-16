import { useRef } from "react"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Display } from "@/components/site/primitives"
import { useParallax, useReveal } from "@/lib/motion"
import { careers, consultation, firm } from "@/lib/site-content"

export function CallToAction() {
  const scope = useRef(null)
  useReveal(scope, { stagger: 0.14 })
  useParallax(scope, { selector: "[data-parallax]", distance: 16 })

  return (
    <section id="careers" ref={scope} className="bg-background py-20 lg:py-28">
      <div className="container-page grid gap-8">
        {/* Careers */}
        <div data-reveal className="border-t-2 border-navy bg-mist p-9 lg:p-11">
          <span className="eyebrow text-blue">{careers.eyebrow}</span>
          <Display
            parts={careers.heading}
            as="h2"
            className="mt-5 text-[1.75rem] text-navy sm:text-[2.1rem]"
          />
          <p className="mt-5 max-w-md text-[12.5px] leading-[1.9] font-light text-navy/60">
            {careers.body}
          </p>
          <Button
            asChild
            className="mt-8 h-11 rounded-none bg-blue px-6 text-[12px] font-medium tracking-wide text-white transition-transform hover:-translate-y-0.5 hover:bg-blue-600"
          >
            <a href={`mailto:${firm.email}?subject=Application%20—%20Eenzes%20Law%20Office`}>
              {careers.cta}
            </a>
          </Button>
        </div>

        {/* Consultation */}
        <div
          id="contact"
          data-reveal
          className="relative scroll-mt-28 overflow-hidden bg-navy p-9 lg:p-11"
        >
          <img
            src="/Hero-Patung-Lady-Justice.png"
            alt=""
            aria-hidden
            data-parallax
            className="pointer-events-none absolute -top-10 right-0 h-[130%] w-auto opacity-20 mix-blend-luminosity select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent" />

          <div className="relative">
            <span className="eyebrow text-white/50">{consultation.eyebrow}</span>
            <Display
              parts={consultation.heading}
              as="h2"
              tone="light"
              className="mt-5 text-[1.75rem] text-white sm:text-[2.1rem]"
            />
            <p className="mt-5 max-w-sm text-[12.5px] leading-[1.9] font-light text-white/60">
              {consultation.body}
            </p>

            {/* "Book a consultation" is hidden for now; WhatsApp is the only
                route while the contact form is out. */}
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-11 rounded-none bg-white px-6 text-[12px] font-medium tracking-wide text-navy transition-transform hover:-translate-y-0.5 hover:bg-white/90"
              >
                <a href={firm.whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle className="mr-2 size-3.5" strokeWidth={1.5} />
                  {consultation.secondaryCta}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
