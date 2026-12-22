'use strict';
const { ADDRESS, RERA, DEVELOPER, PROJECT_VIDEO, SAMPLE_VIDEO } = require('./site');
/** Project content from the official brochure & project brief. */

const HIGHLIGHTS = [
  ['Pure Residence', 'A 100% pure residential project crafted exclusively for 26 discerning families.', 'home'],
  ['Only 2 Units Per Floor', 'Maximum privacy, natural light, and cross-ventilation with just two residences per floor.', 'grid'],
  ['Personal Lift Access', 'Private lift opening directly into your personal foyer for effortless everyday living.', 'building'],
  ['2 Allotted Car Parkings', 'Dedicated two-car parking allotted for every family with smooth cellar and ground access.', 'card'],
  ['3 Master Bedrooms', 'Generously proportioned master bedrooms with standing balconies and walk-in wardrobe space.', 'users'],
  ['Separate Kitchen Concept', 'Thoughtful L-shape kitchen with dedicated wash yard, dining space, and pooja niche.', 'leaf'],
  ['Lifetime Free Electricity', 'Sustainable residential planning featuring lifetime free electricity as highlighted in the brochure.', 'bolt'],
  ['Temples & Derasars Nearby', 'Beside Shree Natvar Pushti Sadan Haveli and close to Jain Derasars & Krishna Temples.', 'temple'],
];

const VALUE = [
  ['26 Families – 26 Stories', ['Low-density living with only 26 exclusive residences.', 'A warm, like-minded neighbourhood in prime Naranpura.'], 'users'],
  ['Prime Naranpura Address', ['Near Veer Savarkar (Naranpura) Sports Complex.', 'Seamless access to 132 Ft Ring Road & S.G. Highway.'], 'pin'],
  ['Architectural Craftsmanship', ['Full-height glass windows and wide airy balconies.', 'Developed by Urban Edge Buildcon (RERA: RAA17503).'], 'shield'],
  ['Limited Inventory', ['Premium residences like this are rare in Naranpura.', 'Early buyers get the best floor and unit choices.'], 'chart'],
];

const SPECS = [
  ['Flooring & Walls', 'grid', [
    'Vitrified tiles in drawing room, dining, kitchen, and all bedrooms',
    'Internal walls finished with putty over mala plaster',
    'External walls finished with double-coat sand-face plaster / texture',
  ]],
  ['Kitchen & Doors', 'home', [
    'Granite-finished platform with SS sink and designer glazed tiles dado up to beam bottom & below platform',
    'Electric points for microwave oven and water purifier',
    'Decorative main entrance door; granite-framed internal doors with enamel-painted flush shutters',
    'Anodized / powder-coated aluminium sliding windows with full glazing',
  ]],
  ['Plumbing, Electrical & Toilets', 'bolt', [
    'Concealed plumbing with standard pipe fittings & premium CP fittings',
    'Common underground water tank & block-wise overhead water tank',
    'Single-phase copper flexible wiring, branded modular switches & centralized MCB distribution board',
    'Toilets with tiles up to lintel level, colour-coordinated sanitary ware & shower',
  ]],
];

const NEARBY = [
  ['Temples & Jain Derasars', 'temple', [
    ['Beside Project', 'Shree Natvar Pushti Sadan Haveli'],
    ['Nearby', 'Shree Shahastraphana Parashwanath Jain Derasar, Simandhar Jain Derasar, Nilkanth Mahadev Temple, Panchdev Mandir'],
  ]],
  ['Sports & Recreation', 'tree', [
    ['Sports Complex', 'Veer Savarkar (Naranpura) Sports Complex'],
    ['Gardens', 'Pragati Nagar Garden & nearby green spaces'],
  ]],
  ['Schools & Education', 'school', [
    ['Nearby Schools', 'Tripada International School, M.B. Patel Gyanjyot High School, Gyanda Girls School'],
  ]],
  ['Connectivity & Roads', 'route', [
    ['Major Roads', '132 Feet Ring Road, Gaurav Path, Pragati Nagar Road, K.K. Nagar Road'],
    ['Transit', 'Chanakyapuri Flyover & S.G. Highway'],
  ]],
  ['Banks & Daily Essentials', 'bag', [
    ['Banking & Post', 'State Bank of India, The Ahmedabad District Co-operative Bank, Abhyudaya Co-op Bank, Dena Bank, IDBI Bank ATM, Ghatlodia Post Office'],
  ]],
];

const NAV = [
  ['index.html', 'Home'],
  ['project.html', 'Project'],
  ['floor-plans.html', 'Floor Plans'],
  ['amenities.html', 'Amenities'],
  ['location.html', 'Location'],
  ['gallery.html', 'Gallery'],
  ['contact.html', 'Contact'],
];

/** Project facts table (project.html). */
const GLANCE = [
  ['Project', 'The Stories (26 Families · 26 Stories)'],
  ['Project By', DEVELOPER],
  ['RERA No.', RERA + ' (gujrera.gujarat.gov.in)'],
  ['Configuration', '3 BHK Palatial Living & 4 BHK Duplex Penthouse'],
  ['Total Inventory', '26 Exclusive Pure Residential Units'],
  ['Floor Density', 'Only 2 Exclusive Units Per Floor'],
  ['Lift Access', 'Personal Lift with Personal Foyer'],
  ['Car Parking', '2 Allotted Car Parkings per Residence'],
  ['Approach Road', '12.0 Mt. Wide T.R.P Road'],
  ['Site Address', ADDRESS],
];

