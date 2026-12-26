import {
  EstimateRequest,
  EstimateResponse,
  MaterialSample,
  Project,
  RoomCategory,
  SiteSummary,
  Testimonial
} from '../models/interior.models';

const PRICE_NOTE = 'Price varies with site measurements';

export const STATIC_CATEGORIES: RoomCategory[] = [
  {
    id: 1,
    key: 'kitchen',
    name: 'PVC & uPVC Modular Kitchens',
    tagline: '100% Waterproof & Termite-Proof',
    description:
      'L-shaped, U-shaped, parallel & island modular kitchens crafted exclusively in durable PVC & uPVC boards with soft-close hardware.',
    imageUrl: 'images/kitchen-u-shape.jpg',
    startingPriceInr: 0,
    priceUnit: PRICE_NOTE,
    designCount: 28,
    displayOrder: 1
  },
  {
    id: 2,
    key: 'living',
    name: 'Living & PVC TV Units',
    tagline: 'Fluted Panels & Statement Walls',
    description:
      'Backlit UV marble-finish PVC TV consoles, fluted PVC louver walls & moisture-proof ceiling designs.',
    imageUrl: 'images/hero-living.jpg',
    startingPriceInr: 0,
    priceUnit: PRICE_NOTE,
    designCount: 34,
    displayOrder: 2
  },
  {
    id: 3,
    key: 'bedroom',
    name: 'Master Bedrooms',
    tagline: 'Zero-Dampness Smart Interiors',
    description:
      'Custom PVC & uPVC bedroom furniture, storage beds, headboards & wall paneling built to last.',
    imageUrl: 'images/hero-bedroom.jpg',
    startingPriceInr: 0,
    priceUnit: PRICE_NOTE,
    designCount: 26,
    displayOrder: 3
  },
  {
    id: 4,
    key: 'wardrobe',
    name: 'PVC & uPVC Wardrobes',
    tagline: 'Rust-Free Sliding & Loft Storage',
    description:
      'Floor-to-ceiling sliding and hinged uPVC wardrobes resistant to moisture, swelling, and termites.',
    imageUrl: 'images/wardrobe-sliding.jpg',
    startingPriceInr: 0,
    priceUnit: PRICE_NOTE,
    designCount: 31,
    displayOrder: 4
  },
  {
    id: 5,
    key: 'dining',
    name: 'Dining & Crockery Units',
    tagline: 'Washable & Low Maintenance',
    description:
      'Glass-front uPVC crockery showcases & display consoles designed for effortless everyday cleaning.',
    imageUrl: 'images/dining-unit.jpg',
    startingPriceInr: 0,
    priceUnit: PRICE_NOTE,
    designCount: 18,
    displayOrder: 5
  },
  {
    id: 6,
    key: 'study',
    name: 'Kids & Window Study',
    tagline: 'Durable Space-Saving Corners',
    description:
      'Custom PVC window seats with storage drawers, study desks, wall shelves & cozy kids setups.',
    imageUrl: 'images/window-study.jpg',
    startingPriceInr: 0,
    priceUnit: PRICE_NOTE,
    designCount: 16,
    displayOrder: 6
  }
];

