import { useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon } from '@iconify/react'
import CreatableSelect from 'react-select/creatable'
import PageHero from '@/components/ui/PageHero'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import ReadyToSend from '@/components/ui/ReadyToSend'
import { Dropdown, Field, Input, TextArea, selectClassNames } from '@/components/ui/Form'
import { useQuote } from '@/context/QuoteContext'
import { products, productById, countries, countryName, FORMS } from '@/data/catalogue'
import { company, mailto, whatsappLink } from '@/data/company'
import { LANGUAGES, useI18n } from '@/i18n'

const UNITS = ['kg', 't', 'pcs', 'ctn', 'fcl']
const UNIT_EN = { kg: 'kg', t: 'tonnes', pcs: 'pieces', ctn: 'cartons', fcl: 'containers' }
const INCOTERMS = ['FOB', 'CFR', 'CIF', 'EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DDP']
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const isCountry = (c) => countries.some((x) => x.code === c)

const EMPTY = { destination: '', port: '', origin: '', incoterm: '', form: '', date: '', notes: '', name: '', company: '', email: '', phone: '', country: '' }

function Step({ n, title, lead, children }) {
  return (
    <fieldset className="grid gap-6 border-t-2 border-ink pt-7 lg:grid-cols-12 lg:gap-8">
      <legend className="sr-only">{title}</legend>
      <div className="lg:col-span-4" aria-hidden="true">
        <div className="flex items-baseline gap-3.5">
          <span className="narrow grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy text-[1.1rem] font-extrabold text-white">{n}</span>
          <h2 className="text-[clamp(1.4rem,2.2vw,1.8rem)]">{title}</h2>
        </div>
        {lead && <p className="mt-3 max-w-[36ch] text-slate">{lead}</p>}
      </div>
      <div className="lg:col-span-8">{children}</div>
    </fieldset>
  )
}

