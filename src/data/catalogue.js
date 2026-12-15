import products from '@/data/products.json'
import countries from '@/data/countries.json'

export { products, countries }

export const countryName = (code) => countries.find((c) => c.code === code)?.name || code

// Product families in the order buyers browse them, with a line and photo each.
export const families = [
  { name: 'Fish', line: 'Tuna, grouper, salmon, cod, snapper and more than a hundred other species.' },
  { name: 'Crustaceans', line: 'Shrimp and prawns, lobster, crab and crab meat.' },
  { name: 'Cephalopods', line: 'Squid, cuttlefish and octopus, whole or processed.' },
  { name: 'Shellfish', line: 'Oysters, clams, mussels, scallops and abalone.' },
  { name: 'Processed', line: 'Canned, dried, salted, smoked and ready-to-cook seafood.' },
  { name: 'Other seafood', line: 'Roe, caviar, sea urchin, fish maw and specialty products.' },
  { name: 'Marine products', line: 'Edible seaweed, fish oil, marine collagen and gelatin.' },
].map((f) => ({ ...f, count: products.filter((p) => p.category === f.name).length }))

export const collections = {
  grouper: products.filter((p) => p.category === 'Maldivian grouper'),
  seaCucumber: products.filter((p) => p.category === 'Dried sea cucumber'),
}
