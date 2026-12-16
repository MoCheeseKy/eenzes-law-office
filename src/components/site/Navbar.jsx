import { useEffect, useRef, useState } from "react"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { gsap, useGSAP } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { firm, navLinks } from "@/lib/site-content"

export function Navbar() {
  const scope = useRef(null)
  const progress = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Hairline under the bar that tracks how far down the page you are.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Follows the visitor's own scrolling, so it runs with reduced motion too.
      mm.add("all", () => {
        const tween = gsap.fromTo(
          progress.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
          },
        )

        return () => tween.scrollTrigger?.kill()
      })

      return () => mm.revert()
    },
    { scope },
  )

  return (
    <header
      ref={scope}
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300",
        scrolled
          ? "bg-navy/95 backdrop-blur supports-[backdrop-filter]:bg-navy/80"
          : "bg-transparent",
      )}
    >
      <span
        ref={progress}
        aria-hidden
        className={cn(
          "absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-white/35 transition-opacity duration-300",
          scrolled ? "opacity-100" : "opacity-0",
        )}
      />

      <nav className="container-page flex h-20 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/Logo-Putih.png"
            alt={firm.name}
            className="h-10 w-auto"
            width="40"
            height="40"
          />
          <span className="sr-only">{firm.name}</span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative text-[14px] text-white/70 transition-colors hover:text-white after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-white/70 after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Button
            asChild
            className="hidden h-10 rounded-none bg-white px-5 text-[13px] font-medium tracking-wide text-navy hover:bg-white/90 sm:inline-flex"
          >
            <a href="#contact">Book a consultation</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-none text-white hover:bg-white/10 hover:text-white lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" strokeWidth={1.5} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] border-none bg-navy p-0">
              <SheetHeader className="border-b border-white/10 px-6 py-5">
                <SheetTitle className="flex items-center gap-3 text-left text-white">
                  <img src="/Logo-Putih.png" alt="" className="h-8 w-auto" />
                  <span className="font-display text-base">{firm.name}</span>
                </SheetTitle>
              </SheetHeader>
              <ul className="flex flex-col px-6 py-4">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <SheetClose asChild>
                      <a
                        href={link.href}
                        className="block border-b border-white/10 py-4 text-sm text-white/75 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <div className="px-6">
                <SheetClose asChild>
                  <Button
                    asChild
                    className="h-11 w-full rounded-none bg-white text-[13.5px] font-medium tracking-wide text-navy hover:bg-white/90"
                  >
                    <a href="#contact">Book a consultation</a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
