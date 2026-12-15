// International Code of Signals flags for the letters of FAMS.
// Drawn on a 3:2 field with a thin outline so white flags read on white.
const NAVY = '#0a3d8f'
const RED = '#c92532'

const shapes = {
  F: (
    <>
      <rect width="60" height="40" fill="#fff" />
      <path d="M30 2 58 20 30 38 2 20Z" fill={RED} />
    </>
  ),
  A: (
    <>
      <path d="M0 0H60L46 20 60 40H0Z" fill={NAVY} />
      <rect width="28" height="40" fill="#fff" />
    </>
  ),
  M: (
    <>
      <rect width="60" height="40" fill={NAVY} />
      <path d="M0 0 60 40M60 0 0 40" stroke="#fff" strokeWidth="8" />
    </>
  ),
  S: (
    <>
      <rect width="60" height="40" fill="#fff" />
      <rect x="20" y="13" width="20" height="14" fill={NAVY} />
    </>
  ),
}

const outline = {
  A: 'M0 0H60L46 20 60 40H0Z',
}

export default function SignalFlag({ letter, className = '', title }) {
  return (
    <svg
      viewBox="0 0 60 40"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
    >
      {shapes[letter]}
      {outline[letter] ? (
        <path d={outline[letter]} fill="none" stroke="#0b1f3a" strokeOpacity="0.4" strokeWidth="1" />
      ) : (
        <rect x="0.5" y="0.5" width="59" height="39" fill="none" stroke="#0b1f3a" strokeOpacity="0.4" strokeWidth="1" />
      )}
    </svg>
  )
}

// The four flags of F-A-M-S in a row, used as the company's signal.
export function FlagRow({ className = '', flagClass = 'h-5 w-auto' }) {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`} role="img" aria-label="FAMS in signal flags">
      {['F', 'A', 'M', 'S'].map((l) => (
        <SignalFlag key={l} letter={l} className={flagClass} />
      ))}
    </span>
  )
}
