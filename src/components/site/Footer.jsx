import { useRef } from "react"
import { ArrowUp } from "lucide-react"
import { useReveal } from "@/lib/motion"
import { firm, footer } from "@/lib/site-content"

export function Footer() {
  const scope = useRef(null)
  const year = new Date().getFullYear()

  useReveal(scope, { y: 20, stagger: 0.07 })

  return (
    <footer ref={scope} className="bg-navy-deep text-white/65">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] lg:gap-10 lg:py-20">
        <div data-reveal>
          <img
            src="/Logo-Putih.png"
            alt={firm.name}
            className="h-11 w-auto"
            loading="lazy"
          />
          <p className="mt-6 max-w-xs text-[14px] leading-[1.9] font-normal">
            {firm.tagline}
          </p>
        </div>

        {footer.columns.map((column) => (
          <nav key={column.title} data-reveal aria-label={column.title}>
            <h2 className="eyebrow text-white/80">{column.title}</h2>
            <ul className="mt-5 space-y-3">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] font-normal transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div data-reveal>
          <h2 className="eyebrow text-white/80">Contact</h2>
          <ul className="mt-5 space-y-3 text-[14px] font-normal">
            <li>{firm.address.short}</li>
            <li>
              <a
                href={firm.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-white"
              >
                {firm.phonePrimary}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${firm.email}`}
                className="transition-colors hover:text-white"
              >
                {firm.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-start justify-between gap-4 py-6 text-[12.5px] font-normal sm:flex-row sm:items-center">
          <p>
            © {year} {firm.name}. {footer.legal}
          </p>
          <a
            href="#top"
            className="group eyebrow flex items-center gap-2 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp
              className="size-3 transition-transform group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
