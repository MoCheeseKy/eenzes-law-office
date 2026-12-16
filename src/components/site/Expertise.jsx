import { useRef } from "react"
import {
  ArrowRight,
  FilePen,
  Handshake,
  Landmark,
  Lightbulb,
  MessagesSquare,
  Scale,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Display, Eyebrow } from "@/components/site/primitives"
import { useReveal } from "@/lib/motion"
import { expertise } from "@/lib/site-content"

const icons = {
  FilePen,
  Search,
  Handshake,
  Scale,
  Users,
  Landmark,
  ShieldCheck,
  MessagesSquare,
  Lightbulb,
}

export function Expertise() {
  const scope = useRef(null)
  useReveal(scope, { stagger: 0.06 })

  return (
    <section id="expertise" ref={scope} className="bg-background py-20 lg:py-28">
      <div className="container-page">
        <Eyebrow index={expertise.index} data-reveal>{expertise.eyebrow}</Eyebrow>

        <Display
          parts={expertise.heading}
          data-reveal
          className="mt-7 text-[2.2rem] text-navy sm:text-[2.9rem]"
        />

        <div className="mt-6 flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-end">
          <p data-reveal className="max-w-xl text-[13.5px] leading-[1.9] font-light text-navy/60">
            {expertise.body}
          </p>
          <Button
            asChild
            variant="outline"
            data-reveal
            className="group h-12 shrink-0 rounded-none border-navy/20 px-6 text-[12.5px] font-medium tracking-wide text-navy transition-transform hover:-translate-y-0.5 hover:bg-navy hover:text-white"
          >
            <a href="#contact">
              {expertise.cta}
              <ArrowRight className="ml-6 size-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>

        <ul className="mt-14 grid border-t border-l border-navy/10 sm:grid-cols-2 lg:grid-cols-3">
          {expertise.items.map((item) => {
            const Icon = icons[item.icon] ?? Scale
            return (
              <li
                key={item.index}
                data-reveal
                className="group relative flex min-h-[15.5rem] flex-col justify-between border-r border-b border-navy/10 p-7 transition-colors hover:bg-mist lg:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-10 items-center justify-center rounded-full border border-navy/12 text-blue transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-blue/35 group-hover:bg-white group-hover:shadow-sm">
                    <Icon className="size-4" strokeWidth={1.4} />
                  </span>
                  <span className="eyebrow text-navy/30">{item.index}</span>
                </div>

                <div className="mt-10">
                  <h3 className="font-display text-[1.2rem] leading-snug text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[12.5px] leading-relaxed font-light text-navy/55">
                    {item.body}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