export const STATIC_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Royal Navy & Oak PVC L-Shaped Kitchen',
    slug: 'royal-navy-oak-kitchen',
    category: 'kitchen',
    style: 'uPVC Modern Luxury',
    location: 'Mango, Jamshedpur',
    areaSqft: 145,
    durationWeeks: 5,
    priceRangeLabel: PRICE_NOTE,
    startingPriceInr: 0,
    imageUrl: 'images/hero-kitchen.jpg',
    summary:
      'A bespoke L-shaped modular kitchen crafted exclusively with rigid PVC foam boards and matte uPVC shutters in deep navy and warm wood-grain finish—100% waterproof and termite-proof.',
    materials: 'Rigid PVC Foam Board, Matte uPVC Shutters, UV Marble Sheet, Soft-Close Hardware',
    highlights:
      '100% waterproof & zero-swelling PVC carcass|Termite-proof matte uPVC lower shutters|Warm 3000K under-cabinet LED profile|Easy-wipe stain-resistant backsplash',
    featured: true
  },
  {
    id: 2,
    title: 'Fluted PVC Grand Living Room',
    slug: 'fluted-walnut-living-room',
    category: 'living',
    style: 'PVC Contemporary',
    location: 'Bistupur, Jamshedpur',
    areaSqft: 320,
    durationWeeks: 6,
    priceRangeLabel: PRICE_NOTE,
    startingPriceInr: 0,
    imageUrl: 'images/hero-living.jpg',
    summary:
      'Architectural living room featuring full-height fluted PVC wall louvers, a backlit UV marble-finish PVC TV console, and moisture-proof PVC false ceiling panels.',
    materials: 'Fluted PVC Louver Panels, Rigid PVC Board, UV Marble PVC Sheet, PVC Ceiling Panels',
    highlights:
      'Floating PVC TV console with concealed wiring|Damp-proof & termite-proof wall cladding|Layered cove & spotlight ceiling plan|Zero repainting low-maintenance finish',
    featured: true
  },
  {
    id: 3,
    title: 'Serene Slate uPVC Master Suite',
    slug: 'serene-slate-master-suite',
    category: 'bedroom',
    style: 'uPVC Minimal Luxury',
    location: 'Kadma, Jamshedpur',
    areaSqft: 210,
    durationWeeks: 5,
    priceRangeLabel: PRICE_NOTE,
    startingPriceInr: 0,
    imageUrl: 'images/hero-bedroom.jpg',
    summary:
      'A tranquil bedroom crafted using high-density uPVC panels, wood-texture PVC wall slats, and floor-to-ceiling sliding uPVC wardrobe shutters built for zero dampness.',
    materials: 'uPVC Profile System, Wood-Grain PVC Paneling, Tinted Glass, Rigid PVC Core',
    highlights:
      'Floor-to-ceiling sliding uPVC wardrobe with loft|Moisture-resistant wall slat headboard|Custom PVC storage bed framing|Minimal floating uPVC vanity nook',
    featured: true
  },
  {
    id: 4,
    title: 'Champagne & Teal uPVC U-Shaped Kitchen',
    slug: 'champagne-teal-u-kitchen',
    category: 'kitchen',
    style: 'uPVC Contemporary',
    location: 'Zakir Nagar, Jamshedpur',
    areaSqft: 160,
    durationWeeks: 5,
    priceRangeLabel: PRICE_NOTE,
    startingPriceInr: 0,
    imageUrl: 'images/kitchen-u-shape.jpg',
    summary:
      'Engineered for heavy daily Indian cooking with waterproof PVC base cabinets, glossy easy-wipe uPVC shutters, tall appliance tower, and deep stainless pull-outs.',
    materials: 'Heavy-Duty PVC Board, High-Gloss uPVC Shutters, SS 304 Baskets, Soft-Close Channels',
    highlights:
      'Built-in oven & microwave PVC tall unit|Chimney & hob aligned layout|100% washable oil-resistant shutters|Rust-free & termite-proof inner carcass',
    featured: true
  },
  {
    id: 5,
    title: 'Bronze Glass uPVC Sliding Wardrobe',
    slug: 'bronze-glass-wardrobe',
    category: 'wardrobe',
    style: 'uPVC Boutique',
    location: 'Sonari, Jamshedpur',
    areaSqft: 110,
    durationWeeks: 4,
    priceRangeLabel: PRICE_NOTE,
    startingPriceInr: 0,
    imageUrl: 'images/wardrobe-sliding.jpg',
    summary:
      'Sleek sliding wardrobe fabricated with reinforced uPVC framing, bronze-tinted glass inserts, rigid PVC internal shelves, and smooth LED-lit hanging bays.',
    materials: 'Reinforced uPVC Frame, Rigid PVC Shelves, Bronze Tinted Glass, Brushed Edge Pulls',
    highlights:
      'Motion-sensor internal LED strips|100% damp-proof wall-facing carcass|Dedicated hanging & organizer bays|Full-height seamless uPVC loft doors',
    featured: true
  },
  {
    id: 6,
    title: 'Lit uPVC Crockery & Dining Wall',
    slug: 'marble-dining-crockery',
    category: 'dining',
    style: 'PVC Classic Modern',
    location: 'Sakchi, Jamshedpur',
    areaSqft: 185,
    durationWeeks: 4,
    priceRangeLabel: PRICE_NOTE,
    startingPriceInr: 0,
    imageUrl: 'images/dining-unit.jpg',
    summary:
      'An inviting dining enclave highlighted by a custom PVC & uPVC fluted-glass crockery showcase with warm internal LED shelving and wipe-clean serving drawers.',
    materials: 'uPVC Glass-Shutter Profile, Rigid PVC Foam Board, Fluted Glass, Matte PVC Finish',
    highlights:
      'Backlit fluted-glass crockery showcase|Concealed PVC serving console drawers|Moisture-safe & easy to sanitize|Zero warping in humid weather',
    featured: true
  },
  {
    id: 7,
    title: 'Fluted PVC TV Entertainment Wall',
    slug: 'walnut-tv-unit',
    category: 'living',
    style: 'PVC Minimalist',
    location: 'Mango, Jamshedpur',
    areaSqft: 130,
    durationWeeks: 3,
    priceRangeLabel: PRICE_NOTE,
    startingPriceInr: 0,
    imageUrl: 'images/tv-unit.jpg',
    summary:
      'A crisp architectural TV wall combining matte-taupe PVC storage drawers with vertical fluted PVC louvers, backlit UV marble sheet, and clean concealed routing.',
    materials: 'Rigid PVC Board, Fluted PVC Louvers, UV Marble PVC Sheet, LED Strip Profile',
    highlights:
      'Zero visible cables or set-top clutter|Push-to-open matte PVC drawers|Soft backlight reduces screen glare|Termite-proof long-life wall finish',
    featured: false
  },
  {
    id: 8,
    title: 'Smart uPVC Kids Study & Storage Room',
    slug: 'smart-kids-study-bedroom',
    category: 'study',
    style: 'PVC Space-Saving',
    location: 'Adityapur, Jamshedpur',
    areaSqft: 155,
    durationWeeks: 4,
    priceRangeLabel: PRICE_NOTE,
    startingPriceInr: 0,
    imageUrl: 'images/kids-bedroom.jpg',
    summary:
      'Thoughtfully designed kids room built with safe, smooth-edged PVC & uPVC study desk, floating PVC bookshelves, soft sage finishes, and a compact storage bed.',
    materials: 'Lead-Free PVC Foam Board, Matte uPVC Finish, Rounded Edge Trim, Soft-Close Hinges',
    highlights:
      'Easy-wipe study counter for daily use|Under-bed waterproof storage drawers|Child-safe rounded PVC cabinet edges|Calm sage & wood-grain PVC tones',
    featured: false
  },
  {
    id: 9,
    title: 'Built-In PVC Window Seat & Bookshelf',
    slug: 'window-seat-bookshelf',
    category: 'study',
    style: 'PVC Custom Craft',
    location: 'Old Purulia Road, Jamshedpur',
    areaSqft: 65,
    durationWeeks: 3,
    priceRangeLabel: PRICE_NOTE,
    startingPriceInr: 0,
    imageUrl: 'images/window-study.jpg',
    summary:
      'A signature ADAL Housing Solutions piece converting a bedroom window corner into a weather-resistant PVC & uPVC reading lounge with deep storage drawers and wall shelves.',
    materials: 'Rigid PVC Board, uPVC Exterior-Grade Trim, Wood-Grain PVC Finish, Concealed Hinges',
    highlights:
      '100% safe against window seepage & damp|Custom-fitted deep PVC drawer base|Tall backlit PVC book shelving columns|Clean flush finish tailored to site',
    featured: false
  }
];

