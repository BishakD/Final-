// Placeholder photography is stored in public/images. Replace it with licensed property photography before publishing.
// All prices, amenities, contact details, and property claims below are editable fictional examples.
export const contact = {
  property: 'Whiskey',
  owner: '[FAMILY / OWNERSHIP NAME]',
  address: '[STREET ADDRESS], [POSTCODE] [DESTINATION], [COUNTRY]',
  phoneLabel: '+00 000 000 000',
  phoneHref: '+00000000000',
  email: 'stay@whiskey-hotel.example',
  vat: '[VAT / REGISTRATION NUMBER]',
  instagram: '#',
  facebook: '#',
}

export const heroSlides = [
  { image: '/images/hero-mountain.jpg', alt: 'Mountain valley at first light', kicker: 'MOMENTS IN', accent: '#REALTIME' },
  { image: '/images/hero-hotel.jpg', alt: 'Contemporary hotel beside a mountain landscape', kicker: 'ROOM TO', accent: '#BREATHE' },
  { image: '/images/hero-dining.jpg', alt: 'Intimate table prepared for dinner', kicker: 'TIME TO', accent: '#TASTE' },
]

export const rooms = [
  {
    slug: 'ember-room', name: 'Ember Room', tag: 'Double room', size: '32 m²', occupancy: '2 guests', bed: 'King bed', price: 'from €240',
    image: '/images/room-ember.jpg', secondary: '/images/room-ember-detail.jpg', gallery: ['/images/room-ember.jpg', '/images/room-ember-detail.jpg', '/images/room-view.jpg'],
    summary: 'Soft oak, deep wool and a window seat made for watching the weather roll across the valley.',
    description: 'For guests who want stillness without silence. The Ember Room brings natural textures, a generous bed and a private view together in one quietly cocooning space.',
    amenities: ['King bed', 'Valley-facing sitting area', 'Rain shower', 'Minibar', 'High-speed Wi-Fi', 'Breakfast included'],
  },
  {
    slug: 'copper-room', name: 'Copper Room', tag: 'Double room', size: '36 m²', occupancy: '2 guests', bed: 'King bed', price: 'from €275',
    image: '/images/room-copper.jpg', secondary: '/images/room-copper-detail.jpg', gallery: ['/images/room-copper.jpg', '/images/room-copper-detail.jpg', '/images/room-view.jpg'],
    summary: 'A warm, material-led room with filtered afternoon light and a deep freestanding bath.',
    description: 'For long mornings and unhurried evenings. Copper-toned details, tactile linens and a calm bathing ritual make this room feel entirely your own.',
    amenities: ['King bed', 'Freestanding bath', 'Walk-in shower', 'Reading corner', 'Minibar', 'Breakfast included'],
  },
  {
    slug: 'juniper-suite', name: 'Juniper Suite', tag: 'Suite', size: '52 m²', occupancy: '2–3 guests', bed: 'King bed + daybed', price: 'from €360',
    image: '/images/suite-juniper.jpg', secondary: '/images/suite-juniper-detail.jpg', gallery: ['/images/suite-juniper.jpg', '/images/suite-juniper-detail.jpg', '/images/room-view.jpg'],
    summary: 'A separate living space, softened greens and a balcony that follows the line of the mountains.',
    description: 'For stretching out and staying a little longer. The Juniper Suite opens into a generous living room and a private outdoor perch above the landscape.',
    amenities: ['Separate living room', 'Private balcony', 'King bed', 'Daybed', 'Rain shower', 'Breakfast included'],
  },
  {
    slug: 'stillwater-suite', name: 'Stillwater Suite', tag: 'Suite', size: '64 m²', occupancy: '2–4 guests', bed: 'King bed + sofa bed', price: 'from €420',
    image: '/images/suite-stillwater.jpg', secondary: '/images/suite-stillwater-detail.jpg', gallery: ['/images/suite-stillwater.jpg', '/images/suite-stillwater-detail.jpg', '/images/room-view.jpg'],
    summary: 'Our most spacious retreat, with a private sauna and broad terrace for slow evenings outdoors.',
    description: 'For the feeling of having nowhere else to be. Stillwater layers indoor warmth with an open terrace, private sauna and uninterrupted room to settle in.',
    amenities: ['Private sauna', 'Panoramic terrace', 'Separate living room', 'King bed', 'Two bathrooms', 'Breakfast included'],
  },
]

