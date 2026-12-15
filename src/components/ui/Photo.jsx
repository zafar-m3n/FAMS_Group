import { useState } from 'react'

// Renders public/images/<file> when it exists. Until the real photo is added,
// a dark water-light plate stands in, carrying the search keywords for it.
export default function Photo({ image, className = '', eager = false, caption = true }) {
  const [missing, setMissing] = useState(false)

  if (!missing) {
    return (
      <img
        src={`/images/${image.file}`}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setMissing(true)}
        className={`block h-full w-full object-cover ${className}`}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={image.alt}
      className={`relative h-full w-full overflow-hidden bg-[radial-gradient(120%_90%_at_30%_0%,#1b5577_0%,#0b2b47_45%,#06182e_100%)] ${className}`}
    >
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-lagoon opacity-[0.16]" preserveAspectRatio="none" viewBox="0 0 400 300">
        {Array.from({ length: 9 }, (_, i) => {
          const y = 20 + i * 32
          return (
            <path
              key={i}
              d={`M-10 ${y} C 70 ${y - 14 + (i % 3) * 6}, 150 ${y + 20}, 230 ${y + 2} S 360 ${y - 18}, 410 ${y + 8}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          )
        })}
      </svg>
      {caption && (
        <p className="absolute bottom-4 left-4 max-w-[30ch] text-[0.7rem] leading-snug text-pearl/45">
          Image placeholder: {image.keywords}
        </p>
      )}
    </div>
  )
}
