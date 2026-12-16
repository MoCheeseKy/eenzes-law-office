import { gsap, ScrollTrigger, useAnchorScroll, useGSAP } from "@/lib/motion"
import { About } from "@/components/site/About"
import { CallToAction } from "@/components/site/CallToAction"
import { Clients } from "@/components/site/Clients"
import { Contact } from "@/components/site/Contact"
import { Expertise } from "@/components/site/Expertise"
import { Footer } from "@/components/site/Footer"
import { Hero } from "@/components/site/Hero"
import { Navbar } from "@/components/site/Navbar"
import { Team } from "@/components/site/Team"
import { TopBar } from "@/components/site/TopBar"
import { Vision } from "@/components/site/Vision"

export default function App() {
  useAnchorScroll()

  useGSAP(() => {
    // Lazy images and web fonts change section offsets after first paint.
    const refresh = () => ScrollTrigger.refresh()

    // Some embedders drop the pending animation frame while a tab is in the
    // background, which would leave revealed content stuck at opacity 0.
    const wake = () => {
      if (!document.hidden) gsap.ticker.wake()
    }

    window.addEventListener("load", refresh)
    document.addEventListener("visibilitychange", wake)
    window.addEventListener("pageshow", wake)
    document.fonts?.ready.then(refresh)

    return () => {
      window.removeEventListener("load", refresh)
      document.removeEventListener("visibilitychange", wake)
      window.removeEventListener("pageshow", wake)
    }
  })

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Vision />
        <Expertise />
        <Clients />
        <Team />
        {/* Insights is hidden until the firm has real articles — re-add
            <Insights /> (and its import) to bring it back. */}
        <CallToAction />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
