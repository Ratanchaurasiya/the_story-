import { assetUrl } from '../utils/asset-url';

// Standalone preview builds ship MP4 only (no HLS segments)
const hlsUrl = (path) => (import.meta.env?.VITE_HASH_ROUTER ? undefined : assetUrl(path));

export const PROJECT_INFO = {
  name: 'ARTEFINO',
  displayTitle: 'Artefino',
  fullTitle: 'ARTEFINO | THALTEJ',
  developer: 'SHELADIA | PUSHP',
  developerFull: 'SHELADIA PUSHP REALTY',
  artisticTagline: 'live artfully',
  tagline: 'PREMIUM 4 BHK ARTISTIC HOMES · PURE RESIDENTIAL COMMUNITY · THALTEJ',
  subTagline: 'Less density. More privacy. More space.',
  rgbPhilosophy: 'Reliable · Graceful · Balanced',
  rgbPillars: [
    {
      letter: 'R',
      title: 'Reliable',
      description: 'Engineered with RCC earthquake-resistant structure, transparent planning, and enduring build quality.',
    },
    {
      letter: 'G',
      title: 'Graceful',
      description: 'A piece of art to adore while calling it your own — elevated facades, Italian marble foyers, and double-height warmth.',
    },
    {
      letter: 'B',
      title: 'Balanced',
      description: 'Low-density 4 BHK living balancing 350 ft. tower openness, podium recreation, and peaceful residential serenity.',
    },
  ],
  supportingMessage:
    '43,200 Sq. Ft. of Elevated Lifestyle — 40+ Club-Class Experiences, All Within Your Community.',
  sellingProposition:
    'A Project by SHELADIA | PUSHP — 11-storey 4 BHK Artistic Homes across Blocks A to I in Thaltej, featuring only 165 exclusive residences, just 2 homes per floor, 350 ft. open space between towers, a 43,200 sq. ft. elevated podium, and 3 dedicated car parks per home.',
  positioning: '4 BHK Artistic Homes · SHELADIA | PUSHP · Only 165 Residences',
  propertyType: 'Premium 4 BHK Pure Residential Community',
  configuration: '4 BHK Artistic Homes (2 Living Areas + 4 Master Bedrooms)',
  storeys: '11 Storeys · Blocks A to I',
  unitSize: '165 Exclusive Residences',
  floorPrivacy: 'Just 2 Homes Per Floor',
  totalUnits: 'Only 165 Exclusive Residences',
  landParcel: '1,18,935 Sq. Ft. Land Parcel',
  podiumArea: '43,200 Sq. Ft. Podium',
  openSpace: '350 Ft. Open Space Between Towers',
  possessionStatus: 'Possession Shortly',
  carParking: '3 Dedicated Car Parks (Basement + GF Parking)',
  balconySpec: '2 Spacious Balconies · 21\'7" × 5\' Large Balcony Option',
  landmarkDistance: 'Only 1 Km from Palladium Mall · Near Zydus Cancer Hospital',
  reraNumber: 'PR/GJ/AHMEDABAD/DASKROI/Ahmedabad Municipal Corporation/RAA13345/180424/311227',
  jurisdiction: 'Ahmedabad Jurisdiction · T&C Apply',
  locationShort: 'Thaltej, Ahmedabad - 380059',
  address:
    'Artefino Road, Next to Prime Street Bungalows, Near Zydus Cancer Hospital, Thaltej, Ahmedabad - 380059 (Only 1 Km from Palladium Mall)',
  coordinates: {
    lat: 23.0586,
    lon: 72.5171,
  },
  contact: {
    phoneDisplay: '+91 63582 26905',
    phoneShortDisplay: '6358226905',
    phoneHref: 'tel:+916358226905',
    email: 'info@artefino.xyz',
    emailHref: 'mailto:info@artefino.xyz',
    whatsappNumber: '916358226905',
    whatsappHref:
      'https://wa.me/916358226905?text=Hello%2C%20I%20would%20like%20to%20schedule%20a%20site%20visit%20and%20get%20more%20details%20for%20ARTEFINO%20%7C%20THALTEJ%20(4%20BHK%20Artistic%20Homes).',
    hours: 'By Appointment · Daily Site Visits',
  },
  media: {
    googleMapsShortUrl: 'https://maps.app.goo.gl/FMYxy6SSgab3Qa979',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Zydus+Cancer+Hospital+Thaltej+Ahmedabad&t=&z=15&ie=UTF8&iwloc=&output=embed',
    heroDuskUrl: assetUrl('/images/artefino-hero-dusk.webp'),
    heroBgVideoUrl: assetUrl('/videos/artefino-hero-bg.mp4'),
    heroBgPosterUrl: assetUrl('/images/artefino-hero-bg-poster.webp'),
    elevationDayUrl: assetUrl('/images/home/elevation-day.webp'),
    gateDuskUrl: assetUrl('/images/artefino-gate-dusk.webp'),
    courtyardPondUrl: assetUrl('/images/home/courtyard-pond.webp'),
    arrivalFountainUrl: assetUrl('/images/home/arrival-fountain.webp'),
    aerialMasterUrl: assetUrl('/images/home/aerial-master.webp'),
    poolDeckUrl: assetUrl('/images/artefino-pool-deck.webp'),
    podiumStepsUrl: assetUrl('/images/artefino-podium-steps.webp'),
    pavilionLoungeUrl: assetUrl('/images/artefino-pavilion-lounge.webp'),
    coverRightUrl: assetUrl('/images/artefino-cover-right.webp'),
    epicMapUrl: assetUrl('/images/artefino-location-epic.webp'),
    brochurePdfUrl: assetUrl('/brochure/artefino-thaltej-brochure.pdf'),
    brochureFileName: 'Artefino-Brochure.pdf',
    videos: [
      {
        id: 'furnished',
        number: '01',
        tag: 'Furnished Sample House',
        badge: 'Furnished Tour',
        title: 'Furnished Sample House Walkthrough',
        description:
          'Step inside the fully furnished 4 BHK artistic sample residence at ARTEFINO — experience the 2 living areas, 4 master bedrooms, Italian marble foyer finish, and 2 spacious balconies including the 21\'7" × 5\' large balcony option.',
        videoSrc: assetUrl('/videos/artefino-furnished-sample-house.mp4'),
        hlsSrc: hlsUrl('/videos/furnished-sample-house.m3u8'),
        url: assetUrl('/videos/artefino-furnished-sample-house.mp4'),
        thumbnailUrl: assetUrl('/images/home/living.webp'),
        youtubeUrl: 'https://youtu.be/YpkVmqQfNAg?si=OrY-gpoEo5r0MZ0k',
        highlights: ['Sample House Ready', '4 BHK Artistic Home', '21\'7" × 5\' Balcony Option'],
      },
      {
        id: 'naked',
        number: '02',
        tag: 'Naked Sample House',
        badge: '4000 Sq. Ft. Tour',
        title: 'Naked Sample House Spatial Tour',
        description:
          'Inspect the true bare-shell architectural proportions, structural clarity, natural daylight, and all-side open cross-ventilation of the 4000 sq. ft. naked 4 BHK flat tour before interior finishes.',
        videoSrc: assetUrl('/videos/artefino-naked-sample-house.mp4'),
        hlsSrc: hlsUrl('/videos/naked-sample-house.m3u8'),
        url: assetUrl('/videos/artefino-naked-sample-house.mp4'),
        thumbnailUrl: assetUrl('/images/home/bare.webp'),
        youtubeUrl: 'https://youtu.be/EbagKe-wDEo',
        highlights: ['4000 Sq. Ft. Bare-Shell Tour', '2 Spacious Balconies', 'Just 2 Homes Per Floor'],
      },
      {
        id: 'location',
        number: '03',
        tag: 'Location Video',
        badge: 'Thaltej Neighborhood',
        title: 'ARTEFINO | Thaltej Location Film',
        description:
          'Explore the neighborhood along Artefino Road near Zydus Cancer Hospital in Thaltej, Ahmedabad — positioned 1–10 minutes from Palladium Mall, CIMS, SG Highway, and top schools.',
        youtubeId: 'WS9Aj7ZNOD8',
        url: 'https://youtu.be/WS9Aj7ZNOD8?si=f3FBwkIPmYOs6plr',
        embedUrl: 'https://www.youtube.com/embed/WS9Aj7ZNOD8?rel=0',
        thumbnailUrl: 'https://i.ytimg.com/vi/WS9Aj7ZNOD8/hqdefault.jpg',
        highlights: ['Artefino Road, Thaltej', '1 Km from Palladium Mall', '1,18,935 Sq. Ft. Parcel'],
      },
    ],
    brochureName: 'ARTEFINO | THALTEJ — Official 4 BHK Artistic Homes E-Brochure',
    brochureInterests: [
      '4 BHK Residence (Type A / B / C) — Pricing & Availability',
      '4 BHK with 21\'7" × 5\' Large Balcony Option',
      'Furnished & Naked Sample House Tour',
      'Floor Plans, Podium Plan & Technical Specifications',
      'Possession Timeline & Site Visit',
    ],
  },
};

