import { useMemo, useRef, useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Display, Eyebrow } from "@/components/site/primitives"
import { EASE, gsap, MOTION_OK, useGSAP, useReveal } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { team } from "@/lib/site-content"

const allMembers = team.groups.flatMap((group) => group.members)

export function Team() {
  const scope = useRef(null)
  const portrait = useRef(null)
  const profile = useRef(null)
  const [activeId, setActiveId] = useState(allMembers[0].id)

  useReveal(scope)

  const active = useMemo(
    () => allMembers.find((member) => member.id === activeId) ?? allMembers[0],
    [activeId],
  )

  // Crossfade the portrait and profile whenever a different lawyer is picked.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline()
        tl.fromTo(
          portrait.current,
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 0.7, ease: EASE },
        ).fromTo(
          profile.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, ease: EASE },
          0.1,
        )

        return () => tl.kill()
      })

      return () => mm.revert()
    },
    { dependencies: [activeId], scope, revertOnUpdate: true },
  )

  return (
    <section id="people" ref={scope} className="bg-background py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <Eyebrow index={team.index} data-reveal>
              {team.eyebrow}
            </Eyebrow>
            <Display
              parts={team.heading}
              data-reveal
              className="mt-7 text-[2.2rem] text-navy sm:text-[2.9rem]"
            />
          </div>
          <p data-reveal className="max-w-sm text-[12.5px] leading-[1.9] font-light text-navy/55">
            {team.body}
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-14">
          {/* Portrait */}
          <figure data-reveal className="relative self-start overflow-hidden bg-mist">
            <img
              key={active.photo}
              ref={portrait}
              src={active.photo}
              alt={active.name}
              className="aspect-3/4 w-full object-cover object-top"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-navy/95 px-6 py-5 backdrop-blur-xs">
              <span className="eyebrow text-white/50">{active.role}</span>
              <p className="font-display mt-2 text-[1.3rem] leading-tight text-white">
                {active.name}
              </p>
              <p className="mt-1 text-[11px] font-light tracking-wide text-white/50">
                {active.degree}
              </p>
            </figcaption>
          </figure>

          {/* Roster + profile */}
          <div>
            {team.groups.map((group) => (
              <div key={group.label} data-reveal className="mb-7 last:mb-0">
                <span className="eyebrow text-navy/40">{group.label}</span>
                <ul className="mt-3">
                  {group.members.map((member) => {
                    const isActive = member.id === active.id
                    return (
                      <li key={member.id} className="border-t border-navy/10">
                        <button
                          type="button"
                          onClick={() => setActiveId(member.id)}
                          aria-pressed={isActive}
                          className={cn(
                            "group flex w-full items-baseline justify-between gap-4 py-4 text-left transition-colors",
                            isActive ? "pl-4" : "hover:pl-2",
                          )}
                        >
                          <span className="flex items-baseline gap-3">
                            <span
                              aria-hidden
                              className={cn(
                                "absolute -ml-4 h-5 w-px bg-blue transition-opacity",
                                isActive ? "opacity-100" : "opacity-0",
                              )}
                            />
                            <span
                              className={cn(
                                "font-display text-[1.15rem] transition-colors",
                                isActive
                                  ? "text-navy"
                                  : "text-navy/60 group-hover:text-navy",
                              )}
                            >
                              {member.name}
                            </span>
                          </span>
                          <span className="shrink-0 text-[10.5px] font-light tracking-wide text-navy/35">
                            {member.degree}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}

            {/* Profile preview */}
            <div
              ref={profile}
              data-reveal
              className="mt-8 border-l-2 border-blue bg-mist p-7"
            >
              <span className="eyebrow text-navy/40">Profile</span>
              <p className="mt-4 text-[12.5px] font-medium text-navy">
                {active.focus}
              </p>
              <p className="mt-3 max-w-2xl text-[12.5px] leading-[1.9] font-light text-navy/60">
                {active.bio[0]}
              </p>

              <ProfileDialog member={active} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProfileDialog({ member }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="mt-6 h-10 rounded-none border-navy/20 bg-transparent px-5 text-[11.5px] font-medium tracking-wide text-navy transition-transform hover:-translate-y-0.5 hover:bg-navy hover:text-white"
        >
          Read full profile
        </Button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        className="max-w-[calc(100%-1.5rem)] gap-0 overflow-hidden rounded-[6px] p-0 ring-0 shadow-2xl sm:max-w-3xl lg:max-w-4xl"
      >
        <DialogClose asChild>
          <button
            type="button"
            className="absolute top-5 right-5 z-10 flex size-9 items-center justify-center border border-navy/15 bg-white/90 text-navy/60 backdrop-blur-xs transition-colors hover:bg-mist hover:text-navy"
          >
            <X className="size-4" strokeWidth={1.5} />
            <span className="sr-only">Close</span>
          </button>
        </DialogClose>

        {/* On a phone the whole card scrolls; from md up only the text column does. */}
        <div className="grid max-h-[86vh] grid-cols-1 overflow-y-auto md:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] md:overflow-hidden">
          {/* Portrait */}
          <div className="relative border-t-2 border-navy bg-[#d8dfe3]">
            <img
              src={member.photo}
              alt={member.name}
              className="h-56 w-full object-cover object-top md:absolute md:inset-0 md:h-full"
            />
          </div>

          {/* Profile */}
          <div className="bg-white p-7 md:overflow-y-auto lg:p-9">
            <span className="eyebrow text-blue">{member.role}</span>

            <DialogTitle className="font-display mt-3 pr-12 text-[1.7rem] leading-tight font-medium tracking-[-0.015em] text-navy sm:text-[2rem]">
              {member.name}
            </DialogTitle>
            <p className="mt-1.5 text-[13px] font-light text-navy/55">
              {member.degree}
            </p>

            <dl className="mt-7">
              <Detail label="Practice focus" value={member.focus} />
              <Detail label="Education" value={member.education} />
            </dl>

            <div className="mt-7 space-y-4 border-t border-navy/12 pt-7">
              <DialogDescription className="text-[13px] leading-[1.95] font-light text-navy/70">
                {member.bio[0]}
              </DialogDescription>
              {member.bio.slice(1).map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[13px] leading-[1.95] font-light text-navy/70"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <Button
              asChild
              className="mt-8 h-11 rounded-none bg-blue px-6 text-[12px] font-medium tracking-wide text-white transition-transform hover:-translate-y-0.5 hover:bg-blue-600"
            >
              <a href="#contact">Book a consultation</a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Detail({ label, value }) {
  return (
    <div className="grid gap-1 border-t border-navy/12 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
      <dt className="eyebrow pt-1 text-navy/45">{label}</dt>
      <dd className="text-[13px] leading-[1.7] font-light text-navy/80">
        {value}
      </dd>
    </div>
  )
}
