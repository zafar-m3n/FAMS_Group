import { useMemo, useRef, useState } from 'react'
import { Icon } from '@iconify/react'
import PageHero from '@/components/ui/PageHero'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import ReadyToSend from '@/components/ui/ReadyToSend'
import { Dropdown, Field, Input, TextArea } from '@/components/ui/Form'
import { images } from '@/data/images'
import { categories, countries, countryName, FORMS } from '@/data/catalogue'
import en from '@/i18n/en'
import { LANGUAGES, useI18n } from '@/i18n'

const TYPES = ['producer', 'farm', 'processor', 'exporter', 'cooperative']
const CERTS = ['HACCP', 'ISO 22000', 'BRCGS', 'IFS', 'FSSC 22000', 'MSC', 'ASC', 'BAP', 'Halal', 'EU approval number', 'FDA registration']
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const newLine = () => ({ key: Math.random().toString(36).slice(2), name: '', category: '', form: '', origin: '', capacity: '', moq: '', price: '' })

function Block({ n, title, children }) {
  return (
    <fieldset className="border-t-2 border-ink pt-6">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-baseline gap-3" aria-hidden="true">
        <span className="narrow grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-[1rem] font-extrabold text-white">{n}</span>
        <h3 className="text-[1.35rem]">{title}</h3>
      </div>
      <div className="mt-5">{children}</div>
    </fieldset>
  )
}

