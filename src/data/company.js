// Company details in one place. The registration details below were carried
// over from the previous site; replace them here when Lojayn's own details
// are confirmed and every page picks them up.
export const company = {
  name: 'Lojayn',
  fullName: 'Lojayn Global Seafood Trading',
  legalName: 'FAMS GROUP OF INDUSTRIES PVT LTD',
  registration: 'C-0639/2016',
  established: '26 June 2016',
  headOffice: 'Malé, Republic of Maldives',
  managingDirector: 'Malik Adam',
  email: 'info@lojaynglobal.com',
  whatsapp: '9607776907',
  whatsappDisplay: '+960 777 6907',
}

export const mailto = (subject = '', body = '') =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

export const whatsappLink = (text = '') =>
  `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

// Main navigation; labels come from the language files under nav.*
export const nav = [
  { to: '/products', key: 'products' },
  { to: '/suppliers', key: 'suppliers' },
  { to: '/how-we-work', key: 'how' },
  { to: '/about', key: 'about' },
]

export const footerNav = [
  { to: '/', key: 'home' },
  ...nav,
  { to: '/quote', key: 'quote' },
  { to: '/terms', key: 'terms' },
]

// Example trade lanes drawn on the world map: origins and destinations on
// every continent. Illustrative only, not scheduled or completed shipments.
export const lanes = [
  ['NO', 'JP'],
  ['NO', 'CN'],
  ['CL', 'US'],
  ['CL', 'CN'],
  ['EC', 'ES'],
  ['VN', 'US'],
  ['IN', 'AE'],
  ['ID', 'SA'],
  ['MA', 'FR'],
  ['MR', 'ES'],
  ['ZA', 'HK'],
  ['AU', 'HK'],
  ['NZ', 'KR'],
  ['AR', 'IT'],
  ['CA', 'GB'],
  ['MV', 'JP'],
  ['LK', 'SG'],
  ['PE', 'NL'],
  ['IS', 'NG'],
  ['TH', 'AE'],
  ['RU', 'KR'],
  ['MX', 'US'],
  ['OM', 'EG'],
]
