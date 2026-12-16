import { cn } from "@/lib/utils"

/** "——— 01 — ABOUT THE FIRM" label that opens every section. */
export function Eyebrow({ index, children, tone = "dark", className, ...props }) {
  const isDark = tone === "dark"
  return (
    <div className={cn("flex items-center gap-3", className)} {...props}>
      <span
        aria-hidden
        data-eyebrow-rule
        className={cn("h-px w-8", isDark ? "bg-navy/30" : "bg-white/35")}
      />
      <span
        className={cn(
          "eyebrow",
          isDark ? "text-navy/70" : "text-white/65",
        )}
      >
        {index ? `${index} — ` : null}
        {children}
      </span>
    </div>
  )
}

/**
 * Renders a heading from an array of parts, where `italic: true` parts get the
 * serif italic accent treatment used throughout the design.
 */
export function Display({ parts, as: Tag = "h2", tone = "dark", className }) {
  return (
    <Tag className={cn("display-serif", className)}>
      {parts.map((part, i) => (
        <span key={i}>
          {part.newLine ? <br /> : null}
          <span
            className={cn(
              part.italic && "italic",
              part.italic &&
                (tone === "dark" ? "text-blue-400" : "text-white/70"),
            )}
          >
            {part.text}
          </span>
          {part.suffix ?? ""}
        </span>
      ))}
    </Tag>
  )
}
