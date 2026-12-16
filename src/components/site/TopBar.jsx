import { AtSign, Mail, Phone } from "lucide-react"
import { firm } from "@/lib/site-content"

export function TopBar() {
  return (
    <div className="hidden w-full bg-navy-deep text-white/65 md:block">
      <div className="container-page flex h-9 items-center justify-between text-[12.5px]">
        <a
          href={firm.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 transition-colors hover:text-white"
        >
          <Phone className="size-3" strokeWidth={1.5} />
          <span>Legal help? WhatsApp us:</span>
          <span className="font-medium tracking-wide text-white">
            {firm.phonePrimary}
          </span>
        </a>

        <div className="flex items-center gap-6">
          <a
            href={`mailto:${firm.email}`}
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <Mail className="size-3" strokeWidth={1.5} />
            {firm.email}
          </a>
          <a
            href={firm.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <AtSign className="size-3" strokeWidth={1.5} />
            {firm.instagram}
          </a>
        </div>
      </div>
    </div>
  )
}
