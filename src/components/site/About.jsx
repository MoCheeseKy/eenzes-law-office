import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Display, Eyebrow } from "@/components/site/primitives"
import { useParallax, useReveal } from "@/lib/motion"
import { about, firm } from "@/lib/site-content"

export function About() {
  const scope = useRef(null)
  useReveal(scope)
  useParallax(scope, { selector: "[data-parallax]", distance: 10 })

  return (
    <section id="about" ref={scope} className="bg-background py-20 lg:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Photo with overlapping quote card */}
        <div className="relative lg:pr-16 lg:pb-16">
          <div data-reveal className="overflow-hidden">
            <img
              src="/Foto-Perpustakaan.jpg"
              alt="Law library at Eenzes Law Office"
              data-parallax
              className="aspect-4/5 w-full scale-110 object-cover"
              loading="lazy"
            />
          </div>
          <figure data-reveal className="relative -mt-24 ml-10 bg-blue p-7 text-white sm:absolute sm:right-0 sm:bottom-0 sm:mt-0 sm:ml-0 sm:max-w-[16.5rem]">
            <blockquote className="font-display text-[17px] leading-snug italic">
              “{about.pullQuote}”
            </blockquote>
            <figcaption className="mt-5">
              <span aria-hidden className="mb-3 block h-px w-8 bg-white/40" />
              <span className="eyebrow text-white/65">
                {about.pullQuoteSource}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Copy */}
        <div>
          <Eyebrow index={about.index} data-reveal>{about.eyebrow}</Eyebrow>

          <Display
            parts={about.heading}
            data-reveal
            className="mt-7 text-[2rem] text-navy sm:text-[2.4rem]"
          />

          <p data-reveal className="mt-6 max-w-xl text-[16px] leading-[1.75] font-normal text-navy/70">
            {about.body}
          </p>

          <ul className="mt-10">
            {about.principles.map((item) => (
              <li
                key={item.index}
                data-reveal
                className="flex gap-6 border-t border-navy/10 py-5"
              >
                <span className="font-display pt-0.5 text-[15px] text-blue">
                  {item.index}
                </span>
                <div>
                  <h3 className="text-[16px] font-medium text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed font-normal text-navy/70">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <Button
            asChild
            data-reveal
            className="group mt-9 h-12 rounded-none bg-navy px-6 text-[13.5px] font-medium tracking-wide text-white transition-transform hover:-translate-y-0.5 hover:bg-navy-700"
          >
            <a
              href={`${firm.whatsappUrl}?text=${encodeURIComponent(about.ctaMessage)}`}
              target="_blank"
              rel="noreferrer"
            >
              {about.cta}
              <ArrowRight className="ml-6 size-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
