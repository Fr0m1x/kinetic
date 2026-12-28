export const photos = {
  hero: {
    title: 'The arrival',
    alt: 'Dark burgundy KINETIC R01 coupe, low front three-quarter view under massive concrete roof near salt flats.',
    width: 1672,
    height: 941,
  },
  'hero-mobile': {
    title: 'Under cover',
    alt: 'Full KINETIC R01 beneath a dark concrete ceiling in a portrait composition.',
    width: 1122,
    height: 1402,
  },
  front: {
    title: 'Front',
    alt: 'Symmetrical front of R01, with three blade-shaped headlights on either side of the nose.',
    width: 1672,
    height: 941,
  },
  profile: {
    title: 'Profile',
    alt: 'Side view of the low R01 showing its burgundy body, black triangular intake and turbine wheels.',
    width: 1672,
    height: 941,
  },
  rear: {
    title: 'The departure',
    alt: 'Rear three-quarter view of R01, with three thin red lamps on each side and a black diffuser.',
    width: 1672,
    height: 941,
  },
  studio: {
    title: 'Studio ¾',
    alt: 'R01 in charcoal studio from a slightly elevated front three-quarter angle.',
    width: 1672,
    height: 941,
  },
  motion: {
    title: 'In motion',
    alt: 'R01 driving on a dark paved road beneath volcanic cliffs, with the road and wheels in motion blur.',
    width: 1754,
    height: 897,
  },
  road: {
    title: 'The long way home',
    alt: 'Small burgundy R01 on winding coastal road with rocky Atlantic cliffs under a cloudy dawn sky.',
    width: 1672,
    height: 941,
  },
  interior: {
    title: 'The cockpit',
    alt: 'Oxblood leather sports seats, graphite dashboard and carbon-fiber center console with brushed metal details.',
    width: 1672,
    height: 941,
  },
  dashboard: {
    title: 'Behind the wheel',
    alt: 'Burgundy three-spoke steering wheel and minimal dark instrument panel in the cockpit.',
    width: 1672,
    height: 941,
  },
  detail: {
    title: 'Triple-blade lighting',
    alt: 'Three narrow illuminated blades set into a dark angular housing in the burgundy front fender.',
    width: 1448,
    height: 1086,
  },
  wheel: {
    title: 'Six-spoke turbine',
    alt: 'Six broad dark gunmetal wheel spokes with copper brake caliper and drilled disc.',
    width: 1448,
    height: 1086,
  },
  materials: {
    title: 'Material truth',
    alt: 'Knurled metal dial and three metal selectors beside carbon weave and stitched oxblood leather.',
    width: 1448,
    height: 1086,
  },
}
/** @typedef {keyof typeof photos} Shot */
/** @type {Shot[]} */
export const frames = [
  'hero',
  'rear',
  'interior',
  'studio',
  'front',
  'profile',
  'detail',
  'wheel',
  'dashboard',
  'materials',
  'motion',
  'road',
  'hero-mobile',
]
/** @type {Shot[]} */
export const angles = ['studio', 'front', 'profile', 'rear']

/** @param {number} index @param {number} length */
export const cycle = (index, length) => ((index % length) + length) % length
/** @param {Shot} key */
export function sources(key) {
  const base = `./assets/web/${key}`
  return `${base}-480.webp 480w, ${base}-800.webp 800w, ${base}.webp ${photos[key].width}w`
}