export const STATIC_MATERIALS: MaterialSample[] = [
  {
    id: 1,
    name: 'Obsidian Navy uPVC Matte',
    category: 'uPVC Shutters',
    finishType: 'Smooth Anti-Fingerprint',
    durabilityNote: '100% waterproof & termite-proof',
    swatchHex: '#102030',
    accentHex: '#C89B3C',
    description:
      'Signature deep navy uPVC shutter profile—ideal for modern modular kitchens, lower cabinets & statement TV units.'
  },
  {
    id: 2,
    name: 'Rigid PVC Foam Board',
    category: 'Modular Carcass',
    finishType: 'High-Density Solid Core',
    durabilityNote: 'Zero swelling & zero dampness',
    swatchHex: '#D8D4CC',
    accentHex: '#8C857B',
    description:
      'Heavy-duty rigid PVC board engineered for kitchen cabinets, wardrobes, and humid areas with zero rot or termites.'
  },
  {
    id: 3,
    name: 'Fluted PVC Wood-Grain Louver',
    category: 'Wall & Ceiling Panels',
    finishType: '3D Vertical Slat Texture',
    durabilityNote: 'Zero painting & fire-retardant',
    swatchHex: '#6E4B32',
    accentHex: '#3D2719',
    description:
      'Rich wood-look fluted PVC panels delivering warm architectural depth for living rooms, TV walls & headboards.'
  },
  {
    id: 4,
    name: 'Calacatta UV Marble PVC Sheet',
    category: 'TV & Kitchen Walls',
    finishType: 'High-Gloss Seamless Sheet',
    durabilityNote: 'Stain & moisture resistant',
    swatchHex: '#F1EFEA',
    accentHex: '#B8B2A6',
    description:
      'Stone-inspired glossy UV-coated PVC sheet perfect for backlit entertainment walls and seamless kitchen backsplashes.'
  },
  {
    id: 5,
    name: 'Warm Taupe uPVC Profile',
    category: 'Wardrobes & Crockery',
    finishType: 'Reinforced Hollow/Solid',
    durabilityNote: 'Rust-free & warp-free seal',
    swatchHex: '#B8A99A',
    accentHex: '#6D6257',
    description:
      'Neutral uPVC framing and matte shutters crafted for smooth sliding wardrobes and glass-front crockery showcases.'
  },
  {
    id: 6,
    name: 'Sage Mist Soft-Matte PVC',
    category: 'Kids & Study Units',
    finishType: 'Low-Maintenance Wipe-Clean',
    durabilityNote: 'Child-safe rounded-edge finish',
    swatchHex: '#8FA395',
    accentHex: '#5C6F62',
    description:
      'Fresh, gentle PVC finish ideal for contemporary study desks, wall shelves, and moisture-safe kids bedrooms.'
  }
];

