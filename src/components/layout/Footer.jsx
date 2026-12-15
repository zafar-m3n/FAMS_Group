import { Link } from 'react-router-dom'
import { company, mailto, nav, whatsappLink } from '@/data/company'
import { FlagRow } from '@/components/ui/SignalFlag'

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-5 pt-20 pb-14 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <FlagRow flagClass="h-9 w-auto" />
          <p className="wide mt-8 max-w-[22ch] text-[1.6rem] leading-tight font-extrabold">
            Seafood from any shore, delivered to any port.
          </p>
          <div className="mt-8 space-y-2">
            <a className="block w-fit border-b border-white/30 hover:border-white" href={mailto('Enquiry for FAMS GROUP')}>
              {company.email}
            </a>
            <a
              className="block w-fit border-b border-white/30 hover:border-white"
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp {company.whatsappDisplay}
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-7">
          <p className="label text-white/60">Pages</p>
          <ul className="mt-4 space-y-2">
            {[{ to: '/', label: 'Home' }, ...nav, { to: '/quote', label: 'Request a quote' }].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-flag">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="label text-white/60">Registered office</p>
          <address className="mt-4 space-y-1 not-italic">
            <span className="block">{company.legalName}</span>
            <span className="block">{company.headOffice}</span>
            <span className="block">Registration {company.registration}</span>
            <span className="block">Established {company.established}</span>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[88rem] flex-wrap justify-between gap-3 px-5 py-6 text-[0.85rem] text-white/60 md:px-8">
          <p>
            © {new Date().getFullYear()} {company.legalName}
          </p>
          <p>Listings are sourcing enquiries, not confirmed stock.</p>
        </div>
      </div>
    </footer>
  )
}
