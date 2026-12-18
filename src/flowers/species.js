// One registry: the storybook flowers (geometry.js) plus every Goa species (goa.js).
// Layout, rendering and picking all read from here, so new species join the garden
// just by being added to GOA (and to src/data/flowers.js for their names).
import { SPECIES as STORYBOOK } from './geometry'
import { GOA } from './goa'

export const SPECIES = { ...STORYBOOK, ...GOA }
export const SPECIES_KEYS = Object.keys(SPECIES)
/** species that grow only in the ponds, never on land */
export const WATER_SPECIES = new Set(SPECIES_KEYS.filter((k) => SPECIES[k].water))
export { STORYBOOK }
