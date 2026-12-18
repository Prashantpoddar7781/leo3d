export type PageId = 'home' | 'products' | 'behind-the-scenes' | 'about' | 'reviews';

export type ProductCategory = 'all' | 'fidgets' | 'planes' | 'games' | 'sculptures';

export interface FilamentColor {
  id: string;
  name: string;
  hex: string;
  accentHex: string;
}

export const FILAMENT_COLORS: FilamentColor[] = [
  { id: 'toy-red', name: 'Toy Brick Red', hex: '#EF4444', accentHex: '#2563EB' },
  { id: 'cobalt-blue', name: 'Cobalt Blue', hex: '#2563EB', accentHex: '#F59E0B' },
  { id: 'sunny-yellow', name: 'Sunny Yellow', hex: '#F59E0B', accentHex: '#EF4444' },
  { id: 'mint-green', name: 'Lime Mint', hex: '#10B981', accentHex: '#2563EB' },
  { id: 'silk-silver', name: 'Silk Silver', hex: '#CBD5E1', accentHex: '#0F172A' },
];

export interface ProductItem {
  id: string;
  title: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  priceLabel: string;
  printTime: string;
  partsCount: string;
  material: string;
  ageRange: string;
  shortDescription: string;
  story: string;
  imageUrl?: string;
  gallery?: string[];
  svgVariant?: 'skydart-plane' | 'turboprop-plane' | 'gear-cube' | 'flexi-rocket';
  defaultColorId: string;
  featured?: boolean;
  playableOnPage?: boolean;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'marble-run-deluxe',
    title: 'Motorized Chain-Lift Marble Run',
    category: 'games',
    categoryLabel: 'Games & Puzzles',
    priceLabel: '$38',
    printTime: '24 hrs print',
    partsCount: '18 snap-fit parts',
    material: 'Kid-Safe Multi-Color PLA',
    ageRange: 'Ages 6–14',
    shortDescription:
      'A colorful motorized chain-lift elevator that carries marbles up the tower, launches them down red S-curves, swirls them across a catch saucer, and drops them back into the gear loop.',
    story:
      'Inspired by amusement park coasters, Leo spent 3 weeks perfecting the yellow drive gear tolerance so marbles never jam on the lift.',
    imageUrl: '/assets/aistudio/unnamed__16__00e7a54b.png',
    defaultColorId: 'toy-red',
    featured: true,
    playableOnPage: true,
  },
  {
    id: 'voronoi-eagle',
    title: 'Voronoi Lattice Eagle Sculpture',
    category: 'sculptures',
    categoryLabel: 'Sculptures & Desk Art',
    priceLabel: '$29',
    printTime: '14 hrs print',
    partsCount: 'Single organic print',
    material: 'Silk Silver PLA',
    ageRange: 'Ages 8+',
    shortDescription:
      'An airy, lightweight soaring eagle perched on a twisted Voronoi branch. Looks like futuristic woven metal while weighing less than a baseball.',
    story:
      'Built to test how thin 3D-printed lattice struts can be without supports. Sunlight shines right through the wings on a desk or bookshelf.',
    imageUrl: '/assets/aistudio/106357_cbaa4b04.jpg',
    defaultColorId: 'silk-silver',
    featured: true,
  },
  {
    id: 'skydart-glider',
    title: 'SkyDart Snap-Fit Glider Plane',
    category: 'planes',
    categoryLabel: 'Planes & Flyers',
    priceLabel: '$16',
    printTime: '3.5 hrs print',
    partsCount: '5 snap-fit pieces',
    material: 'Lightweight Matte PLA',
    ageRange: 'Ages 5–13',
    shortDescription:
      'Sleek swept-wing stunt plane with snap-lock tail fins and a balanced nose cone designed for long indoor glides or desk display.',
    story:
      'Leo tested 9 different wing angles in his backyard before locking in the final dihedral curve that glides smoothly across a whole living room.',
    svgVariant: 'skydart-plane',
    defaultColorId: 'cobalt-blue',
    featured: true,
  },
  {
    id: 'turboprop-explorer',
    title: 'TurboProp Twin-Engine Plane',
    category: 'planes',
    categoryLabel: 'Planes & Flyers',
    priceLabel: '$22',
    printTime: '6 hrs print',
    partsCount: '9 moving parts',
    material: 'Tough Dual-Color PLA',
    ageRange: 'Ages 6–14',
    shortDescription:
      'Chunky cargo explorer plane with free-spinning twin propellers, rolling landing gear wheels, and a custom name slot on the fuselage.',
    story:
      'Designed so every wheel and propeller spins right off the build plate with zero glue required.',
    svgVariant: 'turboprop-plane',
    defaultColorId: 'sunny-yellow',
  },
  {
    id: 'pocket-gear-cube',
    title: 'Pocket Gear-Maze Fidget Cube',
    category: 'games',
    categoryLabel: 'Games & Puzzles',
    priceLabel: '$14',
    printTime: '4.5 hrs print',
    partsCount: 'Print-in-place gears',
    material: 'Smooth Silk & Matte PLA',
    ageRange: 'Ages 6+',
    shortDescription:
      'Turn one corner gear and all six interlocking faces spin together while guiding a captive bead around the recessed maze track.',
    story:
      'A backpack favorite at school—compact enough for one hand, loud-click free, and super satisfying to spin.',
    svgVariant: 'gear-cube',
    defaultColorId: 'mint-green',
  },
  {
    id: 'flexi-rocket-ship',
    title: 'Articulated Flexi Space Rocket',
    category: 'planes',
    categoryLabel: 'Planes & Flyers',
    priceLabel: '$18',
    printTime: '4 hrs print',
    partsCount: '7 bendable segments',
    material: 'Bright Multi-Tone PLA',
    ageRange: 'Ages 4–12',
    shortDescription:
      'Wiggly, poseable rocket ship with articulated booster rings and a removable nose capsule that doubles as a secret tiny treasure stash.',
    story:
      'Printed flat in one piece so the hidden chain links flex as soon as it cools on the magnetic bed.',
    svgVariant: 'flexi-rocket',
    defaultColorId: 'toy-red',
  },
  {
    id: 'oreo-ratchet-spinner',
    title: 'Oreo Ratchet Spinner',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$12',
    printTime: '2.5 hrs print',
    partsCount: '2 interlocking halves',
    material: 'Matte Black & White PLA',
    ageRange: 'Ages 6+',
    shortDescription:
      'Twist the two halves in opposite directions for a satisfying series of ratchet clicks.',
    story:
      'Printed in classic cookie black and cream white with an internal 3D-printed spring tooth ring for crisp, tactile clicks.',
    imageUrl: '/assets/products/01_Oreo_Single.jpg',
    gallery: ['/assets/products/01_Oreo_Single.jpg', '/assets/products/02_Oreo_Pair.jpg'],
    defaultColorId: 'silk-silver',
  },
  {
    id: 'articulated-pokeball-fidget',
    title: 'Articulated Poké Ball Fidget',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$15',
    printTime: '3.5 hrs print',
    partsCount: 'Print-in-place flex',
    material: 'Multi-Color Kid-Safe PLA',
    ageRange: 'Ages 6+',
    shortDescription:
      'A flexible Poké Ball with articulated sections that move up and down for satisfying fidgeting.',
    story:
      'Designed with nested concentric flex rings so it pops open and collapses smoothly right in your palm.',
    imageUrl: '/assets/products/03_Pokeballs_Open_and_Closed.jpg',
    gallery: [
      '/assets/products/03_Pokeballs_Open_and_Closed.jpg',
      '/assets/products/04_Pokeballs_Closed.jpg',
    ],
    defaultColorId: 'toy-red',
  },
  {
    id: 'articulated-octopus',
    title: 'Articulated Octopus',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$14',
    printTime: '4 hrs print',
    partsCount: '8 flexible tentacles',
    material: 'Smooth Matte PLA',
    ageRange: 'Ages 5+',
    shortDescription: 'A cute octopus with flexible, freely moving tentacles.',
    story:
      'Every tentacle is printed in one piece with hidden chain joints that wiggle across your desk or hand.',
    imageUrl: '/assets/products/05_Blue_Octopus.jpg',
    defaultColorId: 'cobalt-blue',
  },
  {
    id: 'sensory-infinity-cube',
    title: 'Sensory Infinity Cube',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$14',
    printTime: '4 hrs print',
    partsCount: '8 hinged blocks',
    material: 'Textured Kid-Safe PLA',
    ageRange: 'Ages 6+',
    shortDescription:
      'An endlessly foldable cube with different surface textures for a satisfying sensory experience.',
    story:
      'Each face features a unique geometric pattern—waves, ridges, dots, and ribs—connected by sturdy print-in-place hinges.',
    imageUrl: '/assets/products/06_Blue_Sensory_Infinity_Cube.jpg',
    gallery: [
      '/assets/products/06_Blue_Sensory_Infinity_Cube.jpg',
      '/assets/products/07_Red_and_Black_Sensory_Cubes.jpg',
    ],
    defaultColorId: 'cobalt-blue',
  },
  {
    id: 'custom-name-clicker-keychain',
    title: 'Custom Name Clicker Keychain',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$12',
    printTime: '2 hrs print',
    partsCount: 'Custom keys + switches',
    material: 'Dual-Color PLA + Switches',
    ageRange: 'Ages 6+',
    shortDescription:
      'A personalised keychain featuring your name on satisfying, clickable mechanical switches.',
    story:
      'Clips onto backpacks or pencil cases and uses real mechanical keyboard switches under custom 3D-printed letter caps.',
    imageUrl: '/assets/products/08_Custom_Name_Keychains.jpg',
    defaultColorId: 'toy-red',
  },
  {
    id: 'articulated-shark',
    title: 'Articulated Shark',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$15',
    printTime: '3.5 hrs print',
    partsCount: 'Flexi body segments',
    material: 'Silky & Matte PLA',
    ageRange: 'Ages 5+',
    shortDescription: 'A flexible shark with movable body segments and a wiggling tail.',
    story:
      'Swims smoothly in your hands thanks to precision-spaced hinge links from nose to tail fin.',
    imageUrl: '/assets/products/09_Articulated_Sharks.jpg',
    defaultColorId: 'cobalt-blue',
  },
  {
    id: 'gear-shifter-fidget',
    title: 'Gear Shifter Fidget',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$13',
    printTime: '3 hrs print',
    partsCount: 'H-gate + shift lever',
    material: 'Tough Matte PLA',
    ageRange: 'Ages 6+',
    shortDescription:
      'Enjoy the satisfying experience of shifting through gears, just like in a real car.',
    story:
      'Features a real 5-speed + reverse H-pattern gate with a smooth ball-joint stick that snaps into every gear.',
    imageUrl: '/assets/products/10_Gear_Shifter.jpg',
    defaultColorId: 'toy-red',
  },
  {
    id: 'spiral-twist-fidget',
    title: 'Spiral Twist Fidget',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$11',
    printTime: '2.5 hrs print',
    partsCount: '2 interlocking spirals',
    material: 'Two-Tone PLA',
    ageRange: 'Ages 6+',
    shortDescription:
      'Interlocking spiral pieces that smoothly twist and slide through each other.',
    story:
      'A mesmerizing optical illusion on your desk—the inner cone glides straight through the outer spiral with zero friction.',
    imageUrl: '/assets/products/11_Spiral_Fidget.jpg',
    defaultColorId: 'mint-green',
  },
  {
    id: 'twisty-star-fidget',
    title: 'Twisty Star Fidget',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$13',
    printTime: '3.5 hrs print',
    partsCount: 'Multi-layer star rings',
    material: 'Vibrant Multi-Color PLA',
    ageRange: 'Ages 6+',
    shortDescription:
      'A star-shaped fidget with multiple layers that twist and move to create satisfying patterns.',
    story:
      'Spin, tilt, and ripple the nested star rings to form endless geometric spirals and peaks.',
    imageUrl: '/assets/products/12_Twisty_Star.jpg',
    defaultColorId: 'sunny-yellow',
  },
  {
    id: 'expandable-wand',
    title: 'Expandable Wand',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$16',
    printTime: '4.5 hrs print',
    partsCount: 'Telescoping spiral core',
    material: 'Glossy & Matte PLA',
    ageRange: 'Ages 6+',
    shortDescription:
      'A fun, twist-designed wand that extends and collapses effortlessly.',
    story:
      'Flick or twist to telescope the nested spiral segments out to full length, then collapse it back into a pocket-sized handle.',
    imageUrl: '/assets/products/13_Blue_Wand.jpg',
    defaultColorId: 'cobalt-blue',
  },
  {
    id: 'classic-infinity-cube',
    title: 'Classic Infinity Cube',
    category: 'fidgets',
    categoryLabel: 'Fidgets & Toys',
    priceLabel: '$11',
    printTime: '3 hrs print',
    partsCount: '8 hinged blocks',
    material: 'Smooth Matte PLA',
    ageRange: 'Ages 5+',
    shortDescription: 'A simple, endlessly foldable cube for satisfying everyday fidgeting.',
    story:
      'Clean, rounded edges and quiet hinges make this Leo’s go-to pocket fidget for studying and travel.',
    imageUrl: '/assets/products/14_Plain_Infinity_Cube.jpg',
    defaultColorId: 'silk-silver',
  },
];