export const highlights = [
  { slug: 'garden', name: 'Garden', image: '/images/highlight-garden.jpg', eyebrow: 'Outside, held close', title: 'A garden that keeps its own time.', copy: 'Step barefoot into herbs, high grasses and pockets of shade. Nothing here asks for attention, yet every path gives you somewhere new to pause.' },
  { slug: 'lounge', name: 'Lounge', image: '/images/highlight-lounge.jpg', eyebrow: 'The warmth within', title: 'A good chair. A slower hour.', copy: 'Firelight, deep fabric and the quiet clink of a glass. Our lounge is made for the pleasant gap between one plan and the next.' },
  { slug: 'cuisine', name: 'Cuisine', image: '/images/highlight-cuisine.jpg', eyebrow: 'The table, considered', title: 'Local ingredients, lightly held.', copy: 'Dinner follows the season rather than a script. Familiar flavours arrive with a little surprise and the confidence to leave good ingredients alone.' },
  { slug: 'relaxation', name: 'Relaxation', image: '/images/highlight-relaxation.jpg', eyebrow: 'Return to yourself', title: 'Warm water. Open sky. No clock.', copy: 'Swim toward the view, sink into the sauna and let the day become beautifully indistinct. Wellbeing here is quiet, tactile and unforced.' },
  { slug: 'action', name: 'Action', image: '/images/highlight-action.jpg', eyebrow: 'Into the landscape', title: 'Follow the path that feels right.', copy: 'Walk the ridge, coast through the valley or take the long way back. We will help with the practical details; the pace is entirely yours.' },
]

export const offers = [
  { slug: 'the-long-table', name: 'The Long Table', tag: 'Three nights', price: 'from €780 per person', portrait: '/images/offer-wine.jpg', landscape: '/images/offer-dinner.jpg', copy: 'Three unhurried nights, one cellar evening and a tasting menu shaped around what is best that week.' },
  { slug: 'still-mornings', name: 'Still Mornings', tag: 'Four nights', price: 'from €960 per person', portrait: '/images/offer-spa.jpg', landscape: '/images/offer-pool.jpg', copy: 'A restorative stay with a private morning spa ritual, long breakfasts and time that belongs only to you.' },
  { slug: 'higher-ground', name: 'Higher Ground', tag: 'Five nights', price: 'from €1,180 per person', portrait: '/images/offer-hike.jpg', landscape: '/images/offer-landscape.jpg', copy: 'Five nights, a guided high-country walk and the kind of dinner that tastes even better after a day outside.' },
]

export const gallery = [
  { src: '/images/hero-hotel.jpg', alt: 'Hotel exterior in the mountain landscape', category: 'hotel', wide: true },
  { src: '/images/room-ember.jpg', alt: 'Warmly lit hotel bedroom', category: 'rooms' },
  { src: '/images/highlight-cuisine.jpg', alt: 'Chef plating a seasonal dish', category: 'cuisine', tall: true },
  { src: '/images/highlight-garden.jpg', alt: 'Quiet garden path', category: 'hotel' },
  { src: '/images/offer-dinner.jpg', alt: 'Fine dining plate at dinner', category: 'cuisine' },
  { src: '/images/suite-juniper.jpg', alt: 'Spacious suite living area', category: 'rooms', wide: true },
  { src: '/images/offer-pool.jpg', alt: 'Pool overlooking the landscape', category: 'wellbeing' },
  { src: '/images/offer-wine.jpg', alt: 'Wine poured at an intimate table', category: 'cuisine', tall: true },
  { src: '/images/room-view.jpg', alt: 'Open mountain view from a guest room', category: 'hotel' },
  { src: '/images/highlight-relaxation.jpg', alt: 'Serene spa interior', category: 'wellbeing' },
  { src: '/images/room-copper-detail.jpg', alt: 'Textural detail in a hotel room', category: 'rooms' },
  { src: '/images/offer-landscape.jpg', alt: 'Mountain landscape in soft evening light', category: 'hotel', wide: true },
]

export const legalCopy = {
  imprint: {
    title: 'Imprint',
    intro: 'The following information is placeholder content for this front-end concept and must be replaced before publication.',
    sections: [
      ['Website operator', 'Whiskey — [LEGAL ENTITY]\n[STREET ADDRESS]\n[POSTCODE] [DESTINATION], [COUNTRY]'],
      ['Contact', 'Phone: +00 000 000 000\nEmail: stay@whiskey-hotel.example'],
      ['Registration', '[VAT / REGISTRATION NUMBER]\n[RESPONSIBLE AUTHORITY]'],
    ],
  },
  privacy: {
    title: 'Privacy',
    intro: 'This is placeholder privacy copy for a static demonstration website. Obtain jurisdiction-specific legal review before publication.',
    sections: [
      ['Data controller', '[LEGAL ENTITY AND CONTACT DETAILS]'],
      ['Enquiry form', 'The form in this concept does not transmit or store personal data. A production form requires a lawful basis, retention details and a real privacy notice.'],
      ['Third-party services', 'Document all analytics, embedded maps, booking tools, fonts and media providers used by the production website.'],
    ],
  },
}

