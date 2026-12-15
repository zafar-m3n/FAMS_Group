export const company = {
  name: 'FAMS GROUP',
  legalName: 'FAMS GROUP OF INDUSTRIES PVT LTD',
  registration: 'C-0639/2016',
  established: '26 June 2016',
  headOffice: 'Malé, Republic of Maldives',
  managingDirector: 'Malik Adam',
  email: 'famsgroupofindustries@gmail.com',
  whatsapp: '9607776907',
  whatsappDisplay: '+960 777 6907',
}

export const mailto = (subject = '', body = '') =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

export const whatsappLink = (text = '') =>
  `https://wa.me/${company.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const nav = [
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/partners', label: 'Supply partners' },
  { to: '/terms', label: 'Terms' },
]

// Example routes customers may ask for. Illustrative only, not completed shipments.
export const routes = [
  ['Maldives', 'Japan'],
  ['Sri Lanka', 'China'],
  ['Malaysia', 'China'],
  ['Norway', 'United Arab Emirates'],
  ['Vietnam', 'United States'],
  ['Australia', 'Hong Kong'],
  ['India', 'Singapore'],
  ['Sri Lanka', 'Maldives'],
]

export const steps = [
  {
    title: 'Tell us the product',
    body: 'Species, grade, size, packaging and condition: live, fresh, chilled, frozen, dried or processed.',
  },
  {
    title: 'Name the route',
    body: 'Pick an origin and a destination anywhere in the world, or let FAMS find a suitable source. Add the quantity you need.',
  },
  {
    title: 'We check and quote',
    body: 'FAMS reviews availability at origin, trade legality, permits and logistics before discussing price.',
  },
  {
    title: 'Agree and ship',
    body: 'Price, payment, specifications and delivery are negotiated directly with FAMS. Business goes ahead only once both sides agree and every legal requirement is met.',
  },
]
