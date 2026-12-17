import rawProducts from '@/data/products.json'
import countries from '@/data/countries.json'
import { images } from '@/data/images'

export { countries }

export const countryName = (code) => countries.find((c) => c.code === code)?.name || code

// Browsing categories, in the order buyers look for them. `source` is the
// category name used in products.json. Names, lines and packing notes are
// translated under categories.<slug> in the language files.
export const categories = [
  { slug: 'fish', source: 'Fish', image: images.fish, forms: ['fresh', 'chilled', 'frozen'] },
  { slug: 'crustaceans', source: 'Crustaceans', image: images.shrimp, forms: ['live', 'chilled', 'frozen'] },
  { slug: 'cephalopods', source: 'Cephalopods', image: images.squid, forms: ['chilled', 'frozen'] },
  { slug: 'shellfish', source: 'Shellfish', image: images.oysters, forms: ['live', 'chilled', 'frozen'] },
  { slug: 'reef-grouper', source: 'Maldivian grouper', image: images.reefGrouper, forms: ['live', 'chilled'] },
  { slug: 'sea-cucumber', source: 'Dried sea cucumber', image: images.seaCucumber, forms: ['dried'] },
  { slug: 'processed', source: 'Processed', image: images.smoked, forms: ['frozen', 'canned', 'dried', 'smoked'] },
  { slug: 'roe-specialty', source: 'Other seafood', image: images.roe, forms: ['frozen', 'dried', 'processed'] },
  { slug: 'marine', source: 'Marine products', image: images.seaweed, forms: ['dried', 'processed'] },
]

const bySource = Object.fromEntries(categories.map((c) => [c.source, c]))

// A closer photo where the product name says what it is; otherwise the
// category photo. Checked in order, so "Dried octopus" gets the dried photo.
const photoRules = [
  [/sea cucumber|sandfish|redfish|curryfish|lollyfish/i, images.seaCucumber],
  [/\b(dried|dry)\b/i, images.dried],
  [/smoked|salted|canned|kipper/i, images.smoked],
  [/tuna|bonito|skipjack|albacore/i, images.tuna],
  [/salmon|trout|char\b/i, images.salmon],
  [/grouper|hind\b|lyretail|coral trout/i, images.reefGrouper],
  [/roe|caviar|urchin|tobiko|masago/i, images.roe],
  [/shrimp|prawn/i, images.shrimp],
  [/crab|lobster|langoustine|crayfish|crawfish|scampi/i, images.crab],
  [/octopus/i, images.octopus],
  [/squid|cuttlefish|calamari/i, images.squid],
  [/oyster|scallop|abalone/i, images.oysters],
  [/mussel|clam|cockle|whelk|periwinkle/i, images.mussels],
  [/seaweed|nori|kelp|kombu|wakame|algae|lettuce|moss|dulse|agar|gracilaria|grapes/i, images.seaweed],
]

const FORM_WORDS = ['live', 'fresh', 'chilled', 'frozen', 'dried', 'salted', 'smoked', 'canned']

// Turn a catalogue entry into what the pages need: its category, a photo,
// the forms it comes in, and any species name or extra detail worth showing.
function enrich(p) {
  const category = bySource[p.category] || categories[0]
  const text = `${p.name} ${p.description}`.toLowerCase()
  const named = FORM_WORDS.filter((w) => new RegExp(`\\b${w}\\b`).test(text))
  const image = photoRules.find(([re]) => re.test(p.name))?.[1] || category.image

  // Grouper entries carry the scientific name as their whole description.
  const binomial = /^[A-Z][a-z]+ [a-z]+$/.test(p.description.trim()) ? p.description.trim() : null
  const inParens = p.description.match(/\(([A-Z][a-z]+ [a-z]+)\)/)?.[1] || null
  const boilerplate = p.description.startsWith('Sourcing enquiry only') || !!binomial

  // "Dried Sea Cucumber — Curry Fish (L) / 大黄玉" -> trade name, size, Chinese name
  const cucumber = p.name.match(/—\s*(.+?)(?:\s*\((L|M|S)\))?\s*\/\s*(.+)$/)

  return {
    ...p,
    slug: category.slug,
    image,
    forms: named.length ? named : category.forms,
    species: binomial || inParens,
    detail: boilerplate ? null : p.description,
    cucumber: cucumber ? { trade: cucumber[1], size: cucumber[2] || null, chinese: cucumber[3] } : null,
  }
}

export const products = rawProducts.map(enrich)
export const productById = Object.fromEntries(products.map((p) => [p.id, p]))

for (const c of categories) c.count = products.filter((p) => p.slug === c.slug).length

export const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]))

export const FORMS = ['live', 'fresh', 'chilled', 'frozen', 'dried', 'salted', 'smoked', 'canned', 'processed']
