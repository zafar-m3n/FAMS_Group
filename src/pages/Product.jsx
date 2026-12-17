import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Icon } from '@iconify/react'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import AddToQuote from '@/components/ui/AddToQuote'
import ProductCard, { FormTags } from '@/components/ui/ProductCard'
import QuoteBar from '@/components/ui/QuoteBar'
import { productById, products, categoryBySlug, countryName } from '@/data/catalogue'
import { company } from '@/data/company'
import { useQuote } from '@/context/QuoteContext'
import { useI18n } from '@/i18n'

export default function Product() {
  const { id } = useParams()
  const { t, country } = useI18n()
  const navigate = useNavigate()
  const { add } = useQuote()
  const p = productById[id]

  useEffect(() => {
    document.title = `${p ? p.name : t('product.notFound')} | ${company.fullName}`
  }, [p, t])

  if (!p) {
    return (
      <section className="mx-auto max-w-[88rem] px-5 py-24 md:px-8">
        <p className="text-[1.2rem]">{t('product.notFound')}</p>
        <Button to="/products" className="mt-6">
          {t('product.back')}
        </Button>
      </section>
    )
  }

  const cat = categoryBySlug[p.slug]
  const related = products.filter((x) => x.slug === p.slug && x.id !== p.id).slice(0, 4)

  const specs = [
    [t('product.category'), t(`categories.${p.slug}.name`)],
    p.species && [t('product.species'), <i dir="ltr">{p.species}</i>],
    p.cucumber && [t('product.tradeName'), <span dir="ltr">{p.cucumber.trade}</span>],
    p.cucumber && [t('product.chineseName'), <span lang="zh-Hans">{p.cucumber.chinese}</span>],
    p.cucumber && [t('product.size'), p.cucumber.size ? t(`product.sizes.${p.cucumber.size}`) : t('product.sizeOpen')],
    [t('product.forms'), p.forms.map((f) => t(`forms.${f}`)).join(', ')],
    [t('product.origin'), p.origin ? country(p.origin, countryName(p.origin)) : t('product.originAny')],
    p.detail && [t('product.detail'), <span dir="ltr">{p.detail}</span>],
    [t('product.grade'), t('product.gradeValue')],
    [t('product.packing'), t(`categories.${p.slug}.packing`)],
    [t('product.moq'), t('product.moqValue')],
    [t('product.price'), t('product.priceValue')],
    [t('product.documents'), t('product.documentsValue')],
  ].filter(Boolean)

  return (
    <>
      <div className="border-b rule bg-white">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-[88rem] items-center gap-2 px-5 py-3 text-[0.92rem] md:px-8">
          <Link to="/products" className="text-navy hover:text-ocean">
            {t('nav.products')}
          </Link>
          <Icon icon="ph:caret-right-bold" width="12" className="flip text-slate" aria-hidden="true" />
          <Link to={`/products?category=${p.slug}`} className="text-navy hover:text-ocean">
            {t(`categories.${p.slug}.name`)}
          </Link>
          <Icon icon="ph:caret-right-bold" width="12" className="flip hidden text-slate sm:block" aria-hidden="true" />
          <span className="hidden truncate text-slate sm:block" dir="auto">
            {p.name}
          </span>
        </nav>
      </div>

      <section className="mx-auto grid max-w-[88rem] gap-8 px-5 pt-8 pb-16 md:px-8 md:pt-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden rounded-[4px] lg:sticky lg:top-28">
            <Photo image={p.image} eager sizes="(min-width: 1024px) 48vw, 100vw" />
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="label text-bronze">{t(`categories.${p.slug}.name`)}</p>
          <h1 className="mt-2 text-[clamp(2rem,3.6vw,3rem)]" dir="auto">
            {p.name}
          </h1>
          {p.species && (
            <p className="mt-2 text-[1.1rem] text-slate italic" dir="ltr">
              {p.species}
            </p>
          )}
          <FormTags forms={p.forms} max={8} className="mt-4" />

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="gold"
              onClick={() => {
                add(p.id)
                navigate('/quote')
              }}
            >
              {t('product.request')}
              <Icon icon="ph:arrow-right-bold" width="16" className="flip" aria-hidden="true" />
            </Button>
            <AddToQuote id={p.id} name={p.name} className="!px-5 !py-3 !text-[1rem]" />
          </div>
          <p className="mt-3 text-[0.92rem] text-slate">{t('product.requestLead')}</p>

          <h2 className="mt-10 text-[1.45rem]">{t('product.specs')}</h2>
          <dl className="mt-4 border-t-2 border-ink text-[0.98rem]">
            {specs.map(([k, v]) => (
              <div key={k} className="grid gap-1 border-b rule py-3 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="label text-slate">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[0.88rem] text-slate">{t('product.note')}</p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-mist">
          <div className="mx-auto max-w-[88rem] px-5 py-14 md:px-8 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[clamp(1.5rem,2.4vw,2rem)]">{t('product.related', { category: t(`categories.${cat.slug}.name`) })}</h2>
              <Link to={`/products?category=${cat.slug}`} className="label inline-flex items-center gap-2 !text-[1rem] text-navy hover:text-ocean">
                {t('home.productsInCategory', { count: cat.count })}
                <Icon icon="ph:arrow-right-bold" width="16" className="flip" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-3 md:grid-cols-2 md:gap-5 xl:grid-cols-4">
              {related.map((r) => (
                <ProductCard key={r.id} p={r} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <QuoteBar />
    </>
  )
}