/** Amenity rows (amenities.html): [anchor id, title, image, text, icon]. */
const AMENITIES = [
  ['personal-lift', 'Personal Lift & Personal Foyer', 'the-stories-living-room', 'Every residence enjoys a private lift opening into a personal 11\'-0" × 10\'-0" foyer, ensuring total privacy and exclusivity.', 'building'],
  ['ground-amenities', 'Indoor Games & Fitness Gym', 'the-stories-ground-floor-plan', 'Dedicated ground-floor Indoor Games lounge (32\'-0" × 24\'-8") and fully planned Gym space (32\'-0" × 24\'-8") for residents.', 'cue'],
  ['kitchen-concept', 'Separate L-Shape Kitchen Concept', 'the-stories-kitchen-living', 'Thoughtfully separated L-shape kitchen (10\'-0" × 13\'-0") with granite platform, SS sink, wash yard, and dedicated pooja space.', 'home'],
  ['balcony-views', 'Wide Balconies & Full-Height Glass', 'the-stories-balcony-view', 'Full-height glass windows and wide balconies (11\'-0" × 5\'-0") invite abundant natural daylight and fresh air into every home.', 'leaf'],
  ['master-suites', '3 Master Bedrooms & Walk-In Wardrobes', 'the-stories-master-bedroom', 'Generous bedrooms with dedicated wardrobe space, maximum walk-in comfort, and standing balconies in every bedroom.', 'users'],
  ['parking-power', '2 Allotted Parkings & Free Electricity', 'the-stories-exterior-day', 'Two allotted car parkings for every family plus lifetime free electricity as highlighted in the official brochure.', 'bolt'],
];

/** Home "Lifestyle & Spaces" tiles: [amenities.html anchor, image, alt, label]. */
const TILES = [
  ['ground-amenities', 'the-stories-exterior-day', 'The Stories residential facade and arrival', 'Pure Residence'],
  ['personal-lift', 'the-stories-living-room', 'Living room with personal foyer and pooja space', 'Personal Lift & Foyer'],
  ['kitchen-concept', 'the-stories-kitchen-living', 'L-shape separate kitchen concept and dining area', 'Separate Kitchen'],
  ['balcony-views', 'the-stories-balcony-view', 'Wide airy balcony overlooking green avenue', 'Wide Airy Balcony'],
];

/** Home gallery strip: [image, caption]. */
const STRIP = [
  ['the-stories-exterior-day', 'Daytime elevation'],
  ['the-stories-exterior-dusk', 'Evening architectural facade'],
  ['the-stories-living-room', 'Drawing room & pooja'],
  ['the-stories-kitchen-living', 'L-shape kitchen & living'],
  ['the-stories-master-bedroom', 'Master bedroom with standing balcony'],
];

/** Gallery page: [filter category, image, caption]. */
const GALLERY = [
  ['exterior', 'the-stories-exterior-day', 'Daytime Architectural Elevation'],
  ['exterior', 'the-stories-exterior-dusk', 'Evening Facade View'],
  ['exterior', 'the-stories-facade-luxury', 'Balcony & Brick Facade Detail'],
  ['interiors', 'the-stories-living-room', 'Living Room & Pooja Space'],
  ['interiors', 'the-stories-kitchen-living', 'L-Shape Kitchen & Dining'],
  ['interiors', 'the-stories-balcony-view', 'Wide Balcony Overlooking Avenue'],
  ['interiors', 'the-stories-master-bedroom', 'Master Bedroom with Standing Balcony'],
  ['plans', 'the-stories-ground-floor-plan', 'Ground Floor Plan'],
  ['plans', 'the-stories-typical-floor-plan', 'Typical Floor Plan (2 Units/Floor)'],
  ['plans', 'the-stories-3bhk-unit-plans', '3 BHK Palatial Unit Plans'],
  ['plans', 'the-stories-4bhk-duplex-plans', '4 BHK Duplex Penthouse Plans'],
  ['plans', 'the-stories-penthouse-lower-plan', 'Penthouse Lower Level Plan'],
  ['plans', 'the-stories-penthouse-upper-plan', 'Penthouse Upper Level Plan'],
  ['plans', 'the-stories-location-map', 'Naranpura Location Map'],
];
const GALLERY_FILTERS = [['all', 'All'], ['exterior', 'Exterior'], ['interiors', 'Interiors'], ['plans', 'Floor Plans & Map']];

/** Landmarks near the site: [place, distance label, bar width %] (home teaser uses the first five). */
const PROXIMITY = [
  ['Shree Natvar Pushti Sadan Haveli', 'Beside', 20],
  ['Veer Savarkar (Naranpura) Sports Complex', 'Walkable', 30],
  ['5 Temples & Jain Derasars', 'Vicinity', 40],
  ['132 Feet Ring Road & Gaurav Path', 'Minutes', 55],
  ['Tripada & Gyanjyot Schools', 'Nearby', 65],
  ['Chanakyapuri Flyover & S.G. Highway', 'Easy Access', 80],
];

/** Video walkthrough links: [url, title, link label]. */
const VIDEOS = {
  project: [PROJECT_VIDEO, 'The Stories Project Video', 'Watch Project Film'],
  sample: [SAMPLE_VIDEO, 'Sample House Video Tour', 'Watch Sample House Tour'],
};

module.exports = { HIGHLIGHTS, VALUE, SPECS, NEARBY, NAV, GLANCE, AMENITIES, TILES, STRIP, GALLERY, GALLERY_FILTERS, PROXIMITY, VIDEOS };
