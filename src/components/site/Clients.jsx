import { useRef } from "react"
import { ArrowRight, Minus } from "lucide-react"
import { Display, Eyebrow } from "@/components/site/primitives"
import { useParallax, useReveal } from "@/lib/motion"
import { clients } from "@/lib/site-content"

export function Clients() {
  const scope = useRef(null)
  useReveal(scope, { stagger: 0.05 })
  useParallax(scope, { selector: "[data-parallax]", distance: 22 })

  return (
    <section
      id="clients"
      ref={scope}
      className="relative overflow-hidden bg-mist py-20 lg:py-28"
    >
      {/* Watermark */}
      <img
        src="/Logo-Navy.png"
        alt=""
        aria-hidden
        data-parallax
        className="pointer-events-none absolute top-6 left-1/2 w-[22rem] -translate-x-1/2 opacity-[0.045] select-none lg:w-[30rem]"
      />
      <span
        aria-hidden
        className="font-display pointer-events-none absolute -bottom-6 left-1/2 w-full -translate-x-1/2 text-center text-[13vw] leading-none tracking-[0.18em] text-navy/[0.045] select-none"
      >
        LAW OFFICE
      </span>

      <div className="container-page relative">
        <Eyebrow index={clients.index} data-reveal>{clients.eyebrow}</Eyebrow>

        <Display
          parts={clients.heading}
          data-reveal
          className="mt-7 max-w-4xl text-[1.85rem] text-navy sm:text-[2.45rem]"
        />

        <ul className="mt-14 grid border-t border-l border-navy/10 bg-white/55 sm:grid-cols-2 lg:grid-cols-4">
          {clients.list.map((name) => (
            <li
              key={name}
              data-reveal
              className="flex min-h-[6.5rem] items-start gap-3 border-r border-b border-navy/10 p-6 transition-colors hover:bg-white"
            >
              <Minus
                className="mt-1 size-3 shrink-0 text-blue-400"
                strokeWidth={2}
              />
              <span className="font-display text-[14.5px] leading-snug text-navy">
                {name}
              </span>
            </li>
          ))}

          <li data-reveal className="border-r border-b border-navy/10">
            <a
              href="#contact"
              className="group flex h-full min-h-[6.5rem] items-center justify-between gap-4 bg-navy p-6 text-white transition-colors hover:bg-navy-700"
            >
              <span className="eyebrow">{clients.cta}</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
