import { Icon } from '@iconify/react'
import PageHero from '@/components/ui/PageHero'
import Photo from '@/components/ui/Photo'
import Button from '@/components/ui/Button'
import { images } from '@/data/images'
import { company, mailto, whatsappLink } from '@/data/company'
import { useT } from '@/i18n'

export default function About() {
  const t = useT()
  const facts = [
    [t('company.legalName'), <span dir="ltr">{company.legalName}</span>],
    [t('company.registration'), <span dir="ltr">{company.registration}</span>],
    [t('company.established'), <span dir="ltr">{company.established}</span>],
    [t('company.headOfficeLabel'), t('company.headOfficeValue')],
    [t('company.director'), <span dir="ltr">{company.managingDirector}</span>],
    [t('about.business'), t('about.businessValue')],
  ]

  return (
    <>
      <PageHero title={t('about.title')} kicker={t('about.kicker')}>
        <p>{t('about.lead')}</p>
      </PageHero>

      <section>
        <div className="mx-auto grid max-w-[88rem] gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12 lg:items-center">
          <div className="aspect-[16/11] overflow-hidden rounded-[4px] lg:col-span-7">
            <Photo image={images.port} sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
          <div className="space-y-5 text-[1.1rem] lg:col-span-4 lg:col-start-9">
            <p>{t('about.p1')}</p>
            <p className="text-slate">{t('about.p2')}</p>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-[88rem] px-5 py-14 md:px-8 md:py-20">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.7rem)]">{t('about.servicesTitle')}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {t('about.services').map((s, i) => (
              <article key={s.title} className="rounded-[4px] bg-white p-6 shadow-[0_0_0_1px_rgba(3,27,66,0.08)] md:p-8">
                <span className="narrow text-[2.4rem] leading-none font-extrabold text-gold">0{i + 1}</span>
                <h3 className="mt-3 text-[1.5rem]">{s.title}</h3>
                <p className="mt-2 text-slate">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-2">
          <div className="border-t-2 border-gold pt-6">
            <p className="label text-goldlight">{t('about.visionLabel')}</p>
            <p className="wide mt-4 text-[clamp(1.3rem,2.2vw,1.8rem)] leading-snug font-bold">{t('about.vision')}</p>
          </div>
          <div className="border-t-2 border-white pt-6">
            <p className="label text-white/70">{t('about.missionLabel')}</p>
            <p className="wide mt-4 text-[clamp(1.3rem,2.2vw,1.8rem)] leading-snug font-bold">{t('about.mission')}</p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[88rem] px-5 py-14 md:px-8 md:py-20">
          <h2 className="text-[clamp(1.8rem,3.2vw,2.7rem)]">{t('about.valuesTitle')}</h2>
          <dl className="mt-10 border-t-2 border-ink">
            {t('about.values').map((v) => (
              <div key={v.title} className="grid gap-2 border-b rule py-6 md:grid-cols-12 md:items-baseline md:gap-8">
                <dt className="wide text-[clamp(1.25rem,2vw,1.6rem)] font-extrabold md:col-span-5">{v.title}</dt>
                <dd className="max-w-[56ch] text-slate md:col-span-6 md:col-start-7">{v.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-[88rem] gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-[clamp(1.7rem,3vw,2.5rem)]">{t('about.detailsTitle')}</h2>
            <dl className="mt-8 border-t-2 border-ink">
              {facts.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b rule py-3.5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <dt className="label text-slate">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-[clamp(1.7rem,3vw,2.5rem)]">{t('about.talkTitle')}</h2>
            <p className="mt-5 max-w-[44ch] text-slate">{t('about.talkLead')}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={mailto(`Enquiry for ${company.fullName}`)}>
                <Icon icon="ph:envelope-simple-bold" width="18" aria-hidden="true" />
                {t('about.emailUs')}
              </Button>
              <Button href={whatsappLink()} variant="outline" target="_blank" rel="noreferrer">
                <Icon icon="ph:whatsapp-logo-bold" width="18" aria-hidden="true" />
                <span dir="ltr">{company.whatsappDisplay}</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
