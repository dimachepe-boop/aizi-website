type Segment = {
  text: string
  color?: string
}

function AiDot() {
  return (
    <span
      className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
      style={{ top: '-0.05em' }}
      aria-hidden="true"
    >
      <svg
        width="0.34em"
        height="0.34em"
        viewBox="0 0 24 24"
        style={{ display: 'block' }}
      >
        <circle cx="12" cy="12" r="11" fill="#161616" stroke="#ffffff" strokeWidth="1.6" />
        <text
          x="12"
          y="15.6"
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="800"
          fill="#ffffff"
          fontFamily="Arial, Helvetica, sans-serif"
        >
          AI
        </text>
      </svg>
    </span>
  )
}

export default function HeroTitle({
  segments,
  className = '',
  start = 0.1,
  step = 0.05,
  ariaLabel,
  oneLine = false,
  aiDot = false,
}: {
  segments: Segment[]
  className?: string
  start?: number
  step?: number
  ariaLabel?: string
  oneLine?: boolean
  aiDot?: boolean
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
            if (aiDot && ch === 'i') {
              return (
                <span
                  key={ci}
                  className="hero-letter relative inline-block"
                  style={{ animationDelay: `${d}s` }}
                  aria-hidden="true"
                >
                  {'ı'}
                  <AiDot />
                </span>
              )
            }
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
          {si < segments.length - 1 && (oneLine ? ' ' : <br />)}
        </span>
      ))}
    </h1>
  )
}