export const PROJECT_CONSULTANTS = [
  { role: 'Developer', name: 'SHELADIA PUSHP REALTY' },
  { role: 'Architect', name: 'THE DIAGRAM ARCHITECTS' },
  { role: 'Structure', name: 'UMANG PATEL' },
  { role: 'MEP', name: 'JHAVERI & ASSOCIATES' },
  { role: 'Landscape', name: 'THE LANDSCAPE STORIES' },
  { role: 'Lighting Consultant', name: 'ZION DZINE' },
];

export const PROJECT_HIGHLIGHTS = [
  {
    id: 'exclusive-residences',
    metric: '165 Units',
    title: 'Only 165 Exclusive Residences',
    subtitle: '11 Storeys · Blocks A to I · Possession Shortly',
    description:
      'An intimate, pure residential 4 BHK community by SHELADIA | PUSHP at Thaltej featuring 11-storey all-side-open towers, quiet podium living, and possession shortly.',
  },
  {
    id: 'floor-privacy',
    metric: '2 Homes',
    title: 'Just 2 Homes Per Floor',
    subtitle: 'Private Foyers & Enhanced Privacy',
    description:
      'With dedicated elevator foyers and low-density floor plates, every 4 BHK residence enjoys quiet arrival privacy and unobstructed multi-directional ventilation.',
  },
  {
    id: 'open-space',
    metric: '350 Ft.',
    title: '350 Ft. Open Space Between Towers',
    subtitle: 'All Side Open Project',
    description:
      'Expansive tower-to-tower separation framing the central lawn and swimming pool ensures unobstructed sightlines, daylight, and cross-breeze across all 9 blocks.',
  },
  {
    id: 'podium-lifestyle',
    metric: '43,200',
    title: '43,200 Sq. Ft. First-Floor Podium Living',
    subtitle: '40+ Lifestyle & Club-Class Amenities',
    description:
      'Vehicle-free elevated First Floor Podium spanning pool deck, spa & salon, private theatre, gym, aerobics, banquet & lawn, amphitheatre, skating rink, and guest rooms.',
  },
  {
    id: 'land-parcel',
    metric: '1,18,935',
    title: '1,18,935 Sq. Ft. Land Parcel',
    subtitle: '3 Dedicated Car Parks (Basement + GF)',
    description:
      'Set across 1,18,935 sq. ft. on a 12.00 mt. wide road with a 25 ft. wide entry, Basement + Ground Floor parking providing 3 allotted car parks per residence.',
  },
  {
    id: 'palladium-location',
    metric: '1 Km',
    title: 'Only 1 Km from Palladium Mall',
    subtitle: 'Artefino Road · Near Zydus Cancer Hospital',
    description:
      'Positioned along Artefino Road, Next to Prime Street Bungalows, Near Zydus Cancer Hospital in Thaltej — 1 to 10 minutes from Ahmedabad’s premier malls, hospitals, and schools.',
  },
];