export default function Quote() {
  const { t, lang, dir, country } = useI18n()
  const { items, add, addCustom, update, remove } = useQuote()
  const [params] = useSearchParams()
  const [form, setForm] = useState(() => ({
    ...EMPTY,
    origin: isCountry(params.get('from')) ? params.get('from') : '',
    destination: isCountry(params.get('to')) ? params.get('to') : '',
  }))
  const [errors, setErrors] = useState({})
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  const [more, setMore] = useState(() => !!params.get('from'))
  const draftRef = useRef(null)

  const countryOptions = useMemo(
    () => countries.map((c) => ({ value: c.code, label: country(c.code, c.name) })).sort((a, b) => a.label.localeCompare(b.label, lang)),
    [country, lang],
  )
  const productOptions = useMemo(() => products.map((p) => ({ value: p.id, label: p.name })), [])

  const lines = Object.entries(items)
    .map(([id, v]) => ({ id, ...v, product: productById[id] || null }))
    .filter((l) => l.product || l.name)

  const touch = () => {
    setDraft('')
    setCopied(false)
  }
  const setVal = (k) => (v) => {
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
    touch()
  }
  const set = (k) => (e) => setVal(k)(e.target.value)

  const validate = () => {
    const e = {}
    if (!lines.length) e.lines = t('quote.needProduct')
    for (const l of lines) if (!(Number(l.quantity) > 0)) e[`q-${l.id}`] = t('quote.needQuantity')
    if (!form.destination) e.destination = t('form.needValue')
    if (!form.name.trim()) e.name = t('form.needValue')
    if (!form.company.trim()) e.company = t('form.needValue')
    if (!EMAIL.test(form.email.trim())) e.email = t('form.needEmail')
    return e
  }

  const prepare = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"], [data-error]')?.focus?.())
      return
    }
    const productLines = lines.map((l, i) => {
      const name = l.product ? l.product.name : `${l.name} (not in catalogue)`
      return `${i + 1}. ${name}: ${l.quantity} ${UNIT_EN[l.unit] || l.unit}`
    })
    const langName = LANGUAGES.find((l) => l.code === lang)
    const text = [
      `${company.fullName.toUpperCase()}: quotation request`,
      '',
      'Products:',
      ...productLines,
      '',
      `Destination: ${countryName(form.destination)}${form.port ? `, ${form.port}` : ''}`,
      `Preferred origin: ${form.origin ? countryName(form.origin) : 'Any (Lojayn to recommend)'}`,
      form.incoterm ? `Trade term: ${form.incoterm}` : null,
      form.form ? `Product form: ${en.forms[form.form]}` : null,
      form.date ? `Needed by: ${form.date}` : null,
      form.notes.trim() ? `\nSpecifications / notes:\n${form.notes.trim()}` : null,
      '',
      `Name: ${form.name.trim()}`,
      `Company: ${form.company.trim()}`,
      `Email: ${form.email.trim()}`,
      form.phone ? `Phone / WhatsApp: ${form.phone}` : null,
      form.country ? `Country: ${countryName(form.country)}` : null,
      lang !== 'en' ? `Preferred language: ${langName.name}` : null,
    ]
      .filter((l) => l !== null)
      .join('\n')
    setDraft(text)
    setCopied(false)
    requestAnimationFrame(() => {
      draftRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
      draftRef.current?.focus({ preventScroll: true })
    })
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const unitOptions = UNITS.map((u) => ({ value: u, label: t(`quote.units.${u}`) }))
  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <>
      <PageHero title={t('quote.title')} kicker={t('quote.kicker')}>
        <p>{t('quote.lead')}</p>
      </PageHero>

      <section className="pt-10 pb-24 md:pt-16">
        <form onSubmit={prepare} noValidate className="mx-auto max-w-[88rem] space-y-12 px-5 md:space-y-16 md:px-8">
          <Step n="1" title={t('quote.step1')} lead={t('quote.step1Lead')}>
            <label className="label mb-2 block !text-[0.92rem]" htmlFor="add-product">
              {t('quote.addProduct')}
            </label>
            <CreatableSelect
              inputId="add-product"
              unstyled
              isRtl={dir === 'rtl'}
              value={null}
              options={productOptions}
              placeholder={t('quote.addPlaceholder')}
              noOptionsMessage={() => t('form.noMatches')}
              formatCreateLabel={(v) => t('quote.addCustom', { name: v })}
              classNames={selectClassNames('light', !!errors.lines)}
              styles={{ control: (b) => ({ ...b, minHeight: 52 }) }}
              aria-invalid={errors.lines ? true : undefined}
              onChange={(o) => {
                if (!o) return
                if (o.__isNew__) addCustom(o.value.trim())
                else add(o.value)
                setErrors((e) => ({ ...e, lines: undefined }))
                touch()
              }}
            />
            {errors.lines && (
              <p className="mt-1.5 text-[0.88rem] font-medium text-danger" data-error tabIndex={-1}>
                {errors.lines}
              </p>
            )}

            {lines.length ? (
              <ul className="mt-5 space-y-3">
                {lines.map((l) => {
                  const err = errors[`q-${l.id}`]
                  const name = l.product ? l.product.name : l.name
                  return (
                    <li key={l.id} className="rounded-[4px] bg-white p-3 shadow-[0_0_0_1px_rgba(3,27,66,0.1)] md:p-4">
                      <div className="flex items-start gap-3">
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[3px] bg-mist">
                          {l.product ? (
                            <Photo image={l.product.image} sizes="56px" />
                          ) : (
                            <span className="grid h-full place-items-center text-slate">
                              <Icon icon="ph:fish-simple-bold" width="24" aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-bold leading-snug" dir="auto">
                            {name}
                          </p>
                          {l.product && <p className="label !text-[0.82rem] text-bronze">{t(`categories.${l.product.slug}.name`)}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            remove(l.id)
                            touch()
                          }}
                          className="grid h-9 w-9 shrink-0 place-items-center rounded-[3px] text-slate hover:bg-mist hover:text-danger"
                          aria-label={`${t('form.remove')}: ${name}`}
                        >
                          <Icon icon="ph:trash-bold" width="18" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-3 grid grid-cols-[1fr_9rem] gap-3 sm:ms-[4.25rem] sm:max-w-md">
                        <div>
                          <Input
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            placeholder={t('quote.quantity')}
                            aria-label={`${t('quote.quantity')}: ${name}`}
                            aria-invalid={err ? true : undefined}
                            invalid={!!err}
                            value={l.quantity}
                            onChange={(e) => {
                              update(l.id, { quantity: e.target.value })
                              setErrors((x) => ({ ...x, [`q-${l.id}`]: undefined }))
                              touch()
                            }}
                          />
                          {err && <p className="mt-1 text-[0.85rem] font-medium text-danger">{err}</p>}
                        </div>
                        <Dropdown
                          aria-label={`${t('quote.unit')}: ${name}`}
                          options={unitOptions}
                          value={UNITS.includes(l.unit) ? l.unit : 'kg'}
                          searchable={false}
                          onChange={(v) => {
                            update(l.id, { unit: v })
                            touch()
                          }}
                        />
                      </div>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="mt-5 rounded-[4px] border-2 border-dashed border-ink/20 p-5 text-slate">{t('quote.empty')}</p>
            )}
            <Link to="/products" className="label mt-5 inline-flex items-center gap-2 !text-[1rem] text-navy hover:text-ocean">
              <Icon icon="ph:squares-four-bold" width="17" aria-hidden="true" />
              {t('quote.browse')}
            </Link>
          </Step>

          <Step n="2" title={t('quote.step2')}>
            <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
              <Field label={t('quote.destination')} required error={errors.destination}>
                <Dropdown value={form.destination} onChange={setVal('destination')} options={countryOptions} placeholder={t('form.selectCountry')} searchable />
              </Field>
              <Field label={t('quote.port')} hint={t('form.optional')}>
                <Input value={form.port} onChange={set('port')} />
              </Field>
            </div>

            <button
              type="button"
              onClick={() => setMore((m) => !m)}
              aria-expanded={more}
              className="label mt-6 inline-flex items-center gap-2 !text-[1rem] text-navy hover:text-ocean"
            >
              <Icon icon={more ? 'ph:minus-bold' : 'ph:plus-bold'} width="15" aria-hidden="true" />
              {t('quote.more')} <span className="font-normal text-slate">({t('form.optional')})</span>
            </button>
            {more && (
              <div className="mt-5 grid gap-x-6 gap-y-5 md:grid-cols-2">
                <Field label={t('quote.origin')}>
                  <Dropdown value={form.origin} onChange={setVal('origin')} options={countryOptions} placeholder={t('quote.originAny')} searchable clearable />
                </Field>
                <Field label={t('quote.incoterm')}>
                  <Dropdown
                    value={form.incoterm}
                    onChange={setVal('incoterm')}
                    options={[{ value: '', label: t('quote.incotermAny') }, ...INCOTERMS]}
                    searchable={false}
                  />
                </Field>
                <Field label={t('quote.form')}>
                  <Dropdown
                    value={form.form}
                    onChange={setVal('form')}
                    options={[{ value: '', label: t('quote.formAny') }, ...FORMS.map((f) => ({ value: f, label: t(`forms.${f}`) }))]}
                    searchable={false}
                  />
                </Field>
                <Field label={t('quote.date')}>
                  <Input type="date" value={form.date} onChange={set('date')} />
                </Field>
                <Field label={t('quote.notes')} wide>
                  <TextArea rows={4} value={form.notes} onChange={set('notes')} placeholder={t('quote.notesPlaceholder')} />
                </Field>
              </div>
            )}
          </Step>

          <Step n="3" title={t('quote.step3')}>
            <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
              <Field label={t('quote.name')} required error={errors.name}>
                <Input value={form.name} onChange={set('name')} autoComplete="name" />
              </Field>
              <Field label={t('quote.company')} required error={errors.company}>
                <Input value={form.company} onChange={set('company')} autoComplete="organization" />
              </Field>
              <Field label={t('quote.email')} required error={errors.email}>
                <Input type="email" dir="ltr" value={form.email} onChange={set('email')} autoComplete="email" inputMode="email" />
              </Field>
              <Field label={t('quote.phone')} hint={t('form.optional')}>
                <Input type="tel" dir="ltr" value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </Field>
              <Field label={t('quote.country')} hint={t('form.optional')}>
                <Dropdown value={form.country} onChange={setVal('country')} options={countryOptions} placeholder={t('form.selectCountry')} searchable clearable />
              </Field>
            </div>

            {hasErrors && (
              <p role="alert" className="mt-6 border-s-4 border-danger bg-white px-4 py-3">
                {t('form.check')}
              </p>
            )}

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <Button type="submit" variant="gold" className="sm:shrink-0">
                {t('quote.prepare')}
                <Icon icon="ph:arrow-right-bold" width="16" className="flip" aria-hidden="true" />
              </Button>
              <p className="max-w-[54ch] text-[0.9rem] text-slate">{t('quote.privacy')}</p>
            </div>
          </Step>

          {draft && <ReadyToSend draft={draft} subject={`Quotation request: ${form.company.trim()}`} copied={copied} onCopy={copy} innerRef={draftRef} ns="quote" />}

          <p className="text-slate">
            {t('quote.direct')}{' '}
            <a className="text-navy underline underline-offset-4" href={mailto('Seafood quotation request')} dir="ltr">
              {company.email}
            </a>{' '}
            {t('quote.or')}{' '}
            <a className="text-navy underline underline-offset-4" href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp <span dir="ltr">{company.whatsappDisplay}</span>
            </a>
          </p>
        </form>
      </section>
    </>
  )
}

// English names for the message to the trading desk, whatever the page language.
const en = { forms: Object.fromEntries(FORMS.map((f) => [f, f[0].toUpperCase() + f.slice(1)])) }
