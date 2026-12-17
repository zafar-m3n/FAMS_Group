import { useMemo } from 'react'
import world from '@/data/worldmap.json'
import { lanes as defaultLanes } from '@/data/company'

// Land as a single path of small squares: one DOM node for 3,000+ dots.
const LAND = world.dots.map(([x, y]) => `M${x - 0.28} ${y - 0.28}h0.56v0.56h-0.56z`).join('')

// A curve between two pins, bowed upwards in proportion to its length.
function arc(a, b) {
  const [x1, y1] = a
  const [x2, y2] = b
  const d = Math.hypot(x2 - x1, y2 - y1)
  const cx = (x1 + x2) / 2
  const cy = Math.min(y1, y2) - d * 0.3
  return `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`
}

// World map of example trade lanes between origins and destinations on every
// continent, with one picked route drawn in gold. No hub: goods ship straight
// from origin to destination. The map always reads west to east.
export default function RouteMap({ from, to, lanes = defaultLanes, label, className = '', ...rest }) {
  const a = world.pins[from] || null
  const b = world.pins[to] || null

  const paths = useMemo(
    () =>
      lanes
        .filter(([x, y]) => world.pins[x] && world.pins[y])
        .map(([x, y]) => ({ key: `${x}-${y}`, d: arc(world.pins[x], world.pins[y]) })),
    [lanes],
  )
  const ports = useMemo(() => [...new Set(lanes.flat())].filter((c) => world.pins[c]), [lanes])

  return (
    <svg
      viewBox={`-2 -6 ${world.width + 4} ${world.height + 8}`}
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      direction="ltr"
      {...rest}
    >
      <path d={LAND} fill="currentColor" opacity="0.22" />

      {paths.map((p, i) => (
        <path
          key={p.key}
          d={p.d}
          fill="none"
          stroke="white"
          strokeOpacity="0.34"
          strokeWidth="0.3"
          strokeDasharray="1 1.2"
          className="route-flow"
          style={{ animationDelay: `${i * -0.53}s` }}
        />
      ))}
      {ports.map((c) => (
        <circle key={c} cx={world.pins[c][0]} cy={world.pins[c][1]} r="0.5" fill="white" opacity="0.6" />
      ))}

      {a && b && from !== to && (
        <g key={`${from}-${to}`}>
          <path d={arc(a, b)} fill="none" stroke="var(--color-gold)" strokeWidth="0.7" pathLength="1" className="route-draw" />
          <circle cx={a[0]} cy={a[1]} r="1.1" fill="var(--color-gold)" />
          <circle cx={b[0]} cy={b[1]} r="1.1" fill="var(--color-gold)" className="route-land" />
          <circle cx={b[0]} cy={b[1]} r="1.1" fill="none" stroke="var(--color-gold)" strokeWidth="0.3" className="route-ping" />
        </g>
      )}
    </svg>
  )
}
