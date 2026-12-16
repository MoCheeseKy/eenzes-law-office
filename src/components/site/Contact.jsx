import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Display, Eyebrow } from "@/components/site/primitives"
import { useReveal } from "@/lib/motion"
import { contact, firm } from "@/lib/site-content"

const details = [
  {
    label: "Address",
    lines: [firm.address.street, firm.address.city],
  },
  {
    label: "Phone",
    lines: [`${firm.phonePrimary} · ${firm.phoneSecondary}`],
  },
  { label: "E-mail", lines: [firm.email], href: `mailto:${firm.email}` },
  { label: "Social", lines: [firm.instagram], href: firm.instagramUrl },
]

const fieldClass =
  "h-11 rounded-none border-navy/15 bg-white text-[13px] text-navy shadow-none placeholder:text-navy/30 focus-visible:border-blue focus-visible:ring-blue/20"

export function Contact() {
  const scope = useRef(null)
  const [concern, setConcern] = useState("")

  useReveal(scope)

  /**
   * No backend yet — the form composes a pre-filled e-mail to the firm.
   * Swap this for an API call once an endpoint exists.
   */
  function handleSubmit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = [
      `Full name: ${data.get("name") || "-"}`,
      `Company: ${data.get("company") || "-"}`,
      `E-mail: ${data.get("email") || "-"}`,
      `Phone / WhatsApp: ${data.get("phone") || "-"}`,
      `Area of concern: ${concern || "-"}`,
      "",
      "Brief:",
      data.get("brief") || "-",
    ].join("\n")

    window.location.href = `mailto:${firm.email}?subject=${encodeURIComponent(
      "Consultation request — " + (data.get("name") || "website"),
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contact" ref={scope} className="bg-navy py-20 lg:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        {/* Details */}
        <div>
          <Eyebrow index={contact.index} tone="light" data-reveal>
            {contact.eyebrow}
          </Eyebrow>

          <Display
            parts={contact.heading}
            tone="light"
            data-reveal
            className="mt-7 text-[2.1rem] text-white sm:text-[2.7rem]"
          />

          <dl className="mt-12">
            {details.map((detail) => (
              <div
                key={detail.label}
                data-reveal
                className="border-t border-white/12 py-6"
              >
                <dt className="eyebrow text-white/40">{detail.label}</dt>
                <dd className="mt-3 text-[13px] leading-relaxed font-light text-white/80">
                  {detail.href ? (
                    <a
                      href={detail.href}
                      target={detail.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="underline-offset-4 transition-colors hover:text-white hover:underline"
                    >
                      {detail.lines[0]}
                    </a>
                  ) : (
                    detail.lines.map((line) => <span key={line} className="block">{line}</span>)
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Form */}
        <div data-reveal className="bg-white p-8 lg:p-10">
          <h2 className="font-display text-[1.6rem] text-navy">
            {contact.form.title}
          </h2>
          <p className="mt-2 text-[12px] font-light text-navy/50">
            {contact.form.subtitle}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Full name">
                <Input
                  id="name"
                  name="name"
                  required
                  placeholder="Your name"
                  className={fieldClass}
                />
              </Field>
              <Field id="company" label="Company (optional)">
                <Input
                  id="company"
                  name="company"
                  placeholder="Company name"
                  className={fieldClass}
                />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="email" label="E-mail">
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@company.com"
                  className={fieldClass}
                />
              </Field>
              <Field id="phone" label="Phone / WhatsApp">
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="08xx xxxx xxxx"
                  className={fieldClass}
                />
              </Field>
            </div>

            <Field id="concern" label="Area of concern">
              <Select value={concern} onValueChange={setConcern}>
                <SelectTrigger
                  id="concern"
                  className="h-11! w-full rounded-none border-navy/15 bg-white text-[13px] text-navy shadow-none data-[placeholder]:text-navy/30"
                >
                  <SelectValue placeholder="Select an area" />
                </SelectTrigger>
                <SelectContent className="rounded-none">
                  {contact.concerns.map((item) => (
                    <SelectItem key={item} value={item} className="rounded-none text-[13px]">
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field id="brief" label="Brief: how can we help you?">
              <Textarea
                id="brief"
                name="brief"
                rows={4}
                placeholder="What happened, and what outcome are you looking for?"
                className="min-h-28 rounded-none border-navy/15 bg-white text-[13px] text-navy shadow-none placeholder:text-navy/30 focus-visible:border-blue focus-visible:ring-blue/20"
              />
            </Field>

            <Button
              type="submit"
              className="h-12 w-full rounded-none bg-blue text-[12.5px] font-medium tracking-wide text-white transition-transform hover:-translate-y-0.5 hover:bg-blue-600"
            >
              {contact.form.submit}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, children }) {
  return (
    <div className="space-y-2">
      <Label
        htmlFor={id}
        className="text-[11px] font-medium tracking-wide text-navy/60"
      >
        {label}
      </Label>
      {children}
    </div>
  )
}
