type Segment = {
  text: string
  color?: string
}

function AiDot() {
  return (
    <span
      className="absolute pointer-events-none"
      style={{ left: 'calc(50% + 0.03em)', transform: 'translateX(-50%)', bottom: '0.62em' }}
      aria-hidden="true"
    >
      <svg
        width="0.3em"
        height="0.3em"
        viewBox="0 0 24 24"
        style={{ display: 'block' }}
      >
        <circle cx="12" cy="12" r="11" fill="#161616" stroke="#ffffff" strokeWidth="1.6" />
        <path
          d="M6.5 16.5 L10 8.5 L13.5 16.5 M8 13.5 L11.8 13.5"
          stroke="#ffffff"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="16" y="8.5" width="2.4" height="8" fill="#ffffff" />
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