export interface ReviewItem {
  id: string;
  authorName: string;
  role: string;
  rating: number;
  productBought: string;
  date: string;
  quote: string;
}

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    authorName: 'Maya Patel',
    role: 'Mom of 9-year-old twins, Austin TX',
    rating: 5,
    productBought: 'Motorized Chain-Lift Marble Run',
    date: 'October 2026',
    quote:
      'Before this arrived, my boys spent every evening glued to tablets. Now they race colored marbles on Leo’s yellow-and-red gear lift for an hour after dinner and rebuild the tracks together.',
  },
  {
    id: 'rev-2',
    authorName: 'Ethan Brooks',
    role: 'Age 11, Young Maker & Collector',
    rating: 5,
    productBought: 'SkyDart Snap-Fit Glider Plane',
    date: 'September 2026',
    quote:
      'I picked cobalt blue wings with a yellow tail and Leo put my initials on the side. The snap-fit parts clicked right together in 30 seconds and it actually glides super straight.',
  },
  {
    id: 'rev-3',
    authorName: 'Mr. Daniel Morales',
    role: '5th Grade STEM Teacher, Oakridge Elementary',
    rating: 5,
    productBought: 'Voronoi Lattice Eagle Sculpture',
    date: 'August 2026',
    quote:
      'I bought the Voronoi Eagle for our classroom science shelf to show students what 14-year-old CAD engineering looks like. Twenty kids signed up for robotics club the very same week.',
  },
  {
    id: 'rev-4',
    authorName: 'Hannah Chen',
    role: 'Aunt & Birthday Gift Shopper, Seattle WA',
    rating: 5,
    productBought: 'TurboProp Twin-Engine Plane',
    date: 'November 2026',
    quote:
      'Ordered a custom yellow cargo plane for my nephew’s 8th birthday. The propellers spin smoothly, the plastic edges are totally clean, and the custom gift card made his whole party.',
  },
];

