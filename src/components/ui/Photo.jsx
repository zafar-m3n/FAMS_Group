import { useState } from 'react'

// Renders public/images/<file> when it exists. Until the real photo is added,
// a plain plate stands in, carrying the search keywords for it.
export default function Photo({ image, className = '', eager = false, caption = true, tone = 'light' }) {
  const [missing, setMissing] = useState(false)

  if (!missing) {
    return (
      <img
        src={`/images/${image.file}`}
        alt={image.alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setMissing(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }

  const dark = tone === 'dark'
  return (
    <div
      role="img"
      aria-label={image.alt}
      className={`relative flex h-full w-full items-end overflow-hidden ${dark ? 'bg-deepnavy text-white/70' : 'bg-mist text-slate'} ${className}`}
      style={{
        backgroundImage: `repeating-linear-gradient(135deg, ${dark ? 'rgba(255,255,255,0.05)' : 'rgba(11,31,58,0.05)'} 0 1px, transparent 1px 14px)`,
      }}
    >
      {caption && <p className="label max-w-[34ch] p-4 !text-[0.8rem] !font-medium">Image placeholder: {image.keywords}</p>}
    </div>
  )
}
