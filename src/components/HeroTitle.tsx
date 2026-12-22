type Segment = {
  text: string
  color?: string
}

export default function HeroTitle({
  segments,
  className = '',
  start = 0.1,
  step = 0.05,
  ariaLabel,
  oneLine = false,
}: {
  segments: Segment[]
  className?: string
  start?: number
  step?: number
  ariaLabel?: string
  oneLine?: boolean
}) {
  let idx = 0
  return (
    <h1
      className={className}
      aria-label={ariaLabel ?? segments.map((s) => s.text).join(' ')}
    >
      {segments.map((seg, si) => (
        <span key={si} style={seg.color ? { color: seg.color } : undefined}>
          {seg.text.split('').map((ch, ci) => {
            const d = start + idx * step
            idx += 1
            return (
              <span
                key={ci}
                className="hero-letter"
                style={{ animationDelay: `${d}s` }}
                aria-hidden="true"
              >
                {ch === ' ' ? ' ' : ch}
              </span>
            )
          })}
          {si < segments.length - 1 && (oneLine ? '\u00A0' : <br />)}
        </span>
      ))}
    </h1>
  )
}
