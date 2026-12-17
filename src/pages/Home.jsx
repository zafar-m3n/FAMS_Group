import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '@iconify/react'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import RouteMap from '@/components/ui/RouteMap'
import RoutePicker from '@/components/ui/RoutePicker'
import AddToQuote from '@/components/ui/AddToQuote'
import QuoteBar from '@/components/ui/QuoteBar'
import { inputClass } from '@/components/ui/Form'
import { images } from '@/data/images'
import { categories, products } from '@/data/catalogue'
import { company, whatsappLink } from '@/data/company'
import { useI18n } from '@/i18n'

const Arrow = ({ size = 16, className = '' }) => (
  <Icon icon="ph:arrow-right-bold" width={size} className={`flip ${className}`} aria-hidden="true" />
)

function SectionHead({ kicker, title, lead, tone = 'light' }) {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <p className={`label ${tone === 'dark' ? 'text-goldlight' : 'text-bronze'}`}>{kicker}</p>
        <h2 className="mt-3 text-[clamp(1.85rem,3.4vw,3rem)]">{title}</h2>
      </div>
      {lead && (
        <p className={`max-w-[46ch] lg:col-span-4 lg:col-start-9 ${tone === 'dark' ? 'text-white/75' : 'text-slate'}`}>{lead}</p>
      )}
    </div>
  )
}