export interface BehindTheScenesReel {
  id: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  totalSeconds: number;
  layerCount: number;
  nozzleTemp: string;
  filamentUsed: string;
  variant: 'marble-printer' | 'plane-cad' | 'eagle-slicer';
  caption: string;
}

export const BTS_REELS: BehindTheScenesReel[] = [
  {
    id: 'reel-marble',
    title: 'Printing the Red & Blue Marble Run',
    subtitle: '24-Hour Timelapse · Multi-Color PLA',
    durationLabel: '0:18',
    totalSeconds: 18,
    layerCount: 320,
    nozzleTemp: '210°C',
    filamentUsed: '385g PLA',
    variant: 'marble-printer',
    caption:
      'Watch the hot-end trace the spiral red catch saucer and interlock the white elevator teeth layer by layer.',
  },
  {
    id: 'reel-plane',
    title: 'Designing SkyDart Plane in 3D CAD',
    subtitle: 'Sketch to Snap-Fit Wings · Airflow Check',
    durationLabel: '0:15',
    totalSeconds: 15,
    layerCount: 140,
    nozzleTemp: '205°C',
    filamentUsed: '72g PLA',
    variant: 'plane-cad',
    caption:
      'From rough wing wireframe to balanced center-of-gravity ribs and snap-fit tail locks ready for the slicer.',
  },
  {
    id: 'reel-eagle',
    title: 'Slicing the Voronoi Lattice Eagle',
    subtitle: 'Support-Free Organic Mesh · Silk Silver',
    durationLabel: '0:16',
    totalSeconds: 16,
    layerCount: 280,
    nozzleTemp: '215°C',
    filamentUsed: '118g Silk PLA',
    variant: 'eagle-slicer',
    caption:
      'See how diagonal lattice branches weave together upward at 45-degree angles so the wings print cleanly without scaffolding.',
  },
];