export const STATIC_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    clientName: 'Farhan Ahmad',
    neighborhood: 'Zakir Nagar, Mango',
    homeType: '3 BHK Home',
    rating: 5,
    quote:
      'We visited their showroom opposite Madina Garden and loved the waterproof PVC & uPVC finish quality. Our modular kitchen and wardrobes finished right on schedule.',
    projectType: 'PVC Modular Kitchen & Wardrobes'
  },
  {
    id: 2,
    clientName: 'Priya & Rohit Verma',
    neighborhood: 'Bistupur',
    homeType: '2 BHK Apartment',
    rating: 5,
    quote:
      'No dampness or termite worries at all! The fluted PVC TV wall and uPVC ceiling look super premium and stay clean with just a wipe.',
    projectType: 'PVC Full Home Interiors'
  },
  {
    id: 3,
    clientName: 'Nusrat Jahan',
    neighborhood: 'Old Purulia Road',
    homeType: '3 BHK Residence',
    rating: 5,
    quote:
      'Their custom PVC window seat and bookshelf unit handled our sunlit humid corner brilliantly. Solid finishing and smooth soft-close hardware.',
    projectType: 'uPVC Bedroom & Storage'
  },
  {
    id: 4,
    clientName: 'Sandeep Tiwari',
    neighborhood: 'Kadma',
    homeType: '2 BHK Flat',
    rating: 5,
    quote:
      'Great experience comparing PVC wall panels, uPVC shutters, and colors side by side at the showroom before site measurement.',
    projectType: 'uPVC Modular Kitchen'
  }
];

