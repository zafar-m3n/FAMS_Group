import { useNavigate } from 'react-router-dom'
import { Icon } from '@iconify/react'
import FlapText from '@/components/ui/FlapText'
import { Dropdown, Field } from '@/components/ui/Form'
import { countries, countryName } from '@/data/catalogue'

const options = countries.map((c) => ({ value: c.code, label: c.name }))

// Pick an origin and a destination; the map draws the route and the
// enquiry opens with both already filled in.
export default function RoutePicker({ from, to, onChange }) {
  const navigate = useNavigate()

  const start = () => {
    const q = new URLSearchParams()
    if (from !== 'ANY') q.set('from', countryName(from))
    q.set('to', countryName(to))
    navigate(`/quote?${q}`)
  }

  return (
    <div className="rounded-[4px] bg-deepnavy/90 p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] backdrop-blur md:p-6">
      <p className="label text-white/70">Plan a route</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <Field label="Source" tone="dark">
          <Dropdown tone="dark" searchable options={[{ value: 'ANY', label: 'Any, let FAMS find it' }, ...options]} value={from} onChange={(v) => onChange({ from: v, to })} />
        </Field>
        <button
          type="button"
          onClick={() => from !== 'ANY' && onChange({ from: to, to: from })}
          disabled={from === 'ANY'}
          className="mb-1 grid h-10 w-10 place-items-center justify-self-center rounded-[3px] text-white/70 hover:bg-white/10 hover:text-white disabled:opacity-30"
          aria-label="Swap source and destination"
        >
          <Icon icon="ph:arrows-left-right-bold" width="18" className="rotate-90 sm:rotate-0" aria-hidden="true" />
        </button>
        <Field label="Destination" tone="dark">
          <Dropdown tone="dark" searchable options={options} value={to} onChange={(v) => onChange({ from, to: v })} />
        </Field>
      </div>

      <div className="narrow mt-5 min-h-[2.2rem] text-[0.95rem] font-bold" aria-live="polite">
        <FlapText text={`${from === 'ANY' ? 'Any origin' : countryName(from)} to ${countryName(to)}`} />
      </div>

      <button
        type="button"
        onClick={start}
        className="label mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-[3px] bg-flag px-6 py-3.5 !text-[1.02rem] text-ink transition-colors hover:bg-white"
      >
        Start an enquiry for this route
        <Icon icon="ph:arrow-right-bold" width="16" aria-hidden="true" />
      </button>
    </div>
  )
}
