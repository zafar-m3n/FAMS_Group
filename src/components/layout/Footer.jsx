import { Link } from 'react-router-dom'
import { company, mailto, nav, whatsappLink } from '@/data/company'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-pearl/10 bg-abyss">
      <div className="mx-auto grid max-w-[90rem] gap-14 px-5 pt-24 pb-12 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <p className="max-w-[26ch] font-display text-3xl leading-tight md:text-4xl">
            Seafood from any shore, delivered to any port.
          </p>
          <div className="mt-8 space-y-1.5 text-pearl/80">
            <a className="block w-fit transition-colors hover:text-lagoon" href={mailto()}>
              {company.email}
            </a>
            <a className="block w-fit transition-colors hover:text-lagoon" href={whatsappLink()} target="_blank" rel="noreferrer">
              WhatsApp {company.whatsappDisplay}
            </a>
          </div>
        </div>
        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="caption mb-4">Explore</p>
          <ul className="space-y-2">
            {[{ to: '/', label: 'Home' }, ...nav, { to: '/quote', label: 'Request a quote' }].map((n) => (
              <li key={n.to}>
                <Link className="text-pearl/80 transition-colors hover:text-pearl" to={n.to}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="caption mb-4">Registered office</p>
          <address className="space-y-1 text-pearl/80 not-italic">
            <span className="block">{company.legalName}</span>
            <span className="block">{company.headOffice}</span>
            <span className="block">Registration {company.registration}</span>
            <span className="block">Established {company.established}</span>
          </address>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none">
        <p className="-mb-[0.22em] text-center font-display text-[16.5vw] whitespace-nowrap leading-[0.85] tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(234,242,242,0.12)]">
          FAMS Group
        </p>
      </div>

      <div className="relative mx-auto flex max-w-[90rem] flex-wrap justify-between gap-3 border-t border-pearl/10 px-5 py-6 md:px-10">
        <p className="caption">
          © {new Date().getFullYear()} {company.legalName}
        </p>
        <p className="caption">Listings are sourcing enquiries, not confirmed stock.</p>
      </div>
    </footer>
  )
}
