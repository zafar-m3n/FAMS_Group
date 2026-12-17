import { Link } from 'react-router-dom'
import { company, footerNav, mailto, whatsappLink } from '@/data/company'
import { useT } from '@/i18n'
import { LogoFull } from '@/components/ui/Logo'

export default function Footer() {
  const t = useT()
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 pt-16 pb-12 md:px-8 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <LogoFull tone="dark" className="w-56" />
          <p className="wide mt-8 max-w-[24ch] text-[1.45rem] leading-tight font-extrabold">{t('footer.line')}</p>
          <div className="mt-6 space-y-2">
            <a className="block w-fit border-b border-white/30 hover:border-white" href={mailto(`Enquiry for ${company.fullName}`)}>
              {company.email}
            </a>
            <a className="block w-fit border-b border-white/30 hover:border-white" href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp <span dir="ltr">{company.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        <nav aria-label={t('nav.footer')} className="lg:col-span-3 lg:col-start-7">
          <p className="label text-white/60">{t('footer.pages')}</p>
          <ul className="mt-4 space-y-2">
            {footerNav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-goldlight">
                  {t(`nav.${n.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="label text-white/60">{t('footer.office')}</p>
          <address className="mt-4 space-y-1 not-italic">
            <span className="block" dir="ltr">{company.legalName}</span>
            <span className="block">{t('company.headOffice')}</span>
            <span className="block">
              {t('company.registration')} <span dir="ltr">{company.registration}</span>
            </span>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[88rem] flex-wrap justify-between gap-3 px-5 py-6 text-[0.85rem] text-white/60 md:px-8">
          <p>
            © {new Date().getFullYear()} {company.fullName}
          </p>
          <p>{t('footer.note')}</p>
        </div>
      </div>
    </footer>
  )
}
