import PageHero from '@/components/ui/PageHero'
import { company } from '@/data/company'
import { useT } from '@/i18n'

const SECTIONS = ['trading', 'payment', 'enquiries', 'suppliers', 'marine']
const link = 'text-navy underline underline-offset-4 hover:text-ocean'

function Block({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 border-t-2 border-ink pt-8 pb-12">
      <h2 className="text-[clamp(1.5rem,2.6vw,2.1rem)]">{title}</h2>
      <div className="mt-6 max-w-[68ch] space-y-4 text-[#2c3d55]">{children}</div>
    </section>
  )
}

const Numbered = ({ items }) => (
  <ol className="space-y-4">
    {items.map((p, i) => (
      <li key={p} className="grid grid-cols-[2.25rem_1fr]">
        <span className="narrow text-[1.2rem] font-extrabold text-bronze tabular-nums">{i + 1}</span>
        <span>{p}</span>
      </li>
    ))}
  </ol>
)

export default function Terms() {
  const t = useT()
  const [enq1, enq2] = t('terms.enquiries')
  const [m1, m2, m3] = t('terms.marine')

  return (
    <>
      <PageHero title={t('terms.title')} kicker={t('terms.kicker')}>
        <p>{t('terms.lead')}</p>
      </PageHero>

      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12">
        <nav aria-label={t('terms.onPage')} className="hidden lg:col-span-3 lg:block">
          <ul className="sticky top-28 space-y-1 border-s-2 border-ink/15">
            {SECTIONS.map((s) => (
              <li key={s}>
                <a href={`#${s}`} className="label -ms-[2px] block border-s-2 border-transparent py-1.5 ps-4 text-slate hover:border-gold hover:text-ink">
                  {t(`terms.sections.${s}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-8 lg:col-start-5">
          <Block id="trading" title={t('terms.sections.trading')}>
            <Numbered items={t('terms.policy')} />
          </Block>

          <Block id="payment" title={t('terms.sections.payment')}>
            <dl className="border-t rule">
              {t('terms.payment').map((x) => (
                <div key={x.title} className="grid gap-1 border-b rule py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="label text-ink">{x.title}</dt>
                  <dd>{x.body}</dd>
                </div>
              ))}
            </dl>
            <p>{t('terms.paymentNote')}</p>
          </Block>

          <Block id="enquiries" title={t('terms.sections.enquiries')}>
            <p>{enq1}</p>
            <p>
              {enq2}{' '}
              <a className={link} href={`mailto:${company.email}`} dir="ltr">
                {company.email}
              </a>
              .
            </p>
          </Block>

          <Block id="suppliers" title={t('terms.sections.suppliers')}>
            <Numbered items={t('terms.suppliers')} />
          </Block>

          <Block id="marine" title={t('terms.sections.marine')}>
            <p>{m1}</p>
            <p>
              {m2}{' '}
              <a className={link} href="https://www.fisheries.noaa.gov/national/permits/protected-species-parts" target="_blank" rel="noreferrer">
                {t('terms.noaa')}
              </a>{' '}
              {t('terms.and')}{' '}
              <a className={link} href="https://www.dcceew.gov.au/environment/marine/marine-species/cetaceans/ambergris" target="_blank" rel="noreferrer">
                {t('terms.aus')}
              </a>
              .
            </p>
            <p>{m3}</p>
          </Block>

          <p className="text-[0.9rem] text-slate">
            <span dir="ltr">{company.legalName}</span>. {t('company.headOffice')}. {t('company.registration')}{' '}
            <span dir="ltr">{company.registration}</span>.
          </p>
        </div>
      </div>
    </>
  )
}
