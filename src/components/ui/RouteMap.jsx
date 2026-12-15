import { useMemo } from 'react'
import world from '@/data/worldmap.json'

const HUB = 'MV'

// Land as a single path of small squares: one DOM node for 3,000+ dots.
const LAND = world.dots.map(([x, y]) => `M${x - 0.28} ${y - 0.28}h0.56v0.56h-0.56z`).join('')

// A curve between two pins, bowed upwards in proportion to its length.
function arc(a, b) {
  const [x1, y1] = a
  const [x2, y2] = b
  const d = Math.hypot(x2 - x1, y2 - y1)
  const cx = (x1 + x2) / 2
  const cy = Math.min(y1, y2) - d * 0.32
  return `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`
}

// World map of example routes out of the Maldives, with one route picked out.
export default function RouteMap({ from, to, network = [], className = '', ...rest }) {
  const hub = world.pins[HUB]
  const a = world.pins[from] || null
  const b = world.pins[to] || null

  const spokes = useMemo(() => network.filter((c) => world.pins[c] && c !== HUB).map((c) => ({ c, d: arc(hub, world.pins[c]) })), [network, hub])

  return (
    <svg viewBox={`-2 -6 ${world.width + 4} ${world.height + 8}`} className={className} role="img" aria-label="World map of sourcing routes" {...rest}>
      <path d={LAND} fill="currentColor" opacity="0.22" />

      {/* The standing network out of Malé. */}
      {spokes.map((s, i) => (
        <path
          key={s.c}
          d={s.d}
          fill="none"
          stroke="white"
          strokeOpacity="0.4"
          strokeWidth="0.35"
          strokeDasharray="1 1.2"
          className="route-flow"
          style={{ animationDelay: `${i * -0.7}s` }}
        />
      ))}
      {spokes.map((s) => (
        <circle key={`p-${s.c}`} cx={world.pins[s.c][0]} cy={world.pins[s.c][1]} r="0.55" fill="white" opacity="0.55" />
      ))}

      {/* The picked route. */}
      {a && b && from !== to && (
        <g key={`${from}-${to}`}>
          <path d={arc(a, b)} fill="none" stroke="var(--color-flag)" strokeWidth="0.7" pathLength="1" className="route-draw" />
          <circle cx={a[0]} cy={a[1]} r="1.1" fill="var(--color-flag)" />
          <circle cx={b[0]} cy={b[1]} r="1.1" fill="var(--color-flag)" className="route-land" />
          <circle cx={b[0]} cy={b[1]} r="1.1" fill="none" stroke="var(--color-flag)" strokeWidth="0.3" className="route-ping" />
        </g>
      )}

      {/* Malé, the gateway. */}
      <circle cx={hub[0]} cy={hub[1]} r="1.8" fill="var(--color-signal)" opacity="0.35" className="route-ping" />
      <circle cx={hub[0]} cy={hub[1]} r="1.2" fill="var(--color-signal)" stroke="white" strokeWidth="0.35" />
    </svg>
  )
}
