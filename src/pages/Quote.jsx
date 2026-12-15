import { useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon } from '@iconify/react'
import PageHero from '@/components/ui/PageHero'
import Button from '@/components/ui/Button'
import { Dropdown, Field, Input, TextArea } from '@/components/ui/Form'
import { useQuote } from '@/context/QuoteContext'
import { products, countries } from '@/data/catalogue'
import { company, mailto, whatsappLink } from '@/data/company'

const UNITS = ['kg', 'tonnes', 'pieces', 'cartons', 'containers']
const TERMS = ['To be agreed', 'FOB', 'CFR', 'CIF', 'EXW', 'FCA', 'DAP']
const CONDITIONS = ['To be agreed', 'Live', 'Fresh', 'Chilled', 'Frozen', 'Dried', 'Salted', 'Processed', 'Other']
const PAYMENTS = ['To be agreed', 'Bank transfer (TT)', 'USDT (where permitted)']

const EMPTY = {
  company: '',
  contact: '',
  email: '',
  phone: '',
  wechat: '',
  country: '',
  source: '',
  destination: '',
  port: '',
  term: TERMS[0],
  condition: CONDITIONS[0],
  payment: PAYMENTS[0],
  date: '',
  notes: '',
}

const countryNames = countries.map((c) => c.name)

function Part({ index, title, children }) {
  return (
    <fieldset className="grid gap-8 border-t-2 border-ink pt-8 lg:grid-cols-12">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-baseline gap-4 lg:col-span-4" aria-hidden="true">
        <span className="narrow text-[2.6rem] leading-none font-extrabold text-signal">{index}</span>
        <h2 className="text-[clamp(1.5rem,2.2vw,1.9rem)]">{title}</h2>
      </div>
      <div className="lg:col-span-8">{children}</div>
    </fieldset>
  )
}

