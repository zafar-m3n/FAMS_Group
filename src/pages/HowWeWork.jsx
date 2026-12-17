import { Icon } from '@iconify/react'
import PageHero from '@/components/ui/PageHero'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import { images } from '@/data/images'
import { company, whatsappLink } from '@/data/company'
import { useT } from '@/i18n'

const VERIFY_ICONS = ['ph:buildings-bold', 'ph:shield-check-bold', 'ph:map-pin-line-bold', 'ph:images-bold', 'ph:magnifying-glass-bold', 'ph:arrows-clockwise-bold']
const TX_ICONS = ['ph:file-text-bold', 'ph:bank-bold', 'ph:clipboard-text-bold', 'ph:boat-bold']

function Head({ id, n, title, lead }) {
  return (
    <div className="max-w-[46rem]">
      <p className="label text-bronze">{n} / 3</p>
      <h2 id={id} className="mt-2 text-[clamp(1.8rem,3.2vw,2.7rem)]">
        {title}
      </h2>
      <p className="mt-4 text-[1.08rem] text-slate">{lead}</p>
    </div>
  )
}

// Buyers on one side, suppliers on the other, Lojayn between them.
function Model() {
  const t = useT()
  const side = (title, line, icon) => (
    <div className="rounded-[4px] bg-white/[0.06] p-5 ring-1 ring-white/15">
      <Icon icon={icon} width="28" className="text-goldlight" aria-hidden="true" />
      <p className="wide mt-3 text-[1.3rem] font-extrabold">{title}</p>
      <p className="mt-1 text-white/70">{line}</p>
    </div>
  )
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-[88rem] px-5 py-14 md:px-8 md:py-20">
        <h2 className="max-w-[24ch] text-[clamp(1.8rem,3.2vw,2.7rem)]">{t('how.modelTitle')}</h2>
        <div className="mt-10 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1.2fr_auto_1fr] md:items-center">
          {side(t('how.modelBuyers'), t('how.modelBuyersLine'), 'ph:storefront-bold')}
          <Icon icon="ph:arrows-left-right-bold" width="28" className="mx-auto rotate-90 text-goldlight md:rotate-0" aria-hidden="true" />
          <div className="rounded-[4px] bg-gold p-6 text-ink">
            <Icon icon="ph:handshake-bold" width="32" aria-hidden="true" />
            <p className="wide mt-3 text-[1.6rem] font-extrabold">{t('how.modelHub')}</p>
            <p className="mt-1">{t('how.modelHubLine')}</p>
          </div>
          <Icon icon="ph:arrows-left-right-bold" width="28" className="mx-auto rotate-90 text-goldlight md:rotate-0" aria-hidden="true" />
          {side(t('how.modelSuppliers'), t('how.modelSuppliersLine'), 'ph:factory-bold')}
        </div>
        <p className="mt-8 max-w-[70ch] text-[1.05rem] text-white/80">{t('how.modelNote')}</p>
      </div>
    </section>
  )
}

export default function HowWeWork() {
  const t = useT()
  return (
    <>
      <PageHero title={t('how.title')} kicker={t('how.kicker')}>
        <p>{t('how.lead')}</p>
      </PageHero>

      <Model />

      <section aria-labelledby="verify">
        <div className="mx-auto max-w-[88rem] px-5 py-14 md:px-8 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Head id="verify" n="1" title={t('how.verifyTitle')} lead={t('how.verifyLead')} />
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-[4px] lg:col-span-5">
              <Photo image={images.inspection} sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
          <ul className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {t('how.verify').map((v, i) => (
              <li key={v.title} className="border-t-2 border-ink pt-5">
                <Icon icon={VERIFY_ICONS[i]} width="28" className="text-ocean" aria-hidden="true" />
                <h3 className="mt-3 text-[1.25rem]">{v.title}</h3>
                <p className="mt-2 text-slate">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="enquiries" className="bg-mist">
        <div className="mx-auto max-w-[88rem] px-5 py-14 md:px-8 md:py-20">
          <Head id="enquiries" n="2" title={t('how.enquiryTitle')} lead={t('how.enquiryLead')} />
          <ol className="relative mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden="true" className="absolute top-[1.1rem] inset-x-0 hidden h-[2px] bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_10px,transparent_10px_18px)] opacity-25 lg:block" />
            {t('how.enquiry').map((s, i) => (
              <li key={s.title} className="relative">
                <span className="narrow relative grid h-9 w-9 place-items-center rounded-full bg-navy text-[1.1rem] font-extrabold text-white ring-8 ring-mist">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-[1.3rem]">{s.title}</h3>
                <p className="mt-2 max-w-[38ch] text-slate">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="transactions">
        <div className="mx-auto max-w-[88rem] px-5 py-14 md:px-8 md:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Head id="transactions" n="3" title={t('how.txTitle')} lead={t('how.txLead')} />
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-[4px] lg:col-span-5">
              <Photo image={images.ship} sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {t('how.tx').map((x, i) => (
              <li key={x.title} className="flex gap-4 rounded-[4px] bg-white p-5 shadow-[0_0_0_1px_rgba(3,27,66,0.08)] md:p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mist text-navy">
                  <Icon icon={TX_ICONS[i]} width="24" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[1.2rem]">{x.title}</h3>
                  <p className="mt-1.5 text-slate">{x.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex gap-4 rounded-[4px] border-s-4 border-gold bg-white p-5 shadow-[0_0_0_1px_rgba(3,27,66,0.08)] md:p-6">
            <Icon icon="ph:warning-circle-bold" width="28" className="shrink-0 text-bronze" aria-hidden="true" />
            <div>
              <h3 className="text-[1.2rem]">{t('how.safetyTitle')}</h3>
              <p className="mt-1.5 max-w-[70ch] text-slate">
                {t('how.safety')} <span dir="ltr" className="font-semibold text-ink">{company.whatsappDisplay}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between md:px-8 md:py-16">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.6rem)]">{t('how.ctaTitle')}</h2>
          <div className="flex flex-wrap gap-3">
            <Button to="/quote" variant="gold">
              {t('home.ctaBuyer')}
            </Button>
            <Button to="/suppliers" variant="ghost">
              {t('home.ctaSupplier')}
            </Button>
            <Button href={whatsappLink()} variant="ghost" target="_blank" rel="noreferrer">
              <Icon icon="ph:whatsapp-logo-bold" width="18" aria-hidden="true" />
              WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
