// Licensed stock photography, stored in src/assets/images at two widths so
// the browser picks the smaller file on phones and the sharper one on
// high-density screens. Product photos stand in for each category until
// suppliers' own photos are available.
const files = import.meta.glob('@/assets/images/*.webp', { eager: true, import: 'default' })
const file = (name, w) => files[`/src/assets/images/${name}-${w}.webp`]

const photo = (name, alt, position = 'center') => ({
  src: file(name, 800),
  srcSet: `${file(name, 800)} 800w, ${file(name, 1600)} 1600w`,
  alt,
  position,
})

export const images = {
  fish: photo('fish', 'Whole sea bream and sea bass on crushed ice'),
  tuna: photo('tuna', 'Whole fresh tuna laid out on a fish counter', '50% 40%'),
  salmon: photo('salmon', 'Salmon steaks and whole salmon on ice'),
  reefGrouper: photo('reef-grouper', 'Spotted red grouper over a coral reef', '42% 55%'),
  shrimp: photo('shrimp', 'Fresh prawns on a market counter'),
  crab: photo('crab', 'King crab legs on a fishing net', '70% 50%'),
  squid: photo('squid', 'Whole squid laid out in rows'),
  octopus: photo('octopus', 'Raw octopus, close up'),
  oysters: photo('oysters', 'Fresh oysters on crushed ice'),
  mussels: photo('mussels', 'Bowls of mussels and clams'),
  seaCucumber: photo('sea-cucumber', 'Two dried sea cucumbers'),
  smoked: photo('smoked', 'Golden smoked fish'),
  dried: photo('dried', 'Squid drying in the sun by the sea'),
  roe: photo('roe', 'A jar of red salmon roe with a wooden spoon'),
  seaweed: photo('seaweed', 'Sheets of dried seaweed'),
  catch: photo('catch', 'Fresh tuna for sale at a fish market', '30% center'),
  port: photo('port', 'Aerial view of a container ship at a port terminal'),
  ship: photo('ship', 'Container ship at sea, from above'),
  inspection: photo('inspection', 'Two inspectors checking products and records in a factory'),
  boat: photo('boat', 'Fishing boat in port with its catch on deck'),
}