export default function Suppliers() {
  const { t, lang, country } = useI18n()
  const [f, setF] = useState({ company: '', country: '', type: '', website: '', name: '', role: '', email: '', phone: '', certs: [], otherCert: '', markets: '', notes: '', consent: false })
  const [lines, setLines] = useState([newLine()])
  const [errors, setErrors] = useState({})
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  const readyRef = useRef(null)

  const countryOptions = useMemo(
    () => countries.map((c) => ({ value: c.code, label: country(c.code, c.name) })).sort((a, b) => a.label.localeCompare(b.label, lang)),
    [country, lang],
  )
  const typeOptions = TYPES.map((x) => ({ value: x, label: t(`suppliers.types.${x}`) }))
  const catOptions = categories.map((c) => ({ value: c.slug, label: t(`categories.${c.slug}.name`) }))
  const formOptions = FORMS.map((x) => ({ value: x, label: t(`forms.${x}`) }))

  const touch = () => {
    setDraft('')
    setCopied(false)
  }
  const setVal = (k) => (v) => {
    setF((s) => ({ ...s, [k]: v }))
    setErrors((e) => ({ ...e, [k]: undefined }))
    touch()
  }
  const set = (k) => (e) => setVal(k)(e.target.value)
  const setLine = (key, k, v) => {
    setLines((ls) => ls.map((l) => (l.key === key ? { ...l, [k]: v } : l)))
    if (k === 'name') setErrors((e) => ({ ...e, [`p-${key}`]: undefined }))
    touch()
  }
  const toggleCert = (c) => {
    setF((s) => ({ ...s, certs: s.certs.includes(c) ? s.certs.filter((x) => x !== c) : [...s.certs, c] }))
    touch()
  }

  const prepare = (ev) => {
    ev.preventDefault()
    const e = {}
    if (!f.company.trim()) e.company = t('form.needValue')
    if (!f.country) e.country = t('form.needValue')
    if (!f.type) e.type = t('form.needValue')
    if (!f.name.trim()) e.name = t('form.needValue')
    if (!EMAIL.test(f.email.trim())) e.email = t('form.needEmail')
    lines.forEach((l, i) => {
      if (i === 0 && !l.name.trim()) e[`p-${l.key}`] = t('form.needValue')
    })
    if (!f.consent) e.consent = t('suppliers.needConsent')
    setErrors(e)
    if (Object.keys(e).length) {
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"]')?.focus?.())
      return
    }

    const filled = lines.filter((l) => l.name.trim())
    const product = (l, i) =>
      [
        `${i + 1}. ${l.name.trim()}`,
        l.category && `   Category: ${en.categories[l.category].name}`,
        l.form && `   Form: ${en.forms[l.form]}`,
        l.origin && `   Origin: ${countryName(l.origin)}`,
        l.capacity && `   Monthly capacity: ${l.capacity}`,
        l.moq && `   Minimum order: ${l.moq}`,
        l.price && `   Indicative price and terms: ${l.price}`,
      ]
        .filter(Boolean)
        .join('\n')
    const certs = [...f.certs, f.otherCert.trim()].filter(Boolean)
    const text = [
      'LOJAYN GLOBAL SEAFOOD TRADING: supplier product submission',
      '',
      `Company: ${f.company.trim()}`,
      `Country: ${countryName(f.country)}`,
      `Type of business: ${en.suppliers.types[f.type]}`,
      f.website.trim() ? `Website: ${f.website.trim()}` : null,
      '',
      `Contact: ${f.name.trim()}${f.role ? `, ${f.role.trim()}` : ''}`,
      `Email: ${f.email.trim()}`,
      f.phone.trim() ? `Phone / WhatsApp: ${f.phone.trim()}` : null,
      '',
      'Products:',
      ...filled.map(product),
      '',
      `Certificates: ${certs.length ? certs.join(', ') : 'None listed'}`,
      f.markets.trim() ? `Current export markets: ${f.markets.trim()}` : null,
      f.notes.trim() ? `\nNotes:\n${f.notes.trim()}` : null,
      lang !== 'en' ? `Preferred language: ${LANGUAGES.find((l) => l.code === lang).name}` : null,
      '',
      'The supplier confirms the information is accurate and agrees to be contacted by Lojayn.',
    ]
      .filter((l) => l !== null)
      .join('\n')
    setDraft(text)
    setCopied(false)
    requestAnimationFrame(() => {
      readyRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
      readyRef.current?.focus({ preventScroll: true })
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

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <>
      <PageHero title={t('suppliers.title')} kicker={t('suppliers.kicker')}>
        <p>{t('suppliers.lead')}</p>
        <a href="#submit" className="label mt-6 inline-flex items-center gap-2 rounded-[3px] bg-gold px-5 py-3 !text-[1rem] text-ink hover:bg-goldlight">
          {t('suppliers.formTitle')}
          <Icon icon="ph:arrow-down-bold" width="16" aria-hidden="true" />
        </a>
      </PageHero>

      <section>
        <div className="mx-auto max-w-[88rem] px-5 py-14 md:px-8 md:py-20">
          <h2 className="text-[clamp(1.7rem,3vw,2.5rem)]">{t('suppliers.stepsTitle')}</h2>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span aria-hidden="true" className="absolute top-[1.1rem] inset-x-0 hidden h-[2px] bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_10px,transparent_10px_18px)] opacity-25 lg:block" />
            {t('suppliers.steps').map((s, i) => (
              <li key={s.title} className="relative">
                <span className="narrow relative grid h-9 w-9 place-items-center rounded-full bg-navy text-[1.1rem] font-extrabold text-white ring-8 ring-harbour">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-[1.3rem]">{s.title}</h3>
                <p className="mt-2 max-w-[38ch] text-slate">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-[88rem] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12 lg:items-center">
          <div className="aspect-[4/3] overflow-hidden rounded-[4px] lg:col-span-6">
            <Photo image={images.boat} sizes="(min-width: 1024px) 48vw, 100vw" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-[clamp(1.7rem,3vw,2.5rem)]">{t('suppliers.lookTitle')}</h2>
            <ul className="mt-6 space-y-4">
              {t('suppliers.look').map((x) => (
                <li key={x} className="flex gap-3">
                  <Icon icon="ph:seal-check-fill" width="24" className="mt-0.5 shrink-0 text-ocean" aria-hidden="true" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="submit" className="scroll-mt-[4.5rem]">
        <form onSubmit={prepare} noValidate className="mx-auto grid max-w-[88rem] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-[clamp(1.8rem,3.2vw,2.7rem)]">{t('suppliers.formTitle')}</h2>
              <p className="mt-4 text-slate">{t('suppliers.formLead')}</p>
              <div className="mt-8 rounded-[4px] bg-white p-5 shadow-[0_0_0_1px_rgba(3,27,66,0.08)]">
                <p className="label text-bronze">{t('suppliers.noteTitle')}</p>
                <p className="mt-2 text-[0.95rem] text-slate">{t('suppliers.note')}</p>
              </div>
            </div>
          </div>

          <div className="space-y-10 lg:col-span-8">
            <Block n="1" title={t('suppliers.sCompany')}>
              <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
                <Field label={t('suppliers.companyName')} required error={errors.company}>
                  <Input value={f.company} onChange={set('company')} autoComplete="organization" />
                </Field>
                <Field label={t('suppliers.country')} required error={errors.country}>
                  <Dropdown value={f.country} onChange={setVal('country')} options={countryOptions} placeholder={t('form.selectCountry')} searchable />
                </Field>
                <Field label={t('suppliers.type')} required error={errors.type}>
                  <Dropdown value={f.type} onChange={setVal('type')} options={typeOptions} searchable={false} />
                </Field>
                <Field label={t('suppliers.website')} hint={t('form.optional')}>
                  <Input type="url" dir="ltr" value={f.website} onChange={set('website')} placeholder="https://" />
                </Field>
              </div>
            </Block>

            <Block n="2" title={t('suppliers.sContact')}>
              <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
                <Field label={t('suppliers.name')} required error={errors.name}>
                  <Input value={f.name} onChange={set('name')} autoComplete="name" />
                </Field>
                <Field label={t('suppliers.role')} hint={t('form.optional')}>
                  <Input value={f.role} onChange={set('role')} autoComplete="organization-title" />
                </Field>
                <Field label={t('suppliers.email')} required error={errors.email}>
                  <Input type="email" dir="ltr" value={f.email} onChange={set('email')} autoComplete="email" inputMode="email" />
                </Field>
                <Field label={t('suppliers.phone')} hint={t('form.optional')}>
                  <Input type="tel" dir="ltr" value={f.phone} onChange={set('phone')} autoComplete="tel" />
                </Field>
              </div>
            </Block>

            <Block n="3" title={t('suppliers.sProducts')}>
              <ul className="space-y-4">
                {lines.map((l, i) => (
                  <li key={l.key} className="rounded-[4px] bg-white p-4 shadow-[0_0_0_1px_rgba(3,27,66,0.1)] md:p-5">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="label text-navy">{t('suppliers.productN', { n: i + 1 })}</p>
                      {lines.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            setLines((ls) => ls.filter((x) => x.key !== l.key))
                            touch()
                          }}
                          className="label inline-flex items-center gap-1.5 !text-[0.9rem] text-slate hover:text-danger"
                        >
                          <Icon icon="ph:trash-bold" width="15" aria-hidden="true" />
                          {t('form.remove')}
                        </button>
                      )}
                    </div>
                    <div className="grid gap-x-5 gap-y-4 md:grid-cols-2">
                      <Field label={t('suppliers.productName')} required={i === 0} error={errors[`p-${l.key}`]} wide>
                        <Input value={l.name} onChange={(e) => setLine(l.key, 'name', e.target.value)} placeholder={t('suppliers.productPlaceholder')} />
                      </Field>
                      <Field label={t('suppliers.category')}>
                        <Dropdown value={l.category} onChange={(v) => setLine(l.key, 'category', v)} options={catOptions} searchable={false} />
                      </Field>
                      <Field label={t('suppliers.form')}>
                        <Dropdown value={l.form} onChange={(v) => setLine(l.key, 'form', v)} options={formOptions} searchable={false} />
                      </Field>
                      <Field label={t('product.origin')}>
                        <Dropdown value={l.origin} onChange={(v) => setLine(l.key, 'origin', v)} options={countryOptions} placeholder={t('form.selectCountry')} searchable />
                      </Field>
                      <Field label={t('suppliers.capacity')}>
                        <Input value={l.capacity} onChange={(e) => setLine(l.key, 'capacity', e.target.value)} placeholder={t('suppliers.capacityPlaceholder')} />
                      </Field>
                      <Field label={t('suppliers.moq')}>
                        <Input value={l.moq} onChange={(e) => setLine(l.key, 'moq', e.target.value)} />
                      </Field>
                      <Field label={t('suppliers.price')}>
                        <Input value={l.price} onChange={(e) => setLine(l.key, 'price', e.target.value)} placeholder={t('suppliers.pricePlaceholder')} />
                      </Field>
                    </div>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setLines((ls) => [...ls, newLine()])
                  touch()
                }}
                className="label mt-4 inline-flex items-center gap-2 rounded-[3px] border-2 border-dashed border-ink/30 px-4 py-3 !text-[1rem] text-navy hover:border-navy"
              >
                <Icon icon="ph:plus-bold" width="15" aria-hidden="true" />
                {t('suppliers.addProduct')}
              </button>
            </Block>

            <Block n="4" title={t('suppliers.sProof')}>
              <p className="label mb-3 !text-[0.92rem]">{t('suppliers.certs')}</p>
              <div className="flex flex-wrap gap-2" role="group" aria-label={t('suppliers.certs')}>
                {CERTS.map((c) => {
                  const on = f.certs.includes(c)
                  return (
                    <button
                      key={c}
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggleCert(c)}
                      dir="ltr"
                      className={`label inline-flex items-center gap-1.5 rounded-full border-[1.5px] px-3.5 py-2 !text-[0.92rem] transition-colors ${
                        on ? 'border-navy bg-navy text-white' : 'border-ink/20 bg-white hover:border-ink/50'
                      }`}
                    >
                      {on && <Icon icon="ph:check-bold" width="13" aria-hidden="true" />}
                      {c}
                    </button>
                  )
                })}
              </div>
              <div className="mt-5 grid gap-x-6 gap-y-5 md:grid-cols-2">
                <Field label={t('suppliers.otherCert')}>
                  <Input value={f.otherCert} onChange={set('otherCert')} />
                </Field>
                <Field label={t('suppliers.markets')}>
                  <Input value={f.markets} onChange={set('markets')} />
                </Field>
                <Field label={t('suppliers.notes')} wide>
                  <TextArea rows={3} value={f.notes} onChange={set('notes')} />
                </Field>
              </div>

              <p className="mt-6 flex gap-3 rounded-[4px] bg-mist p-4 text-[0.95rem]">
                <Icon icon="ph:paperclip-bold" width="20" className="mt-0.5 shrink-0 text-navy" aria-hidden="true" />
                {t('suppliers.attach')}
              </p>

              <label className="mt-6 flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={f.consent}
                  onChange={(e) => setVal('consent')(e.target.checked)}
                  aria-invalid={errors.consent ? true : undefined}
                  className="mt-1 h-5 w-5 shrink-0 accent-navy"
                />
                <span>
                  {t('suppliers.consent')}
                  {errors.consent && <span className="mt-1 block text-[0.88rem] font-medium text-danger">{errors.consent}</span>}
                </span>
              </label>

              {hasErrors && (
                <p role="alert" className="mt-6 border-s-4 border-danger bg-white px-4 py-3">
                  {t('form.check')}
                </p>
              )}

              <Button type="submit" variant="gold" className="mt-8 w-full sm:w-auto">
                {t('suppliers.prepare')}
                <Icon icon="ph:arrow-right-bold" width="16" className="flip" aria-hidden="true" />
              </Button>
            </Block>

            {draft && (
              <ReadyToSend
                draft={draft}
                subject={`Supplier product submission: ${f.company.trim()}`}
                copied={copied}
                onCopy={copy}
                innerRef={readyRef}
                ns="suppliers"
              />
            )}
          </div>
        </form>
      </section>
    </>
  )
}