export const SPECIAL_FEATURES = [
  {
    category: 'Exclusivity & Scale',
    detail: 'Only 165 Exclusive 4 BHK Artistic Homes across 11 Storeys (Blocks A to I).',
  },
  {
    category: 'Developer & Vision',
    detail: 'A Project by SHELADIA | PUSHP guided by the RGB philosophy — Reliable, Graceful, Balanced.',
  },
  {
    category: 'Floor Privacy',
    detail: 'Just 2 Homes Per Floor with private foyers and zero corridor congestion.',
  },
  {
    category: 'Openness',
    detail: 'All Side Open Project with 350 Ft. Open Space Between Towers.',
  },
  {
    category: 'Land Parcel',
    detail: '1,18,935 Sq. Ft. Land Parcel along a 12.00 mt. wide road with 25 ft. grand entry.',
  },
  {
    category: 'Podium Living',
    detail: '43,200 Sq. Ft. First Floor Podium dedicating the heart of the site to greenery and lifestyle.',
  },
  {
    category: 'Club-Class Amenities',
    detail: '40+ Lifestyle Amenities including Theatre, Spa & Salon, Pool, Banquet, Gym & Box Cricket.',
  },
  {
    category: '4 BHK Architecture',
    detail: '2 Living Areas + 4 Master Bedrooms with Dining, Store room, Puja niche & Wash Yard.',
  },
  {
    category: 'Outdoor Balconies',
    detail: '2 Spacious Balconies featuring a 21\'7" × 5\' large balcony option overlooking gardens.',
  },
  {
    category: 'Allotted Parking',
    detail: 'Basement + Ground Floor Parking with 3 Dedicated Car Parks per residence & car wash zone.',
  },
  {
    category: 'Water & Infrastructure',
    detail: 'Soft Water Supply with pressurised overhead system, common power backup, and grocery store.',
  },
  {
    category: 'Prime Thaltej',
    detail: 'Next to Prime Street Bungalows near Zydus Cancer Hospital — only 1 km from Palladium Mall.',
  },
];

export const PREMIUM_SPECIFICATIONS = [
  {
    category: 'Structure',
    items: ['RCC Structure designed with earthquake resistant frame & sand-based blocks'],
  },
  {
    category: 'Flooring',
    items: [
      'Premium tiles slab',
      'Premium anti-skid tiles in bathrooms and utility area',
      'Italian marble (Living rooms and foyers)',
      'Lift wall cladding in granite or marble',
    ],
  },
  {
    category: 'Bathroom',
    items: [
      'Concealed plumbing',
      'Walls: premium ceramic tiles up to lintel level',
      'Stone frames for bathroom doors',
      'Bath & CP Fittings: KOHLER / Equivalent',
    ],
  },
  {
    category: 'Kitchen',
    items: [
      'Stainless steel sink (S.S. Sink)',
      'Dado tiles',
      'Natural Granite Platform',
    ],
  },
  {
    category: 'Ceiling & Elevator',
    items: [
      'Rendered exposed RCC ceiling finish',
      'High-speed elevators: KONE / SCHINDLER / Equivalent',
    ],
  },
  {
    category: 'Electrification',
    items: [
      'Concealed 3 phase electrical copper wiring',
      'Modular switches — SCHNEIDER / LEGRAND / Equivalent',
      'ISI wires, MCB, ELCB & AC piping in all bedrooms',
      '100% Power backup for common services',
    ],
  },
  {
    category: 'Doors & Windows',
    items: [
      'All veneer doors with teak wood frames',
      'Powder coated aluminum domal windows',
      'Natural Stone window frames',
    ],
  },
  {
    category: 'Security & Water Supply',
    items: [
      'CCTV surveillance system & 24×7 gated smart gate system',
      'Smart door access control with intercom & keyless digital main door lock',
      'Soft water supply with common UG tank & pressurised OH water tank',
    ],
  },
];

export const COMMUNITY_KEY_METRICS = [
  { label: 'Configuration', value: '4 BHK Artistic Homes' },
  { label: 'Structure', value: '11 Storeys · 165 Units' },
  { label: 'Land Parcel', value: '1,18,935 Sq. Ft.' },
  { label: 'Elevated Podium', value: '43,200 Sq. Ft.' },
  { label: 'Tower Separation', value: '350 Ft. Open Space' },
];

