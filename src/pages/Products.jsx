import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Icon } from '@iconify/react'
import PageHero from '@/components/ui/PageHero'
import Photo from '@/components/ui/Photo'
import ProductCard from '@/components/ui/ProductCard'
import QuoteBar from '@/components/ui/QuoteBar'
import { Dropdown, inputClass } from '@/components/ui/Form'
import { products, categories, categoryBySlug, FORMS } from '@/data/catalogue'
import { useI18n } from '@/i18n'

const PAGE = 24

export default function Products() {
  const { t } = useI18n()
  const [params, setParams] = useSearchParams()
  const category = categoryBySlug[params.get('category')] ? params.get('category') : ''
  const form = FORMS.includes(params.get('form')) ? params.get('form') : ''
  const [query, setQuery] = useState(() => params.get('q') || '')
  const [limit, setLimit] = useState(PAGE)

  useEffect(() => setLimit(PAGE), [category, form, query])

  const setParam = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (!category || p.slug === category) &&
        (!form || p.forms.includes(form)) &&
        (!q || p.name.toLowerCase().includes(q) || (p.species || '').toLowerCase().includes(q) || (p.detail || '').toLowerCase().includes(q)),
    )
  }, [category, form, query])

  const browsing = !category && !form && !query.trim()
  const current = categoryBySlug[category]

  const formOptions = [{ value: '', label: t('catalogue.anyForm') }, ...FORMS.map((f) => ({ value: f, label: t(`forms.${f}`) }))]

  return (
    <>
      <PageHero
        title={current ? t(`categories.${category}.name`) : t('catalogue.title')}
        docTitle={current ? t(`categories.${category}.name`) : t('catalogue.title')}
        kicker={t('catalogue.kicker', { count: products.length })}
      >
        <p>{current ? t(`categories.${category}.line`) : t('catalogue.lead')}</p>
      </PageHero>

      {browsing && (
        <section aria-labelledby="cats" className="mx-auto max-w-[88rem] px-5 pt-12 md:px-8 md:pt-16">
          <h2 id="cats" className="text-[clamp(1.5rem,2.4vw,2rem)]">
            {t('catalogue.categoriesTitle')}
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-5">
            {categories.map((c) => (
              <li key={c.slug}>
                <button
                  type="button"
                  onClick={() => setParam('category', c.slug)}
                  className="group flex w-full flex-col overflow-hidden rounded-[4px] bg-white text-start shadow-[0_0_0_1px_rgba(3,27,66,0.08)] transition-shadow hover:shadow-[0_0_0_1px_rgba(3,27,66,0.18),0_14px_30px_-18px_rgba(3,27,66,0.45)]"
                >
                  <span className="block aspect-[4/3] w-full overflow-hidden">
                    <Photo image={c.image} sizes="(min-width: 1280px) 18vw, (min-width: 768px) 30vw, 50vw" className="transition-transform duration-500 group-hover:scale-[1.04]" />
                  </span>
                  <span className="flex items-baseline justify-between gap-2 p-3 md:p-4">
                    <span className="text-[1rem] leading-tight font-bold md:text-[1.08rem]" style={{ fontStretch: '108%' }}>
                      {t(`categories.${c.slug}.name`)}
                    </span>
                    <span className="label muted shrink-0 tabular-nums">{c.count}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="catalogue" className="scroll-mt-[4.5rem] pt-10 pb-28">
        <div className="sticky top-[4.5rem] z-30 border-y rule bg-harbour/95 backdrop-blur">
          <div className="mx-auto max-w-[88rem] px-5 py-3 md:px-8">
            <div className="flex gap-3">
              <label className="relative block flex-1">
                <span className="sr-only">{t('catalogue.searchLabel')}</span>
                <Icon icon="ph:magnifying-glass-bold" width="20" className="absolute top-1/2 start-4 -translate-y-1/2 text-slate" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('catalogue.searchPlaceholder')}
                  className={inputClass('light', 'ps-12 text-[1rem]')}
                />
              </label>
              <Dropdown
                className="w-36 shrink-0 sm:w-48"
                aria-label={t('catalogue.filterForm')}
                options={formOptions}
                value={form}
                onChange={(v) => setParam('form', v)}
                searchable={false}
              />
            </div>
            <div className="scrollbar-none -mx-5 mt-3 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label={t('catalogue.filterCategory')}>
              <div className="flex gap-2 whitespace-nowrap">
                {[{ slug: '', label: t('catalogue.all') }, ...categories.map((c) => ({ slug: c.slug, label: t(`categories.${c.slug}.name`) }))].map((c) => (
                  <button
                    key={c.slug || 'all'}
                    type="button"
                    onClick={() => setParam('category', c.slug)}
                    aria-pressed={category === c.slug}
                    className={`label rounded-full border-[1.5px] px-3.5 py-1.5 !text-[0.92rem] transition-colors ${
                      category === c.slug ? 'border-navy bg-navy text-white' : 'border-ink/20 bg-white text-ink hover:border-ink/50'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[88rem] px-5 md:px-8">
          {current && (
            <div className="mt-8 grid overflow-hidden rounded-[4px] bg-white shadow-[0_0_0_1px_rgba(3,27,66,0.08)] md:grid-cols-[minmax(0,2fr)_3fr]">
              <div className="aspect-[16/9] md:aspect-auto">
                <Photo image={current.image} sizes="(min-width: 768px) 40vw, 100vw" />
              </div>
              <dl className="grid content-center gap-4 p-5 text-[0.98rem] md:p-8">
                <div>
                  <dt className="label text-slate">{t('product.forms')}</dt>
                  <dd className="mt-1">{current.forms.map((f) => t(`forms.${f}`)).join(', ')}</dd>
                </div>
                <div>
                  <dt className="label text-slate">{t('product.packing')}</dt>
                  <dd className="mt-1">{t(`categories.${category}.packing`)}</dd>
                </div>
                <div>
                  <dt className="label text-slate">{t('product.origin')}</dt>
                  <dd className="mt-1">{t('product.originAny')}</dd>
                </div>
              </dl>
            </div>
          )}

          <div className="mt-8 mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="label muted" aria-live="polite">
              {browsing
                ? t('catalogue.showing', { shown: Math.min(limit, results.length), count: results.length })
                : results.length === 1
                  ? t('catalogue.foundOne')
                  : t('catalogue.found', { count: results.length })}
            </p>
            {!browsing && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setParams({}, { replace: true })
                }}
                className="label inline-flex items-center gap-1.5 !text-[0.95rem] text-navy hover:text-ocean"
              >
                <Icon icon="ph:x-bold" width="14" aria-hidden="true" />
                {t('catalogue.clear')}
              </button>
            )}
          </div>

          {results.length ? (
            <ul className="grid gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
              {results.slice(0, limit).map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </ul>
          ) : (
            <div className="mt-6 max-w-[52ch] border-t-2 border-ink pt-8">
              <h3 className="text-[1.8rem]">{t('catalogue.notFoundTitle')}</h3>
              <p className="mt-4 text-slate">{t('catalogue.notFound')}</p>
              <Link to="/quote" className="label mt-5 inline-flex items-center gap-2 !text-[1rem] text-navy">
                {t('catalogue.custom')}
                <Icon icon="ph:arrow-right-bold" width="16" className="flip" aria-hidden="true" />
              </Link>
            </div>
          )}

          {limit < results.length && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setLimit((l) => l + PAGE * 2)}
                className="label rounded-[3px] border-2 border-ink px-6 py-3 !text-[1rem] hover:bg-ink hover:text-white"
              >
                {t('catalogue.more')} ({results.length - limit})
              </button>
            </div>
          )}

          <p className="mt-12 max-w-[75ch] text-[0.9rem] text-slate">{t('catalogue.note')}</p>
        </div>
      </section>

      <QuoteBar />
    </>
  )
}
