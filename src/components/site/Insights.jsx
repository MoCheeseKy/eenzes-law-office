import { useRef } from "react"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Display, Eyebrow } from "@/components/site/primitives"
import { useParallax, useReveal } from "@/lib/motion"
import { insights } from "@/lib/site-content"

export function Insights() {
  const scope = useRef(null)
  const { featured } = insights

  useReveal(scope)
  useParallax(scope, { selector: "[data-parallax]", distance: 14 })

  return (
    <section id="insights" ref={scope} className="bg-mist py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <div>
            <Eyebrow index={insights.index} data-reveal>{insights.eyebrow}</Eyebrow>
            <Display
              parts={insights.heading}
              data-reveal
              className="mt-7 text-[2.2rem] text-navy sm:text-[2.9rem]"
            />
          </div>
          <Button
            asChild
            variant="outline"
            data-reveal
            className="h-11 shrink-0 rounded-none border-navy/20 bg-transparent px-5 text-[11.5px] font-medium tracking-wide text-navy transition-transform hover:-translate-y-0.5 hover:bg-navy hover:text-white"
          >
            <a href="#insights">{insights.cta}</a>
          </Button>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Featured */}
          <a
            href="#insights"
            data-reveal
            className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden bg-navy"
          >
            <img
              src={featured.image}
              alt=""
              aria-hidden
              data-parallax
              className="absolute inset-0 size-full scale-110 object-cover opacity-30 transition-transform duration-700 group-hover:scale-115"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/35" />

            <div className="relative p-7 lg:p-9">
              <div className="flex flex-wrap items-center gap-2">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="eyebrow border border-white/25 px-2.5 py-1 text-white/80"
                  >
                    {tag}
                  </span>
                ))}
                <span className="eyebrow text-white/65">{featured.date}</span>
              </div>

              <h3 className="font-display mt-5 max-w-md text-[1.5rem] leading-snug text-white">
                {featured.title}
              </h3>
              <p className="mt-3 text-[12.5px] font-normal text-white/65">
                {featured.summary}
              </p>
            </div>
          </a>

          {/* List */}
          <ul className="flex flex-col">
            {insights.list.map((item, i) => (
              <li
                key={i}
                data-reveal
                className="border-t border-navy/12 first:border-navy/25"
              >
                <a
                  href="#insights"
                  className="group flex items-start justify-between gap-6 py-7 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="eyebrow text-blue">{item.category}</span>
                      <span className="eyebrow text-navy/70">{item.date}</span>
                    </div>
                    <h3 className="font-display mt-3 text-[1.25rem] leading-snug text-navy transition-colors group-hover:text-blue">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] font-normal text-navy/70">
                      {item.summary}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 size-4 shrink-0 text-navy/70 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue"
                    strokeWidth={1.5}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