export const LIFESTYLE_PILLARS = [
  {
    id: 'elevated-podium',
    tag: 'FIRST FLOOR · PODIUM LIVING',
    title: '43,200 Sq. Ft. of Podium Serenity & Water Gardens',
    description:
      'Elevated above ground traffic, the First Floor Podium unites lily ponds, floor fountains, shaded gazebos, a swimming pool with kids pool & deck, central lawn, hammock avenue, and stepped amphitheatre seating exclusively for resident families.',
    image: assetUrl('/images/home/courtyard-pond.webp'),
    videoUrl: 'https://youtu.be/WS9Aj7ZNOD8?si=f3FBwkIPmYOs6plr',
    badgeMetric: '43,200 Sq. Ft.',
    badgeLabel: 'First-Floor Podium Living',
    points: [
      'Swimming pool, kids pool & cantilevered timber lounge deck surrounded by lush foliage',
      'Courtyard lily ponds, pergola cabanas, tree court & central open lawn',
      'Pedestrian-only podium environment accessible from all 9 residential blocks',
    ],
  },
  {
    id: 'club-experiences',
    tag: '40+ LIFESTYLE AMENITIES',
    title: 'Club-Class Wellness, Cinema, Sports & Social Lounges',
    description:
      'From a private 23-foot theatre, spa & salon, air-conditioned gym, and yoga/aerobics studio to box cricket, multipurpose court, skating rink, indoor games lounge, cafeteria, library, co-working spaces, banquet hall, and five resident guest rooms.',
    image: assetUrl('/images/artefino-indoor-games.webp'),
    videoUrl: assetUrl('/videos/artefino-furnished-sample-house.mp4'),
    badgeMetric: '40+ Spaces',
    badgeLabel: 'Within Your Community',
    points: [
      'Private Theatre, Spa & Salon, Gymnasium & Aerobics Studio (36\'3" × 29\'0")',
      'Banquet Hall (36\'3" × 55\'9") with outdoor lawn, Kitchen, Kitty Party Room & Cafeteria',
      'Library, Co-Working Space, Conference Room, Toddler Room & 5 Guest Suites',
    ],
  },
  {
    id: 'architectural-poise',
    tag: 'RELIABLE · GRACEFUL · BALANCED',
    title: 'Just 2 Homes Per Floor & 350 Ft. Open Space Between Towers',
    description:
      'Designed by The Diagram Architects across 11 storeys (Blocks A–I), every all-side-open residence balances private elevator foyers, 2 living areas, 4 master bedrooms, 2 spacious balconies (including a 21\'7" × 5\' option), and 3 dedicated car parks.',
    image: assetUrl('/images/home/elevation-day.webp'),
    videoUrl: assetUrl('/videos/artefino-naked-sample-house.mp4'),
    badgeMetric: '11 Storeys',
    badgeLabel: 'Blocks A–I · All Side Open',
    points: [
      'Italian marble in living rooms & foyers, Kohler fittings & Schneider/Legrand switches',
      'Basement + Ground Floor parking with 3 allotted car parks & dedicated car wash bay',
      'On-site convenience grocery store & 24×7 gated smart security access',
    ],
  },
];

export const AMENITY_HIGHLIGHT_GROUPS = [
  {
    id: 'club-leisure',
    title: 'Clubhouse, Cinema & Social Hosting',
    subtitle: 'Curated indoor lounges designed for every celebration and everyday gathering',
    columnsClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    items: [
      {
        id: 'theatre',
        label: 'Private Theatre',
        description: '34\'0" × 23\'3" plush tiered screening room for private movie nights.',
      },
      {
        id: 'banquet',
        label: 'Banquet Hall & Lawn',
        description: '36\'3" × 55\'9" indoor hall with stage, green room & 33\'6" × 55\'6" party lawn.',
      },
      {
        id: 'cafeteria',
        label: 'Cafeteria & Private Lounge',
        description: '36\'8" × 36\'0" resident café paired with private booth lounges.',
      },
      {
        id: 'kitty-party',
        label: 'Kitty Party Room',
        description: '22\'0" × 22\'10" boutique celebration lounge adjacent to family spaces.',
      },
    ],
  },
  {
    id: 'wellness-recreation',
    title: 'Wellness, Fitness & Serenity',
    subtitle: 'Restore mind and body across indoor studios and podium gardens',
    columnsClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    items: [
      {
        id: 'pool',
        label: 'Swimming Pool & Kids Pool',
        description: 'Resort-style main pool, kids splash pool & sunlit timber deck.',
      },
      {
        id: 'gym',
        label: 'Fitness Gym & Steam',
        description: '36\'3" × 39\'0" equipped fitness studio with dedicated steam zone.',
      },
      {
        id: 'aerobics',
        label: 'Aerobics & Yoga Lawn',
        description: '36\'3" × 29\'0" aerobics studio opening onto a serene 36\'6" × 25\'0" yoga lawn.',
      },
      {
        id: 'spa',
        label: 'Spa & Salon',
        description: '36\'3" × 25\'0" in-community grooming salon and relaxation spa.',
      },
    ],
  },
  {
    id: 'sports-kids',
    title: 'Sports, Youth & Family Zones',
    subtitle: 'Active arenas crafted for all age groups on the elevated podium',
    columnsClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    items: [
      {
        id: 'indoor-games',
        label: 'Indoor Games Lounge',
        description: '36\'3" × 53\'3" billiards, carrom & board-games club suite.',
      },
      {
        id: 'multipurpose',
        label: 'Multipurpose & Box Cricket',
        description: '33\'6" × 55\'6" court alongside enclosed box cricket & basketball hoop.',
      },
      {
        id: 'skating',
        label: 'Skating Rink & Amphitheatre',
        description: '31\'8" × 44\'6" skating arena plus stepped amphitheatre & open screen.',
      },
      {
        id: 'toddlers',
        label: 'Toddler\'s Room & Play Park',
        description: '22\'4" × 34\'4" indoor toddler zone & 32\'0" × 50\'0" outdoor play area.',
      },
    ],
  },
  {
    id: 'work-services',
    title: 'Work, Hospitality & Daily Convenience',
    subtitle: 'Practical services and thoughtful extras built into the community',
    columnsClass: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
    items: [
      {
        id: 'coworking',
        label: 'Library & Co-Working Space',
        description: 'Quiet reading library, co-working desks & society conference room.',
      },
      {
        id: 'guest-rooms',
        label: 'Resident Guest Suites',
        description: 'Dedicated furnished guest rooms on the podium for visiting family.',
      },
      {
        id: 'grocery',
        label: 'Grocery Store & Car Wash',
        description: 'Ground-floor convenience store & dedicated basement/ground car wash.',
      },
      {
        id: 'soft-water',
        label: 'Soft Water & Smart Security',
        description: 'Soft water supply, keyless main door locks, intercom & 24×7 gated entry.',
      },
    ],
  },
];