export const STATIC_SUMMARY: SiteSummary = {
  portfolioProjects: STATIC_PROJECTS.length,
  roomCategories: STATIC_CATEGORIES.length,
  happyReviews: STATIC_TESTIMONIALS.length,
  warrantyLabel: '10-Year',
  deliveryTimeline: '45 Days',
  consultationFee: 'FREE'
};

const ROOM_META: Record<string, { label: string; note: string; weeks: number }> = {
  kitchen: { label: 'PVC & uPVC Modular Kitchen', note: '100% waterproof rigid PVC carcass, uPVC shutters & soft-close channels', weeks: 3 },
  wardrobes: { label: 'PVC & uPVC Wardrobes', note: 'Floor-to-ceiling damp-proof sliding or hinged loft storage', weeks: 2 },
  'tv-unit': { label: 'Living Room & PVC TV Unit', note: 'Fluted PVC louvers, UV marble-finish sheet & concealed wiring', weeks: 2 },
  bedroom: { label: 'Master Bedroom PVC/uPVC Suite', note: 'Moisture-proof storage bed, headboard panels & vanity unit', weeks: 2 },
  dining: { label: 'Dining & uPVC Crockery Unit', note: 'Glass-front uPVC display showcase & wipe-clean console', weeks: 2 },
  ceiling: { label: 'PVC False Ceiling & Lighting', note: 'Waterproof interlocking PVC ceiling panels & warm cove lights', weeks: 2 },
  'kids-study': { label: 'Kids Room / PVC Study Unit', note: 'Lead-free smooth-edge PVC desk, shelves & storage corner', weeks: 2 }
};

const TIER_META: Record<string, { label: string; extraWeeks: number }> = {
  essential: { label: 'Rigid PVC Standard Series', extraWeeks: 0 },
  premium: { label: 'uPVC Matte / High-Gloss Series', extraWeeks: 1 },
  signature: { label: 'Designer Fluted PVC & UV Marble', extraWeeks: 2 }
};

export function computeLocalScopePlan(req: EstimateRequest): EstimateResponse {
  const tier = TIER_META[req.finishTier] || TIER_META['premium'];
  const uniqueRooms = Array.from(new Set(req.rooms));
  let maxWeeks = 3;

  const lineItems = uniqueRooms
    .map((key) => {
      const meta = ROOM_META[key];
      if (!meta) return null;
      maxWeeks = Math.max(maxWeeks, meta.weeks);
      return { key, label: meta.label, note: meta.note, minInr: 0, maxInr: 0 };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (lineItems.length === 0) {
    const fallback = ROOM_META['kitchen'];
    lineItems.push({ key: 'kitchen', label: fallback.label, note: fallback.note, minInr: 0, maxInr: 0 });
  }

  const estimatedWeeks = Math.min(12, Math.max(3, maxWeeks + (lineItems.length > 3 ? 2 : 1) + tier.extraWeeks));

  return {
    homeType: req.homeType || '2 BHK',
    finishTier: req.finishTier,
    finishLabel: tier.label,
    minTotalInr: 0,
    maxTotalInr: 0,
    formattedRange: PRICE_NOTE,
    estimatedWeeks,
    lineItems,
    disclaimer:
      'We work exclusively with waterproof, termite-proof PVC & uPVC materials. Final price varies with site measurements—book a free visit for an exact quote.'
  };
}
