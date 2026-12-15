import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import PageHero from '@/components/ui/PageHero'
import Button from '@/components/ui/Button'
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

const field =
  'mt-2 w-full border-b border-pearl/20 bg-transparent py-2.5 text-[1.05rem] text-pearl outline-none transition-colors duration-300 placeholder:text-pearl/30 hover:border-pearl/40 focus:border-lagoon'

function Field({ label, required, wide, children }) {
  return (
    <label className={`block ${wide ? 'md:col-span-2' : ''}`}>
      <span className="text-[0.85rem] text-pearl/60">
        {label}
        {required && <span className="text-lagoon"> *</span>}
      </span>
      {children}
    </label>
  )
}

function Select({ value, onChange, options, placeholder, required }) {
  return (
    <select className={field} value={value} onChange={onChange} required={required}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  )
}

const countryNames = countries.map((c) => c.name)

function Chapter({ index, title, children }) {
  return (
    <fieldset className="border-t hairline pt-10">
      <legend className="sr-only">{title}</legend>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-display text-xl text-lagoon italic">{index}</p>
          <h2 className="mt-2 text-[clamp(2.2rem,3.6vw,3.4rem)]" aria-hidden="true">
            {title}
          </h2>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </fieldset>
  )
}

export default function Quote() {
  const { items, update, remove, clear } = useQuote()
  const [form, setForm] = useState(EMPTY)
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

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setDraft('')
  }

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
      <PageHero title="Request a quote" kicker="Three steps, no checkout">
        <p>
          Build your enquiry here, then send it to FAMS GROUP by email or WhatsApp. Nothing is ordered or paid for on
          this site; every enquiry is non-binding until we agree terms with you directly.
        </p>
      </PageHero>

      <section className="relative pb-40">
        <form onSubmit={prepare} className="mx-auto max-w-[90rem] space-y-24 px-5 md:px-10">
          <Chapter index="One" title="Your products">
            {lines.length ? (
              <>
                <ul className="border-t hairline">
                  {lines.map((l) => (
                    <li key={l.product.id} className="grid gap-4 border-b hairline py-6 md:grid-cols-12 md:items-center">
                      <p className="font-display text-[1.6rem] leading-tight md:col-span-6">{l.product.name}</p>
                      <div className="flex gap-4 md:col-span-4">
                        <label className="flex-1">
                          <span className="sr-only">Quantity for {l.product.name}</span>
                          <input
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            placeholder="Quantity"
                            value={l.quantity}
                            onChange={(e) => {
                              update(l.product.id, { quantity: e.target.value })
                              setDraft('')
                            }}
                            className={`${field} mt-0`}
                          />
                        </label>
                        <label>
                          <span className="sr-only">Unit for {l.product.name}</span>
                          <select
                            value={l.unit}
                            onChange={(e) => {
                              update(l.product.id, { unit: e.target.value })
                              setDraft('')
                            }}
                            className={`${field} mt-0`}
                          >
                            {UNITS.map((u) => (
                              <option key={u}>{u}</option>
                            ))}
                          </select>
                        </label>
                      </div>
                      <div className="md:col-span-2 md:text-right">
                        <button
                          type="button"
                          onClick={() => {
                            remove(l.product.id)
                            setDraft('')
                          }}
                          className="text-[0.85rem] text-pearl/55 transition-colors hover:text-pearl"
                          aria-label={`Remove ${l.product.name}`}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[0.95rem]">
                  <Link to="/products" className="border-b border-pearl/40 pb-0.5 hover:border-pearl">
                    Add more products
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      clear()
                      setDraft('')
                    }}
                    className="text-pearl/55 hover:text-pearl"
                  >
                    Clear the list
                  </button>
                </div>
              </>
            ) : (
              <div>
                <p className="max-w-[46ch] text-lg text-pearl/75">
                  Your list is empty. Choose products from the catalogue, or describe what you need under
                  specifications below.
                </p>
                <Button to="/products" variant="quiet" className="mt-6">
                  Browse the catalogue
                </Button>
              </div>
            )}
          </Chapter>

          <Chapter index="Two" title="Your details">
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
              <Field label="Company name" required>
                <input className={field} value={form.company} onChange={set('company')} required autoComplete="organization" />
              </Field>
              <Field label="Contact person" required>
                <input className={field} value={form.contact} onChange={set('contact')} required autoComplete="name" />
              </Field>
              <Field label="Business email" required>
                <input type="email" className={field} value={form.email} onChange={set('email')} required autoComplete="email" />
              </Field>
              <Field label="Phone or WhatsApp">
                <input type="tel" className={field} value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </Field>
              <Field label="Your country" required>
                <Select value={form.country} onChange={set('country')} options={countryNames} placeholder="Select country" required />
              </Field>
              <Field label="WeChat ID">
                <input className={field} value={form.wechat} onChange={set('wechat')} />
              </Field>
            </div>
          </Chapter>

          <Chapter index="Three" title="Shipping and terms">
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
              <Field label="Source country">
                <Select value={form.source} onChange={set('source')} options={countryNames} placeholder="Any, let FAMS recommend" />
              </Field>
              <Field label="Destination country" required>
                <Select
                  value={form.destination}
                  onChange={set('destination')}
                  options={countryNames}
                  placeholder="Select country"
                  required
                />
              </Field>
              <Field label="Delivery port or city">
                <input className={field} value={form.port} onChange={set('port')} />
              </Field>
              <Field label="Requested delivery date">
                <input type="date" className={field} value={form.date} onChange={set('date')} />
              </Field>
              <Field label="Trade term">
                <Select value={form.term} onChange={set('term')} options={TERMS} />
              </Field>
              <Field label="Product condition">
                <Select value={form.condition} onChange={set('condition')} options={CONDITIONS} />
              </Field>
              <Field label="Payment method">
                <Select value={form.payment} onChange={set('payment')} options={PAYMENTS} />
              </Field>
              <Field label="Specifications or other products" wide>
                <textarea
                  rows={4}
                  className={`${field} resize-y`}
                  value={form.notes}
                  onChange={set('notes')}
                  placeholder="Species, size, grade, packaging, or a product that is not in the catalogue"
                />
              </Field>
            </div>

            {error && (
              <p role="alert" className="mt-8 border-l border-signal pl-4 text-pearl">
                {error}
              </p>
            )}

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <Button type="submit">Prepare enquiry</Button>
              <p className="caption max-w-[52ch]">
                Preparing does not send anything. Once you send it, FAMS GROUP keeps your business contact details to
                reply and manage your enquiry. Privacy requests: {company.email}.
              </p>
            </div>
          </Chapter>

          {draft && (
            <div className="rounded-[6px] border border-pearl/15 bg-deep/70 p-6 backdrop-blur-xl md:p-12">
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <h2 className="text-[clamp(2.4rem,4vw,3.8rem)]">Ready to send</h2>
                  <p className="mt-4 text-pearl/70">Check the details, then choose how to send them to FAMS GROUP.</p>
                  <div className="mt-8 flex flex-col items-start gap-3">
                    <Button href={mailto(`Quotation request: ${form.company}`, draft)}>
                      <Icon icon="ph:envelope-simple-light" width="20" aria-hidden="true" />
                      Send by email
                    </Button>
                    <Button href={whatsappLink(draft)} variant="quiet" target="_blank" rel="noreferrer">
                      <Icon icon="ph:whatsapp-logo-light" width="20" aria-hidden="true" />
                      Send on WhatsApp
                    </Button>
                    <Button variant="quiet" onClick={copy}>
                      <Icon icon={copied ? 'ph:check-light' : 'ph:copy-light'} width="20" aria-hidden="true" />
                      {copied ? 'Copied' : 'Copy for WeChat'}
                    </Button>
                  </div>
                  <p className="caption mt-4" aria-live="polite">
                    {copied ? 'Copied. Paste it into your WeChat message to FAMS GROUP.' : ''}
                  </p>
                </div>
                <textarea
                  ref={draftRef}
                  readOnly
                  value={draft}
                  rows={Math.min(24, draft.split('\n').length + 1)}
                  aria-label="Prepared enquiry"
                  className="w-full resize-y rounded-[4px] border border-pearl/10 bg-abyss/60 p-5 text-[0.95rem] leading-relaxed text-pearl/85 outline-none focus:border-lagoon/60 lg:col-span-8"
                />
              </div>
            </div>
          )}

          <p className="text-pearl/60">
            Prefer to write directly?{' '}
            <a className="text-pearl underline decoration-pearl/30 underline-offset-4 hover:decoration-pearl" href={mailto('Seafood quotation request')}>
              {company.email}
            </a>{' '}
            or{' '}
            <a
              className="text-pearl underline decoration-pearl/30 underline-offset-4 hover:decoration-pearl"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp {company.whatsappDisplay}
            </a>
            .
          </p>
        </form>
      </section>
    </>
  )
}