export const RESIDENCE_BLUEPRINTS = [
  {
    id: 'unit-type-a',
    tabLabel: 'Type A (B–H)',
    title: '4 BHK Unit Plan · Type A (Blocks B to H)',
    subtitle: 'Private Foyer · 2 Living Areas · 4 Master Bedrooms · Dual Balconies',
    description:
      'Featuring a formal living room opening onto a 12\'0" × 5\'0" garden balcony, a separate family lounge with a 12\'0" × 6\'0" second balcony, dedicated puja alcove, store + wash yard, and four spacious bedrooms including a 12\'0" × 17\'6" master suite.',
    image: assetUrl('/images/artefino-unit-type-a.webp'),
    highlights: [
      'Private Foyer (6\'0" × 11\'9") + Dedicated Puja (6\'5" × 4\'3") & Common Toilet',
      'Living Room (12\'0" × 18\'9") + Family Area (12\'0" × 13\'9") + Dining (12\'0" × 15\'3")',
      'Two Balconies: 12\'0" × 5\'0" off Living & 12\'0" × 6\'0" off Family Lounge',
      'Kitchen (12\'0" × 13\'0") with Store Room & Wash Yard (9\'3" × 5\'0")',
    ],
    roomDimensions: [
      { label: 'Private Foyer', size: '6\'0" × 11\'9"' },
      { label: 'Living Room', size: '12\'0" × 18\'9"' },
      { label: 'Dining + Family Area', size: '12\'0" × 15\'3" & 12\'0" × 13\'9"' },
      { label: 'Kitchen + Wash Yard', size: '12\'0" × 13\'0" + 9\'3" × 5\'0"' },
      { label: 'Master Bedroom 4', size: '12\'0" × 17\'6" (Dress 7\'0" × 9\'5")' },
      { label: 'Bedrooms 1 / 2 / 3', size: '12\'0"×17\'0" · 12\'0"×10\'6" · 12\'0"×15\'0"' },
    ],
  },
  {
    id: 'unit-type-b',
    tabLabel: 'Type B (Block A)',
    title: '4 BHK Unit Plan · Type B (Block A)',
    subtitle: 'Grand Entrance Foyer · Corner Cross-Ventilation · 4 Suites + Family Lounge',
    description:
      'Thoughtfully zoned Type B layout in Block A with an extended 12\'6" × 5\'0" private foyer leading to an 18\'0" × 11\'3" living room, seamless dining-family axis, puja nook, and generously proportioned bedrooms.',
    image: assetUrl('/images/artefino-unit-type-b.webp'),
    highlights: [
      'Private Foyer (12\'6" × 5\'0") + Dedicated Puja (4\'3" × 4\'10")',
      'Living Room (18\'0" × 11\'3") with Sit-Out Balcony (5\'0" × 11\'3")',
      'Dining (13\'6" × 11\'8") + Family Area (12\'6" × 11\'8") + Kitchen (12\'8" × 11\'8")',
      'Master Bedroom-1 (18\'3" × 11\'3") with A.Toilet / Dress (10\'3" × 6\'7")',
    ],
    roomDimensions: [
      { label: 'Private Foyer', size: '12\'6" × 5\'0"' },
      { label: 'Living + Balcony', size: '18\'0" × 11\'3" + 5\'0" × 11\'3"' },
      { label: 'Dining + Family Lounge', size: '13\'6" × 11\'8" + 12\'6" × 11\'8"' },
      { label: 'Kitchen + Wash Yard', size: '12\'8" × 11\'8" + 5\'0" × 9\'4"' },
      { label: 'Bedrooms 1 & 2', size: '18\'3" × 11\'3" & 10\'6" × 11\'8"' },
      { label: 'Bedrooms 3 & 4', size: '16\'2" × 11\'6" & 16\'6" × 11\'6"' },
    ],
  },
  {
    id: 'unit-type-c',
    tabLabel: 'Type C (Block I)',
    title: '4 BHK Unit Plan · Type C (Block I)',
    subtitle: 'Single-Unit-Per-Lobby Privacy · 19\'0" Living Room · Dual-Aspect Daylight',
    description:
      'Exclusive single-residence wing configuration in Block I (Levels 201 to 801), delivering maximum privacy, a spacious 19\'0" × 11\'6" living room, open dining-kitchen flow, O.T.S shaft, and four tranquil bedrooms.',
    image: assetUrl('/images/artefino-unit-type-c.webp'),
    highlights: [
      'Exclusive Block I Privacy — 201 to 801 wing layout with dual lifts',
      'Expansive Living Room (19\'0" × 11\'6") + Balcony (5\'0" × 11\'6")',
      'Dining (13\'0" × 11\'6") + Kitchen (12\'7" × 11\'6") + Store + Wash Yard (4\'6" × 9\'2")',
      'All-side light and ventilation with O.T.S & three external façades',
    ],
    roomDimensions: [
      { label: 'Wing & Lifts', size: 'Block I · 201 to 801' },
      { label: 'Living Room + Balcony', size: '19\'0" × 11\'6" + 5\'0" × 11\'6"' },
      { label: 'Dining + Kitchen', size: '13\'0" × 11\'6" + 12\'7" × 11\'6"' },
      { label: 'Wash Yard + Store', size: '4\'6" × 9\'2" + Dedicated Store' },
      { label: 'Bedrooms 1 & 3', size: '11\'0" × 13\'7" & 10\'6" × 11\'9"' },
      { label: 'Master Bedrooms 2 & 4', size: '15\'3" × 11\'9" & 17\'6" × 11\'9"' },
    ],
  },
  {
    id: 'first-floor-podium',
    tabLabel: 'Podium Plan (FF)',
    title: 'First Floor · 43,200 Sq. Ft. Podium Living',
    subtitle: '40+ Lifestyle Amenities · Vehicle-Free Central Courtyard · Blocks A–I',
    description:
      'Complete First Floor Podium master layout uniting Blocks A through I around the central lawn (318\' × 95\' open expanse), swimming pool, lotus lily ponds, banquet hall & lawn, gym, theatre, spa, indoor games, and guest suites.',
    image: assetUrl('/images/artefino-plan-podium.webp'),
    highlights: [
      'Central Open Space (318\' × 95\'), Central Lawn, Amphitheatre & Projector Screen Stage',
      'Swimming Pool, Kids Pool, Deck, Lily Ponds, Tree Court & Shaded Gazebo',
      'Clubhouse Zone: Indoor Games, Gym, Aerobics, Spa & Salon, Theatre & Toddler Room',
      'Banquet Hall (36\'3" × 55\'9"), Party Lawn, Library, Co-Working & Guest Rooms',
    ],
    roomDimensions: [
      { label: 'Open Courtyard Zone', size: '318\' × 95\' / 350 Ft. Span' },
      { label: 'Banquet + Party Lawn', size: '36\'3" × 55\'9" + 33\'6" × 55\'6"' },
      { label: 'Gym + Aerobics Studio', size: '36\'3" × 39\'0" + 36\'3" × 29\'0"' },
      { label: 'Cafeteria + Indoor Games', size: '36\'8" × 36\'0" + 36\'3" × 53\'3"' },
      { label: 'Skating + Multipurpose', size: '31\'8" × 44\'6" + 33\'6" × 55\'6"' },
      { label: 'Theatre + Toddler Room', size: '34\'0" × 23\'3" + 22\'4" × 34\'4"' },
    ],
  },
  {
    id: 'typical-floor',
    tabLabel: 'Typical Floor',
    title: 'Typical Floor Master Plan · Blocks A to I',
    subtitle: '11-Storey Perimeter Planning · All Side Open · Central Landscape Views',
    description:
      'Perimeter arrangement of Blocks A through I across 1,18,935 sq. ft. maximizes distance between towers (350 ft. across the central podium) so every residence looks onto landscaped greenery or open city horizons.',
    image: assetUrl('/images/artefino-plan-typical.webp'),
    highlights: [
      'Nine Distinct Residential Towers (Blocks A to I) framed around the podium courtyard',
      'Dual passenger/service elevators and staircase cores inside each tower',
      'Corner & dual-aspect 4 BHK planning for unobstructed cross-ventilation',
      'Road access along the 12.00 mt. wide eastern frontage',
    ],
    roomDimensions: [
      { label: 'Blocks Configuration', size: 'Blocks A to I (11 Storeys)' },
      { label: 'Total Residences', size: '165 Exclusive 4 BHK Units' },
      { label: 'Floor Density', size: 'Just 2 Homes Per Lobby' },
      { label: 'Tower Separation', size: '350 Ft. Open Space' },
      { label: 'Frontage Road', size: '12.00 Mt. Wide Road' },
      { label: 'Orientation', size: 'North-South / East-West Airflow' },
    ],
  },
  {
    id: 'ground-floor',
    tabLabel: 'Ground Floor',
    title: 'Ground Floor Arrival & Circulation Plan',
    subtitle: '25 Ft. Wide Grand Entry · Covered Parking · Grocery Store · Car Wash',
    description:
      'Engineered for effortless vehicular flow with a 25 ft. wide security gate off the 12.00 mt. wide road, 6.00 mt. & 7.50 mt. internal driveways, pedestrian stepped entry to the First Floor Podium, convenience grocery store, and car wash bay.',
    image: assetUrl('/images/artefino-plan-ground.webp'),
    highlights: [
      '25 Ft. Wide Gated Main Entry & Automatic Smart Security System',
      'Dedicated Pedestrian Ramp/Stairs directly to the First Floor Podium',
      'On-site Grocery Store, Car Wash Area & Waiting Lounges at every block',
      'Fire tender perimeter driveway with 6.00 mt. & 7.50 mt. smooth circulation',
    ],
    roomDimensions: [
      { label: 'Approach Road', size: '12.00 Mt. Wide Road' },
      { label: 'Entrance Width', size: '25 Ft. Grand Entry' },
      { label: 'Driveway Width', size: '6.00 Mt. & 7.50 Mt.' },
      { label: 'Daily Essentials', size: 'Grocery Store + Car Wash' },
      { label: 'Parking Level', size: 'Basement + GF Parking' },
      { label: 'Allotment', size: '3 Car Parks Per Residence' },
    ],
  },
  {
    id: 'basement-plan',
    tabLabel: 'Basement Plan',
    title: 'Basement Parking & Infrastructure Plan',
    subtitle: '3 Dedicated Car Parks Per Home · Double Ramp Entry/Exit · Utility Services',
    description:
      'High-capacity single-level sub-surface parking beneath the entire footprint, keeping the First Floor Podium 100% vehicle-free while housing underground domestic water tanks, soft water infrastructure, and STP utilities.',
    image: assetUrl('/images/artefino-plan-basement.webp'),
    highlights: [
      'Generous vehicular bays ensuring 3 allotted car parks per 4 BHK residence',
      'Separate Entry & Exit ramps preventing cross-traffic bottlenecks',
      'Direct lift & staircase core access from parking straight to private residence foyers',
      'Integrated UG Water Tank, Soft Water System & Fire Safety engineering',
    ],
    roomDimensions: [
      { label: 'Parking Allotment', size: '3 Car Parks / Residence' },
      { label: 'Access Control', size: 'Separate Entry & Exit Ramps' },
      { label: 'Water Engineering', size: 'Common UG Tank + Soft Water' },
      { label: 'Safety Standard', size: 'RCC Earthquake-Resistant' },
      { label: 'Vertical Core', size: 'Direct Block Lift Access' },
      { label: 'Power Backup', size: '100% Common Services' },
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'hero-dusk-facade',
    type: 'image',
    src: assetUrl('/images/artefino-hero-dusk.webp'),
    title: 'Illuminated Dusk Façade — 11-Storey Towers',
    category: 'Architecture',
    caption: 'Architectural elevation at twilight showcasing warm cove lighting across the 11-storey towers and landscaped avenue.',
  },
  {
    id: 'courtyard-lily-pond',
    type: 'image',
    src: assetUrl('/images/home/courtyard-pond.webp'),
    title: 'First-Floor Podium — Lily Ponds & Shaded Pergola',
    category: 'Podium & Pool',
    caption: 'Tranquil courtyard lily ponds, stepping pavers, and shaded lounge cabanas inside the 43,200 sq. ft. elevated podium.',
  },
  {
    id: 'poolside-timber-deck',
    type: 'image',
    src: assetUrl('/images/artefino-pool-deck.webp'),
    title: 'Swimming Pool, Kids Pool & Lounge Deck',
    category: 'Podium & Pool',
    caption: 'Evening reflections across the podium swimming pool and cantilevered timber deck framed by lush flowering trees.',
  },
  {
    id: 'aerial-master-courtyard',
    type: 'image',
    src: assetUrl('/images/home/aerial-master.webp'),
    title: 'Aerial Master Plan — 350 Ft. Central Expanse',
    category: 'Architecture',
    caption: 'Bird’s-eye view of Blocks A through I organized around the expansive central podium lawn, pool, and children’s zone.',
  },
  {
    id: 'arrival-fountain',
    type: 'image',
    src: assetUrl('/images/home/arrival-fountain.webp'),
    title: 'Sculptural Driveway & Grand Arrival Court',
    category: 'Architecture',
    caption: 'Paved arrival boulevard lined with flowering bougainvillea and sculptural water feature leading into Block lobbies.',
  },
  {
    id: 'gate-dusk-entry',
    type: 'image',
    src: assetUrl('/images/artefino-gate-dusk.webp'),
    title: '25 Ft. Wide Designer Entrance Gate',
    category: 'Architecture',
    caption: '24×7 gated automatic security gate welcoming residents along Artefino Road in Thaltej.',
  },
  {
    id: 'indoor-games-club',
    type: 'image',
    src: assetUrl('/images/artefino-indoor-games.webp'),
    title: 'Clubhouse Indoor Games & Billiards Lounge',
    category: 'Clubhouse',
    caption: 'Designer billiards tables, carrom, and bespoke wall art inside the 36\'3" × 53\'3" indoor games suite.',
  },
  {
    id: 'aerobics-yoga-studio',
    type: 'image',
    src: assetUrl('/images/artefino-aerobics.webp'),
    title: 'Aerobics & Mindfulness Studio',
    category: 'Clubhouse',
    caption: 'Warm wood-floored aerobics and yoga pavilion opening directly onto the podium yoga lawn.',
  },
  {
    id: 'private-theatre-suite',
    type: 'image',
    src: assetUrl('/images/artefino-theatre.webp'),
    title: 'Private Screening Theatre',
    category: 'Clubhouse',
    caption: 'Plush velvet recliner seating and acoustic wall panelling inside the residents-only private cinema.',
  },
  {
    id: 'banquet-celebration-hall',
    type: 'image',
    src: assetUrl('/images/artefino-banquet.webp'),
    title: 'Grand Resident Banquet & Dining Hall',
    category: 'Clubhouse',
    caption: 'Italian marble flooring and chandelier ceiling lighting hosting up to full community gatherings alongside the banquet lawn.',
  },
  {
    id: 'cafeteria-social-hub',
    type: 'image',
    src: assetUrl('/images/artefino-cafeteria.webp'),
    title: 'Podium Cafeteria & Co-Working Hub',
    category: 'Clubhouse',
    caption: 'Artistic monochromatic café bar with community dining table, private lounges, and artisan coffee counter.',
  },
  {
    id: 'toddlers-creative-room',
    type: 'image',
    src: assetUrl('/images/artefino-toddlers.webp'),
    title: 'Toddler’s Room & Creative Studio',
    category: 'Clubhouse',
    caption: 'Curated play tables, climbing corner, and soft-padded floor designed safely for young children.',
  },
  {
    id: 'salon-spa-retreat',
    type: 'image',
    src: assetUrl('/images/artefino-salon.webp'),
    title: 'Resident Spa & Grooming Salon',
    category: 'Clubhouse',
    caption: 'Full-service grooming salon and wellness retreat steps away from your private residence lift.',
  },
  {
    id: 'guest-suite-room',
    type: 'image',
    src: assetUrl('/images/artefino-guest-suite.webp'),
    title: 'Boutique Resident Guest Suites',
    category: 'Clubhouse',
    caption: 'Hospitality-grade guest suites positioned on the podium floor for visiting friends and extended family.',
  },
  {
    id: 'double-height-foyer',
    type: 'image',
    src: assetUrl('/images/artefino-foyer.webp'),
    title: 'Italian Marble Tower Lift Foyer',
    category: 'Architecture',
    caption: 'Travertine marble walls, arched metallic lift frames, and custom terrazzo stone flooring in tower foyers.',
  },
  {
    id: 'furnished-tour',
    type: 'video',
    src: assetUrl('/images/home/family.webp'),
    videoSrc: assetUrl('/videos/artefino-furnished-sample-house.mp4'),
    hlsSrc: hlsUrl('/videos/furnished-sample-house.m3u8'),
    videoUrl: assetUrl('/videos/artefino-furnished-sample-house.mp4'),
    title: 'ARTEFINO — Furnished 4 BHK Sample House',
    category: 'Video Tours',
    caption: 'Complete walkthrough of the furnished 4 BHK artistic sample residence ready for site visits.',
  },
  {
    id: 'naked-tour',
    type: 'video',
    src: assetUrl('/images/home/bare.webp'),
    videoSrc: assetUrl('/videos/artefino-naked-sample-house.mp4'),
    hlsSrc: hlsUrl('/videos/naked-sample-house.m3u8'),
    videoUrl: assetUrl('/videos/artefino-naked-sample-house.mp4'),
    title: 'ARTEFINO — Naked 4 BHK Sample House (4000 Sq. Ft.)',
    category: 'Video Tours',
    caption: '4000 sq. ft. bare-shell flat tour highlighting actual carpet dimensions, natural ventilation, and open layout.',
  },
  {
    id: 'location-video',
    type: 'video',
    src: 'https://i.ytimg.com/vi/WS9Aj7ZNOD8/hqdefault.jpg',
    videoUrl: 'https://youtu.be/WS9Aj7ZNOD8?si=f3FBwkIPmYOs6plr',
    embedUrl: 'https://www.youtube.com/embed/WS9Aj7ZNOD8?autoplay=1&rel=0',
    title: 'ARTEFINO | Thaltej — Location Film',
    category: 'Video Tours',
    caption: 'Aerial and neighborhood video showcasing Thaltej connectivity just 1 km from Palladium Mall.',
  },
];

export const LOCATION_LANDMARKS = [
  {
    name: 'Only 1 Km from Palladium Mall',
    detail: 'Quick 1 km access alongside Acropolis Mall, Westside, Reliance Trends & Osia Mart (1–10 mins)',
    category: 'Malls · 1–10 Mins',
  },
  {
    name: 'Near Zydus Cancer Hospital & CIMS',
    detail: 'Artefino Road, Next to Prime Street Bungalows — moments from Zydus Hospital, CIMS, Sola Civil, Health 1 & HCG',
    category: 'Hospitals · 1–10 Mins',
  },
  {
    name: 'Udgam, Zebar, St. Kabir, DPS & Nirma',
    detail: 'Rapid school-corridor access to Udgam, Zebar, St. Kabir, DPS, Indus, Nirma & SGVP',
    category: 'Schools · 1–10 Mins',
  },
  {
    name: 'SG Highway, Thaltej Circle & Metro Route',
    detail: 'Direct proximity to SG Highway, Zydus Circle, SP Ring Road, Science City, Sindhu Bhawan Road & Metro',
    category: 'Transit & Landmarks',
  },
];

export const CONNECTIVITY_GROUPS = [
  {
    title: 'Malls & Lifestyle',
    timing: '1–10 Minutes',
    items: [
      'Palladium Mall (Only 1 Km)',
      'Acropolis Mall',
      'Westside & Reliance Trends',
      'Sindhu Bhawan Road & Taj Skyline',
    ],
  },
  {
    title: 'Leading Hospitals',
    timing: '1–10 Minutes',
    items: [
      'Zydus Hospital (Near Site)',
      'CIMS Hospital',
      'Sola Civil Hospital',
      'Health 1 & HCG Cancer Centre',
    ],
  },
  {
    title: 'Premier Schools',
    timing: '1–10 Minutes',
    items: [
      'Udgam & Zebar School',
      'St. Kabir & DPS',
      'Indus & SGVP',
      'Nirma University Campus',
    ],
  },
  {
    title: 'Key Urban Arterials',
    timing: '1–10 Minutes',
    items: [
      'SG Highway & SP Ring Road',
      'Thaltej Circle & Zydus Circle',
      'Science City & AUDA Garden Bodakdev',
      'Metro Route, Iscon Temple & Jain Derasar',
    ],
  },
];

export const PROJECT_FAQS = [
  {
    question: 'Who is developing ARTEFINO and what is the RERA registration number?',
    answer:
      'ARTEFINO ("4 BHK Artistic Homes") is a project by SHELADIA | PUSHP (SHELADIA PUSHP REALTY), designed by The Diagram Architects, with structure by Umang Patel, MEP by Jhaveri & Associates, landscape by The Landscape Stories, and lighting by Zion Dzine. Gujarat RERA Reg No.: PR/GJ/AHMEDABAD/DASKROI/Ahmedabad Municipal Corporation/RAA13345/180424/311227.',
  },
  {
    question: 'What configuration, storeys, and floor plans does ARTEFINO offer?',
    answer:
      'ARTEFINO is an 11-storey Pure Residential Community (Blocks A to I) limited to only 165 exclusive 4 BHK residences across a 1,18,935 sq. ft. land parcel. Three distinct 4 BHK unit layouts are available — Type A (Blocks B to H), Type B (Block A), and Type C (Block I) — featuring 2 living areas, 4 master bedrooms, 2 spacious balconies (including a 21\'7" × 5\' large balcony option), and 3 dedicated car parks per home.',
  },
  {
    question: 'What is included in the 43,200 sq. ft. First Floor Podium?',
    answer:
      'The vehicle-free First Floor Podium spans 43,200 sq. ft. and 350 ft. of open space between towers, hosting 40+ club-class amenities: Swimming Pool, Kids Pool & Deck, Lily Ponds, Gazebo, Gymnasium & Steam, Yoga Lawn, Aerobics, Spa & Salon, Private Theatre, Indoor Games, Box Cricket, Multipurpose Court, Skating Rink, Banquet Hall & Lawn, Cafeteria, Library, Co-Working Space, Toddler Room, Kitty Party Room, Amphitheatre, and Guest Suites.',
  },
  {
    question: 'What premium specifications and smart systems come with each home?',
    answer:
      'Homes include an RCC earthquake-resistant structure, Italian marble in living rooms & foyers, KOHLER (or equivalent) bath & CP fittings, KONE/SCHINDLER elevators, SCHNEIDER/LEGRAND modular switches, AC piping in all bedrooms, veneer doors with teak wood frames, powder-coated aluminum domal windows with stone frames, keyless digital main door lock, 24×7 gated smart security, 100% common power backup, and pressurised soft water supply.',
  },
  {
    question: 'Where is the site located and what is the possession status?',
    answer:
      'Located at Artefino Road, Next to Prime Street Bungalows, Near Zydus Cancer Hospital, Thaltej, Ahmedabad - 380059 — only 1 km from Palladium Mall and 1–10 minutes from CIMS, SG Highway, Sindhu Bhawan Road, and leading schools. Possession is scheduled shortly, with Furnished and Naked Sample Houses open for private visits.',
  },
  {
    question: 'How do I download the brochure or schedule a private site visit?',
    answer:
      'You can download the official 28-page Artefino E-Brochure PDF directly from this website, call or WhatsApp 6358226905, email info@artefino.xyz, or submit the site visit form below.',
  },
];
