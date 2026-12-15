// Licensed stock photography, stored in src/assets/images at two widths so
// the browser picks the smaller file on phones and the sharper one on
// high-density screens.
import reefGrouper800 from '@/assets/images/reef-grouper-800.webp'
import reefGrouper1600 from '@/assets/images/reef-grouper-1600.webp'
import seaCucumber800 from '@/assets/images/sea-cucumber-800.webp'
import seaCucumber1600 from '@/assets/images/sea-cucumber-1600.webp'
import maleHarbour800 from '@/assets/images/male-harbour-800.webp'
import maleHarbour1600 from '@/assets/images/male-harbour-1600.webp'
import catch800 from '@/assets/images/catch-800.webp'
import catch1600 from '@/assets/images/catch-1600.webp'

const photo = (small, large, alt, position = 'center') => ({
  src: small,
  srcSet: `${small} 800w, ${large} 1600w`,
  alt,
  position,
})

export const images = {
  reefGrouper: photo(reefGrouper800, reefGrouper1600, 'Spotted red grouper over a coral reef', '42% 55%'),
  seaCucumber: photo(seaCucumber800, seaCucumber1600, 'Two dried sea cucumbers'),
  maleHarbour: photo(maleHarbour800, maleHarbour1600, 'Aerial view of Malé and the airport island across the lagoon'),
  catch: photo(catch800, catch1600, 'Fresh tuna for sale at the fish market in Malé', '30% center'),
}
