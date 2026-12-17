import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '@iconify/react'
import { Dropdown, Field } from '@/components/ui/Form'
import { countries } from '@/data/catalogue'
import { useI18n } from '@/i18n'

// Pick an origin and a destination; the map draws the route and the quote
// request opens with both already filled in.
export default function RoutePicker({ from, to, onChange }) {
  const navigate = useNavigate()
  const { t, country, lang } = useI18n()

  const options = useMemo(
    () =>
      countries
        .map((c) => ({ value: c.code, label: country(c.code, c.name) }))
        .sort((x, y) => x.label.localeCompare(y.label, lang)),
    [country, lang],
  )

  const start = () => {
    const q = new URLSearchParams()
    if (from !== 'ANY') q.set('from', from)
    q.set('to', to)
    navigate(`/quote?${q}`)
  }

  return (
    <div className="rounded-[4px] bg-deepnavy/90 p-5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)] backdrop-blur md:p-6">
      <p className="label text-white/70">{t('route.title')}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <Field label={t('route.origin')} tone="dark">
          <Dropdown
            tone="dark"
            searchable
            options={[{ value: 'ANY', label: t('route.anyOrigin') }, ...options]}
            value={from}
            onChange={(v) => onChange({ from: v, to })}
          />
        </Field>
        <button
          type="button"
          onClick={() => from !== 'ANY' && onChange({ from: to, to: from })}
          disabled={from === 'ANY'}
          className="mb-1 grid h-10 w-10 place-items-center justify-self-center rounded-[3px] text-white/70 hover:bg-white/10 hover:text-white disabled:opacity-30"
          aria-label={t('route.swap')}
        >
          <Icon icon="ph:arrows-left-right-bold" width="18" className="rotate-90 sm:rotate-0" aria-hidden="true" />
        </button>
        <Field label={t('route.destination')} tone="dark">
          <Dropdown tone="dark" searchable options={options} value={to} onChange={(v) => onChange({ from, to: v })} />
        </Field>
      </div>

      <button
        type="button"
        onClick={start}
        className="label mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-[3px] bg-gold px-6 py-3.5 !text-[1.02rem] text-ink transition-colors hover:bg-goldlight"
      >
        {t('route.start')}
        <Icon icon="ph:arrow-right-bold" width="16" className="flip" aria-hidden="true" />
      </button>
    </div>
  )
}
