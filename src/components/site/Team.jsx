import { useEffect, useMemo, useRef, useState } from "react"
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
import { gsap, MOTION_OK, MOTION_REDUCED, useGSAP, useReveal } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { team } from "@/lib/site-content"

const allMembers = team.groups.flatMap((group) => group.members)

/** Seconds each lawyer stays in the spotlight before the next one is shown. */
const STEP_SECONDS = 10

export function Team() {
  const scope = useRef(null)
  const portrait = useRef(null)
  const previousPortrait = useRef(null)
  const caption = useRef(null)
  const profile = useRef(null)
  // The lawyer on show and the one just before, so the photos can crossfade.
  const [shown, setShown] = useState({ id: allMembers[0].id, previousId: null })
  const activeId = shown.id
  const select = (id) =>
    setShown((s) => (s.id === id ? s : { id, previousId: s.id }))
  const preloaded = useRef(false)

  // Auto-rotation pauses while the visitor is using the section.
  const [hovering, setHovering] = useState(false)
  const [keyboardFocus, setKeyboardFocus] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [inView, setInView] = useState(false)
  const [tabVisible, setTabVisible] = useState(true)

  useReveal(scope)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        // Load every portrait once the section is near, so swaps never wait on the network.
        if (entry.isIntersecting && !preloaded.current) {
          preloaded.current = true
          allMembers.forEach((member) => {
            new Image().src = member.photo
          })
        }
      },
      { rootMargin: "-25% 0px -25% 0px" },
    )
    observer.observe(scope.current)

    const onVisibility = () => setTabVisible(!document.hidden)
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  // Rotation runs even with "reduce motion" on (Windows turns that on when
  // animation effects are off): swapping the lawyer every 10 s is a timed
  // content change, and the crossfade itself is already skipped for those users.
  const running = inView && tabVisible && !hovering && !keyboardFocus && !dialogOpen

  const showNext = () => {
    const i = allMembers.findIndex((member) => member.id === activeId)
    select(allMembers[(i + 1) % allMembers.length].id)
  }

  const active = useMemo(
    () => allMembers.find((member) => member.id === activeId) ?? allMembers[0],
    [activeId],
  )
  const previous = allMembers.find((member) => member.id === shown.previousId)

  // Crossfade old photo → new photo, then ease the caption and profile text in.
  useGSAP(
    () => {
      if (!shown.previousId) return // first render: the section reveal handles it
      const mm = gsap.matchMedia()

      mm.add({ full: MOTION_OK, reduced: MOTION_REDUCED }, (context) => {
        const move = context.conditions.full
        // The portraits are cut-outs, so the old one leaves before the new one
        // settles in — overlapping them fully would show two faces at once.
        const tl = gsap.timeline()
        tl.fromTo(previousPortrait.current, { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "power1.in" })
          .fromTo(
            portrait.current,
            { opacity: 0, scale: move ? 1.035 : 1 },
            { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out" },
            0.3,
          )
          .fromTo(
            caption.current,
            { opacity: 0, y: move ? 8 : 0 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
            0.35,
          )
          .fromTo(
            profile.current,
            { opacity: 0, y: move ? 8 : 0 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
            0.4,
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
          <p data-reveal className="max-w-sm text-[16px] leading-[1.75] font-normal text-navy/70">
            {team.body}
          </p>
        </div>

        <div
          className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-14"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHovering(false)}
          onFocus={(e) => setKeyboardFocus(e.target.matches(":focus-visible"))}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setKeyboardFocus(false)
          }}
        >
          {/* Portrait — stays in view on desktop while the roster scrolls past */}
          <figure data-reveal className="relative self-start overflow-hidden bg-mist lg:sticky lg:top-28">
            <div className="relative aspect-3/4 w-full">
              {previous && (
                <img
                  key={`previous-${previous.id}`}
                  ref={previousPortrait}
                  src={previous.photo}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 size-full object-cover object-top"
                />
              )}
              <img
                key={active.id}
                ref={portrait}
                src={active.photo}
                alt={active.name}
                className="absolute inset-0 size-full object-cover object-top"
                loading="lazy"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 bg-navy/95 px-6 py-5 backdrop-blur-xs">
              {/* Time until the next lawyer; reaching the end shows the next one. */}
              <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-white/15">
                <span
                  key={active.id}
                  className="block h-full origin-left bg-white/70"
                  style={{
                    animation: `team-progress ${STEP_SECONDS}s linear forwards`,
                    animationPlayState: running ? "running" : "paused",
                  }}
                  onAnimationEnd={showNext}
                />
              </span>
              <div ref={caption}>
                <span className="eyebrow text-white/65">{active.role}</span>
                <p className="font-display mt-2 text-[1.3rem] leading-tight text-white">
                  {active.name}
                </p>
                <p className="mt-1 text-[13px] font-normal tracking-wide text-white/65">
                  {active.degree}
                </p>
              </div>
            </figcaption>
          </figure>

          {/* Roster + profile */}
          <div>
            {team.groups.map((group) => (
              <div key={group.label} data-reveal className="mb-7 last:mb-0">
                <span className="eyebrow text-navy/70">{group.label}</span>
                <ul className="mt-3">
                  {group.members.map((member) => {
                    const isActive = member.id === active.id
                    return (
                      <li key={member.id} className="border-t border-navy/10">
                        <button
                          type="button"
                          onClick={() => select(member.id)}
                          aria-pressed={isActive}
                          className={cn(
                            "group relative flex w-full items-baseline justify-between gap-4 py-4 pr-4 text-left transition-all duration-500 ease-out",
                            // Selected row: tinted background, blue bar, bolder name.
                            isActive ? "bg-mist pl-5" : "pl-0 hover:bg-mist/60 hover:pl-3",
                          )}
                        >
                          <span
                            aria-hidden
                            className={cn(
                              "absolute inset-y-0 left-0 w-[3px] origin-center bg-blue transition-transform duration-500",
                              isActive ? "scale-y-100" : "scale-y-0",
                            )}
                          />
                          <span
                            className={cn(
                              "font-display text-[1.15rem] transition-colors duration-500",
                              isActive
                                ? "font-semibold text-navy"
                                : "text-navy/70 group-hover:text-navy",
                            )}
                          >
                            {member.name}
                          </span>
                          <span
                            className={cn(
                              "shrink-0 text-[13px] tracking-wide transition-colors duration-500",
                              isActive ? "font-medium text-blue" : "font-normal text-navy/70",
                            )}
                          >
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
              <span className="eyebrow text-navy/70">Profile</span>
              <p className="mt-4 text-[14.5px] font-medium text-navy">
                {active.focus}
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-[1.8] font-normal text-navy/70">
                {active.bio[0]}
              </p>

              <ProfileDialog
                member={active}
                open={dialogOpen}
                onOpenChange={setDialogOpen}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProfileDialog({ member, open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="mt-6 h-10 rounded-none border-navy/20 bg-transparent px-5 text-[13px] font-medium tracking-wide text-navy transition-transform hover:-translate-y-0.5 hover:bg-navy hover:text-white"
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
            className="absolute top-5 right-5 z-10 flex size-9 items-center justify-center border border-navy/15 bg-white/90 text-navy/70 backdrop-blur-xs transition-colors hover:bg-mist hover:text-navy"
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
            <p className="mt-1.5 text-[14px] font-normal text-navy/70">
              {member.degree}
            </p>

            <dl className="mt-7">
              <Detail label="Practice focus" value={member.focus} />
              <Detail label="Education" value={member.education} />
            </dl>

            <div className="mt-7 space-y-4 border-t border-navy/12 pt-7">
              <DialogDescription className="text-[15px] leading-[1.85] font-normal text-navy/70">
                {member.bio[0]}
              </DialogDescription>
              {member.bio.slice(1).map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-[1.85] font-normal text-navy/70"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Closes the profile, then the page glides down to the form. */}
            <DialogClose asChild>
              <Button
                asChild
                className="mt-8 h-11 rounded-none bg-blue px-6 text-[13.5px] font-medium tracking-wide text-white transition-transform hover:-translate-y-0.5 hover:bg-blue-600"
              >
                <a href="#contact">Book a consultation</a>
              </Button>
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Detail({ label, value }) {
  return (
    <div className="grid gap-1 border-t border-navy/12 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
      <dt className="eyebrow pt-1 text-navy/70">{label}</dt>
      <dd className="text-[14.5px] leading-[1.7] font-normal text-navy/80">
        {value}
      </dd>
    </div>
  )
}