function Hero() {
  const { t } = useI18n()
  const [route, setRoute] = useState({ from: 'NO', to: 'JP' })
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="mx-auto grid max-w-[88rem] gap-10 px-5 pt-10 pb-12 md:px-8 md:pt-16 lg:h-[calc(100svh-4.5rem)] lg:min-h-[34rem] lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-[clamp(1.5rem,4vh,3rem)]">
        <div className="lg:col-span-5">
          <p className="label text-goldlight">{t('home.kicker')}</p>
          <h1 className="mt-5 text-[clamp(2.3rem,min(4.2vw,7.2vh),3.9rem)] lg:mt-[clamp(0.75rem,2vh,1.25rem)]">
            {t('home.title').map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[46ch] text-[1.1rem] text-white/75 lg:mt-[clamp(1rem,2.6vh,1.5rem)]">{t('home.lead')}</p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-[clamp(1.25rem,3.4vh,2rem)]">
            <Button to="/quote" variant="gold">
              {t('home.ctaBuyer')}
              <Arrow />
            </Button>
            <Button to="/suppliers" variant="ghost">
              {t('home.ctaSupplier')}
            </Button>
          </div>
        </div>
        <div className="lg:col-span-7 lg:flex lg:h-full lg:min-h-0 lg:flex-col lg:justify-center">
          <div className="lg:flex lg:min-h-0 lg:flex-1 lg:items-center">
            <RouteMap from={route.from === 'ANY' ? null : route.from} to={route.to} label={t('route.mapLabel')} className="w-full text-white lg:h-full lg:max-h-[38rem]" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.85rem] text-white/60">
            <span className="inline-flex items-center gap-2">
              <span className="h-[2px] w-5 bg-gold" />
              {t('route.legendRoute')}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-px w-5 border-t border-dashed border-white/50" />
              {t('route.legendLanes')}
            </span>
          </div>
          <div className="mt-6 lg:mt-[clamp(0.75rem,2.4vh,1.5rem)]">
            <RoutePicker from={route.from} to={route.to} onChange={setRoute} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const { t } = useI18n()
  const sides = [
    { key: 'buyer', to: '/products', image: images.port, icon: 'ph:shopping-cart-simple-bold' },
    { key: 'supplier', to: '/suppliers', image: images.boat, icon: 'ph:package-bold' },
  ]
  return (
    <section>
      <div className="mx-auto max-w-[88rem] px-5 py-16 md:px-8 md:py-24">
        <SectionHead kicker={t('home.servicesKicker')} title={t('home.servicesTitle')} />
        <div className="relative mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {sides.map((s) => (
            <article key={s.key} className="flex flex-col overflow-hidden rounded-[4px] bg-white shadow-[0_0_0_1px_rgba(3,27,66,0.08)]">
              <div className="aspect-[16/8] overflow-hidden">
                <Photo image={s.image} sizes="(min-width: 1024px) 45vw, 100vw" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <p className="label inline-flex items-center gap-2 text-bronze">
                  <Icon icon={s.icon} width="18" aria-hidden="true" />
                  {t(`home.${s.key}.tag`)}
                </p>
                <h3 className="mt-2 text-[clamp(1.45rem,2.2vw,1.9rem)]">{t(`home.${s.key}.title`)}</h3>
                <p className="mt-3 text-slate">{t(`home.${s.key}.body`)}</p>
                <ul className="mt-5 space-y-2.5 border-t-2 border-ink pt-5">
                  {t(`home.${s.key}.points`).map((p) => (
                    <li key={p} className="flex items-start gap-3">
                      <Icon icon="ph:check-circle-fill" width="20" className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link to={s.to} className="label mt-6 inline-flex items-center gap-2 !text-[1.02rem] text-navy hover:text-ocean md:mt-auto md:pt-6">
                  {t(`home.${s.key}.cta`)}
                  <Arrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 flex items-start gap-4 rounded-[4px] bg-navy p-5 text-white md:items-center md:p-6">
          <Icon icon="ph:handshake-bold" width="30" className="shrink-0 text-goldlight" aria-hidden="true" />
          <p className="text-[1.05rem]">{t('home.hub')}</p>
        </div>
      </div>
    </section>
  )
}

function Catalogue() {
  const { t } = useI18n()
  const [query, setQuery] = useState('')
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return products.filter((p) => p.name.toLowerCase().includes(q) || (p.species || '').toLowerCase().includes(q))
  }, [query])

  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-[88rem] px-5 py-16 md:px-8 md:py-24">
        <SectionHead kicker={t('home.catalogueKicker')} title={t('home.catalogueTitle', { count: products.length })} lead={t('home.catalogueLead')} />

        <div className="mt-10">
          <label className="relative block">
            <span className="sr-only">{t('home.searchLabel')}</span>
            <Icon icon="ph:magnifying-glass-bold" width="22" className="absolute top-1/2 start-5 -translate-y-1/2 text-slate" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('home.searchPlaceholder')}
              className={inputClass('light', '!h-14 border-ink/30 ps-14 text-[1.1rem] md:!h-16 md:text-[1.25rem]')}
            />
          </label>

          {!query && (
            <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.95rem] text-slate">
              {t('home.try')}
              {t('home.suggestions').map((s) => (
                <button key={s} type="button" dir="ltr" onClick={() => setQuery(s)} className="text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy">
                  {s}
                </button>
              ))}
            </p>
          )}

          {query && (
            <div className="mt-4 rounded-[4px] bg-white shadow-[0_0_0_1px_rgba(3,27,66,0.1)]" aria-live="polite">
              {results.length ? (
                <ul className="divide-y divide-ink/10">
                  {results.slice(0, 6).map((p) => (
                    <li key={p.id} className="flex items-center gap-4 px-4 py-3">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[3px]">
                        <Photo image={p.image} sizes="56px" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link to={`/products/${p.id}`} className="font-bold hover:text-ocean" dir="auto">
                          {p.name}
                        </Link>
                        <p className="label !text-[0.85rem] text-bronze">{t(`categories.${p.slug}.name`)}</p>
                      </div>
                      <AddToQuote id={p.id} name={p.name} compact />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-5 py-5 text-slate">
                  {t('home.noMatch', { query })}{' '}
                  <Link to="/quote" className="text-navy underline underline-offset-4">
                    {t('home.noMatchLink')}
                  </Link>
                </p>
              )}
              {results.length > 0 && (
                <Link
                  to={`/products?q=${encodeURIComponent(query.trim())}`}
                  className="label flex items-center justify-between border-t-2 border-ink/10 px-5 py-3.5 !text-[0.98rem] text-navy hover:bg-mist"
                >
                  {results.length > 6 ? t('home.seeAll', { count: results.length }) : t('home.openCatalogue')}
                  <Arrow />
                </Link>
              )}
            </div>
          )}
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                to={`/products?category=${c.slug}`}
                className="group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[4px] bg-ink text-white sm:aspect-[16/10]"
              >
                <Photo image={c.image} tone="dark" sizes="(min-width: 1024px) 30vw, 50vw" className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent" aria-hidden="true" />
                <span className="relative p-3.5 md:p-5">
                  <span className="wide block text-[1.05rem] leading-tight font-extrabold md:text-[1.35rem]">{t(`categories.${c.slug}.name`)}</span>
                  <span className="label mt-1 block !text-[0.85rem] text-goldlight">{t('home.productsInCategory', { count: c.count })}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button to="/products">
            {t('home.allProducts', { count: products.length })}
            <Arrow />
          </Button>
        </div>
      </div>
    </section>
  )
}

function Trust() {
  const { t } = useI18n()
  const icons = ['ph:seal-check-bold', 'ph:chats-circle-bold', 'ph:file-text-bold']
  return (
    <section>
      <div className="mx-auto max-w-[88rem] px-5 py-16 md:px-8 md:py-24">
        <SectionHead kicker={t('home.trustKicker')} title={t('home.trustTitle')} />
        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {t('home.trust').map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink pt-6">
              <Icon icon={icons[i]} width="32" className="text-ocean" aria-hidden="true" />
              <h3 className="mt-4 text-[1.4rem]">{s.title}</h3>
              <p className="mt-2 max-w-[40ch] text-slate">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <Button to="/how-we-work" variant="outline">
            {t('home.trustCta')}
            <Arrow />
          </Button>
        </div>
      </div>
    </section>
  )
}

function Docket() {
  const { t } = useI18n()
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="label text-goldlight">{t('home.docketKicker')}</p>
          <h2 className="mt-3 text-[clamp(1.85rem,3.4vw,3rem)]">{t('home.docketTitle')}</h2>
          <p className="mt-6 max-w-[46ch] text-white/80">{t('home.docketBody')}</p>
          <Link to="/about" className="label mt-6 inline-flex items-center gap-2 !text-[1rem] hover:text-goldlight">
            {t('home.aboutLink')}
            <Arrow />
          </Link>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="rounded-[4px] bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] md:p-8">
            <div className="border-b-2 border-ink pb-4">
              <p className="label text-slate">{t('home.docketTag')}</p>
              <p className="mt-1 text-[1.1rem] font-extrabold" style={{ fontStretch: '112%' }}>
                {company.fullName}
              </p>
            </div>
            <dl className="text-[0.95rem]">
              {[
                [t('company.legalName'), <span dir="ltr">{company.legalName}</span>],
                [t('company.registration'), <span dir="ltr">{company.registration}</span>],
                [t('company.headOfficeLabel'), t('company.headOfficeValue')],
                [t('home.docketPayment'), t('home.docketPaymentValue')],
                [t('home.docketCompliance'), t('home.docketComplianceValue')],
                [
                  t('company.channels'),
                  <span dir="ltr">
                    {company.email}, WhatsApp {company.whatsappDisplay}
                  </span>,
                ],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-0.5 border-b rule py-3 sm:grid-cols-[10.5rem_1fr] sm:gap-4">
                  <dt className="label text-slate">{k}</dt>
                  <dd className="break-words">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function Cta() {
  const { t } = useI18n()
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-[clamp(2rem,3.8vw,3.3rem)]">{t('home.ctaTitle')}</h2>
          <p className="mt-5 max-w-[48ch] text-[1.1rem] text-white/80">{t('home.ctaBuyerLead')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/quote" variant="gold">
              {t('home.ctaBuyer')}
            </Button>
            <Button href={whatsappLink(t('home.whatsappHello'))} variant="ghost" target="_blank" rel="noreferrer">
              <Icon icon="ph:whatsapp-logo-bold" width="18" aria-hidden="true" />
              WhatsApp
            </Button>
          </div>
        </div>
        <div className="self-end border-t-2 border-gold pt-6 lg:col-span-4 lg:col-start-9">
          <h3 className="text-[1.4rem]">{t('home.ctaSupplierTitle')}</h3>
          <p className="mt-3 text-white/80">{t('home.ctaSupplierLead')}</p>
          <Link to="/suppliers" className="label mt-5 inline-flex items-center gap-2 !text-[1rem] text-goldlight hover:text-white">
            {t('home.ctaSupplier')}
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const { t } = useI18n()
  useEffect(() => {
    document.title = `${company.fullName} | ${t('meta.home')}`
  }, [t])

  return (
    <>
      <Hero />
      <Services />
      <Catalogue />
      <Trust />
      <Docket />
      <Cta />
      <QuoteBar />
    </>
  )
}