export default function Quote() {
  const { items, update, remove, clear } = useQuote()
  const [params] = useSearchParams()
  const [form, setForm] = useState(() => {
    // A route picked on the homepage arrives as ?from=Country&to=Country.
    const known = (n) => (n && countryNames.includes(n) ? n : '')
    return { ...EMPTY, source: known(params.get('from')), destination: known(params.get('to')) }
  })
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')
  const draftRef = useRef(null)

  const lines = useMemo(
    () =>
      Object.entries(items)
        .map(([id, v]) => ({ ...v, product: products.find((p) => p.id === id) }))
        .filter((l) => l.product),
    [items],
  )

  const setVal = (k) => (v) => {
    setForm((f) => ({ ...f, [k]: v }))
    setDraft('')
  }
  const set = (k) => (e) => setVal(k)(e.target.value)

  const prepare = (e) => {
    e.preventDefault()
    if (!lines.length && !form.notes.trim()) {
      setError('Add at least one product from the catalogue, or describe the product you need under specifications.')
      return
    }
    setError('')
    const productLines = lines.length
      ? lines.map((l, i) => `${i + 1}. ${l.product.name}: ${l.quantity ? `${l.quantity} ${l.unit}` : 'quantity to confirm'}`)
      : ['See specifications below']
    const text = [
      'FAMS GROUP OCEAN GATEWAY: quotation request',
      '',
      `Company: ${form.company}`,
      `Contact person: ${form.contact}`,
      `Email: ${form.email}`,
      form.phone ? `Phone / WhatsApp: ${form.phone}` : null,
      form.wechat ? `WeChat ID: ${form.wechat}` : null,
      `Customer country: ${form.country}`,
      '',
      'Products:',
      ...productLines,
      '',
      `Source country: ${form.source || 'Any (FAMS to recommend)'}`,
      `Destination: ${form.destination}${form.port ? `, ${form.port}` : ''}`,
      `Trade term: ${form.term}`,
      `Product condition: ${form.condition}`,
      `Payment method: ${form.payment}`,
      form.date ? `Requested delivery date: ${form.date}` : null,
      form.notes.trim() ? `\nSpecifications / other products:\n${form.notes.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join('\n')
    setDraft(text)
    setCopied(false)
    requestAnimationFrame(() => draftRef.current?.focus())
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(draft)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <PageHero title="Request a quote" kicker="Three parts, no checkout">
        <p className="text-slate">
          Build your enquiry here, then send it to FAMS GROUP by email or WhatsApp. Nothing is ordered or paid for on
          this site; every enquiry is non-binding until we agree terms with you directly.
        </p>
      </PageHero>

      <section className="pt-14 pb-24 md:pt-20">
        <form onSubmit={prepare} className="mx-auto max-w-[88rem] space-y-16 px-5 md:px-8">
          <Part index="1" title="Your products">
            {lines.length ? (
              <>
                <ul className="divide-y divide-ink/10 rounded-[3px] border-2 border-ink/15 bg-white">
                  {lines.map((l) => (
                    <li key={l.product.id} className="grid gap-3 p-4 md:grid-cols-12 md:items-center">
                      <p className="font-bold md:col-span-6">{l.product.name}</p>
                      <div className="flex gap-3 md:col-span-4">
                        <Input
                          type="number"
                          min="0"
                          step="any"
                          inputMode="decimal"
                          placeholder="Quantity"
                          aria-label={`Quantity for ${l.product.name}`}
                          value={l.quantity}
                          onChange={(e) => {
                            update(l.product.id, { quantity: e.target.value })
                            setDraft('')
                          }}
                          className="flex-1"
                        />
                        <Dropdown
                          className="w-40"
                          aria-label={`Unit for ${l.product.name}`}
                          options={UNITS}
                          value={l.unit}
                          onChange={(v) => {
                            update(l.product.id, { unit: v })
                            setDraft('')
                          }}
                        />
                      </div>
                      <div className="md:col-span-2 md:text-right">
                        <button
                          type="button"
                          onClick={() => {
                            remove(l.product.id)
                            setDraft('')
                          }}
                          className="label !text-[0.92rem] text-signal hover:underline"
                          aria-label={`Remove ${l.product.name}`}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
                  <Link to="/products" className="label inline-flex items-center gap-2 !text-[1rem] text-navy">
                    <Icon icon="ph:plus-bold" width="15" aria-hidden="true" />
                    Add more products
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      clear()
                      setDraft('')
                    }}
                    className="label !text-[1rem] text-slate hover:text-ink"
                  >
                    Clear the list
                  </button>
                </div>
              </>
            ) : (
              <div className="rounded-[3px] border-2 border-dashed border-ink/20 p-6">
                <p className="max-w-[50ch] text-slate">
                  Your list is empty. Choose products from the catalogue, or describe what you need under specifications
                  below.
                </p>
                <Button to="/products" variant="outline" className="mt-5">
                  Browse the catalogue
                </Button>
              </div>
            )}
          </Part>

          <Part index="2" title="Your details">
            <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
              <Field label="Company name" required>
                <Input value={form.company} onChange={set('company')} required autoComplete="organization" />
              </Field>
              <Field label="Contact person" required>
                <Input value={form.contact} onChange={set('contact')} required autoComplete="name" />
              </Field>
              <Field label="Business email" required>
                <Input type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
              </Field>
              <Field label="Phone or WhatsApp">
                <Input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </Field>
              <Field label="Your country" required>
                <Dropdown value={form.country} onChange={setVal('country')} options={countryNames} placeholder="Select country" required />
              </Field>
              <Field label="WeChat ID">
                <Input value={form.wechat} onChange={set('wechat')} />
              </Field>
            </div>
          </Part>

          <Part index="3" title="Shipping and terms">
            <div className="grid gap-x-6 gap-y-5 md:grid-cols-2">
              <Field label="Source country">
                <Dropdown value={form.source} onChange={setVal('source')} options={countryNames} placeholder="Any, let FAMS recommend" clearable />
              </Field>
              <Field label="Destination country" required>
                <Dropdown value={form.destination} onChange={setVal('destination')}
                  options={countryNames}
                  placeholder="Select country"
                  required
                />
              </Field>
              <Field label="Delivery port or city">
                <Input value={form.port} onChange={set('port')} />
              </Field>
              <Field label="Requested delivery date">
                <Input type="date" value={form.date} onChange={set('date')} />
              </Field>
              <Field label="Trade term">
                <Dropdown value={form.term} onChange={setVal('term')} options={TERMS} />
              </Field>
              <Field label="Product condition">
                <Dropdown value={form.condition} onChange={setVal('condition')} options={CONDITIONS} />
              </Field>
              <Field label="Payment method">
                <Dropdown value={form.payment} onChange={setVal('payment')} options={PAYMENTS} />
              </Field>
              <Field label="Specifications or other products" wide>
                <TextArea
                  rows={4}
                  value={form.notes}
                  onChange={set('notes')}
                  placeholder="Species, size, grade, packaging, or a product that is not in the catalogue"
                />
              </Field>
            </div>

            {error && (
              <p role="alert" className="mt-6 border-l-4 border-signal bg-white px-4 py-3">
                {error}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button type="submit">Prepare enquiry</Button>
              <p className="max-w-[52ch] text-[0.9rem] text-slate">
                Preparing does not send anything. Once you send it, FAMS GROUP keeps your business contact details to
                reply and manage your enquiry. Privacy requests: {company.email}.
              </p>
            </div>
          </Part>

          {draft && (
            <div className="rounded-[4px] bg-navy p-6 text-white md:p-10">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h2 className="text-[clamp(1.7rem,2.6vw,2.3rem)]">Ready to send</h2>
                  <p className="mt-3 text-white/80">Check the details, then choose how to send them to FAMS GROUP.</p>
                  <div className="mt-6 flex flex-col items-start gap-3">
                    <Button href={mailto(`Quotation request: ${form.company}`, draft)} variant="light">
                      <Icon icon="ph:envelope-simple-bold" width="18" aria-hidden="true" />
                      Send by email
                    </Button>
                    <Button href={whatsappLink(draft)} variant="ghost" target="_blank" rel="noreferrer">
                      <Icon icon="ph:whatsapp-logo-bold" width="18" aria-hidden="true" />
                      Send on WhatsApp
                    </Button>
                    <Button variant="ghost" onClick={copy}>
                      <Icon icon={copied ? 'ph:check-bold' : 'ph:copy-bold'} width="18" aria-hidden="true" />
                      {copied ? 'Copied' : 'Copy for WeChat'}
                    </Button>
                  </div>
                  <p className="mt-3 text-[0.9rem] text-white/70" aria-live="polite">
                    {copied ? 'Copied. Paste it into your WeChat message to FAMS GROUP.' : ''}
                  </p>
                </div>
                <textarea
                  ref={draftRef}
                  readOnly
                  value={draft}
                  rows={Math.min(24, draft.split('\n').length + 1)}
                  aria-label="Prepared enquiry"
                  className="w-full resize-y rounded-[3px] bg-white p-5 text-[0.95rem] leading-relaxed text-ink outline-none focus:ring-4 focus:ring-flag lg:col-span-8"
                />
              </div>
            </div>
          )}

          <p className="text-slate">
            Prefer to write directly?{' '}
            <a className="text-navy underline underline-offset-4" href={mailto('Seafood quotation request')}>
              {company.email}
            </a>{' '}
            or{' '}
            <a className="text-navy underline underline-offset-4" href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp {company.whatsappDisplay}
            </a>
            .
          </p>
        </form>
      </section>
    </>
  )
}
