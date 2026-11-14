export const COMPANY_INFO = {
  name: 'Sri Raghavendra Products',
  brandNames: 'Sri Raghavendra Products',
  tagline: 'Freshness for every home',
  phones: ['+91 86680 07485', '+91 94422 46890'],
  whatsapp: '918668007485',
  email: 'sriraghavendraproducts25@gmail.com',
  address: '86/5, Iyyanar Koil Complex, R S No, 4th Main Rd, Sellampappu Nagar, Reddiarpalayam, Puducherry - 605010',
  about: 'Raghavendra Products, established in 1995, is a proprietorship concern and trusted cleaning products manufacturer and supplier in Puducherry. We manufacture and supply high-quality household cleaning solutions, including floor cleaners, dish wash liquids, detergents, fabric conditioners, and more. With a focus on quality, affordability, and reliable supply, we serve homes, businesses, retailers, and bulk customers.',
  seoKeywords: [
    'Household cleaning products',
    'Home cleaning products manufacturer',
    'Home cleaning products supplier',
    'Home cleaning products',
    'Cleaning solutions',
    'Household cleaning solutions',
    'Home cleaning products company',
    'Cleaning products in Puducherry',
    'Home cleaning products manufacturer in Puducherry',
    'Floor cleaner in Puducherry',
    'Cleaning products supplier in Puducherry',
    'Wholesale cleaning products in Puducherry',
    'Floor cleaner supplier in Puducherry',
    'Detergent liquid supplier in Puducherry'
  ]
};

export const PRODUCT_CATEGORIES = [
  { id: 'all', name: 'All Products', icon: 'Sparkles' },
  { id: 'floor', name: 'Floor Cleaners', icon: 'Layers' },
  { id: 'dishwash', name: 'Dish Wash Liquids', icon: 'Utensils' },
  { id: 'detergent', name: 'Detergent Liquids', icon: 'Shirt' },
  { id: 'conditioner', name: 'Fabric Conditioners', icon: 'Wind' },
  { id: 'toilet', name: 'Toilet Cleaners', icon: 'ShieldCheck' },
  { id: 'bathroom', name: 'Bathroom Cleaners', icon: 'ShowerHead' },
  { id: 'glass', name: 'Glass Cleaners', icon: 'Sun' },
  { id: 'soapoil', name: 'Soap Oil', icon: 'Droplets' },
  { id: 'multipurpose', name: 'Multipurpose Cleaners', icon: 'Box' },
  { id: 'other', name: 'Other Products', icon: 'Factory' }
];

export const PRODUCTS = [
  // --- FLOOR CLEANERS ---
  {
    id: 'srp-black-floor-cleaner',
    name: 'ESSAR Black Floor Cleaner (Black Cleaning Fluid)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Heavy Duty Disinfectant Black Cleaning Fluid for Deep Floor Hygiene',
    description: 'Specially formulated ESSAR Black Cleaning Fluid for heavy-duty floor washing, drains, corridors, and outdoor surfaces. Strong disinfectant action eliminates germs, pests, and bad odors.',
    image: '/images/black_floor_cleaner_essar.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Pine Disinfectant'],
    keyFeatures: [
      'Heavy-duty cleaning and disinfectant power',
      'Eliminates foul odors, drain smells, and insect pests',
      'Ideal for heavy floor scrubbing, corridors, and outdoor areas',
      'High-potency concentrated formulation'
    ],
    benefits: [
      'Maximum disinfection for commercial and residential floors',
      'Direct factory rates from manufacturer in Puducherry',
      'Economical dilution for large surface areas'
    ],
    usageInstructions: 'Take 30ml in 1 litre of water. Mop or scrub surface thoroughly. No rinsing needed.',
    applications: ['Tiled Floors', 'Corridors', 'Porches', 'Outdoor Patios', 'Drains'],
    safetyInfo: 'Keep out of reach of children. Store in a cool dry place.',
    recommendedFor: 'floor',
    badge: 'Heavy Duty'
  },
  {
    id: 'srp-herbal-floor-cleaner-white',
    name: 'ESSAR Herbal Floor Cleaner (White - Jasmine)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Biodegradable Herbal Floor Wash with Fresh Jasmine Fragrance',
    description: 'Specially formulated biodegradable herbal floor cleaner enriched with natural jasmine extracts. Cleans marble, granite, ceramic, and vitrified tiles with long-lasting freshness without sticky residue.',
    image: '/images/herbal_floor_cleaner_white.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Jasmine Fresh'],
    keyFeatures: [
      'Biodegradable herbal formula safe for family and pets',
      'Leaves sparkling streak-free shine on marble & tiles',
      'Infuses living spaces with fresh jasmine scent',
      'pH-neutral and non-corrosive'
    ],
    benefits: [
      'Top choice for herbal floor cleaner in Puducherry',
      'Protects natural shine of expensive flooring',
      'Direct factory rates from manufacturer'
    ],
    usageInstructions: 'Mix 1 capful (15ml) in half a bucket of water (approx 4 litres). Mop gently. No need to rinse.',
    applications: ['Marble', 'Granite', 'Ceramic Tiles', 'Vitrified Tiles', 'Mosaic'],
    safetyInfo: 'Keep out of reach of children. In case of eye contact, rinse thoroughly with clean water.',
    recommendedFor: 'floor',
    badge: 'Bestseller'
  },
  {
    id: 'srp-herbal-floor-cleaner-rose',
    name: 'ESSAR Herbal Floor Cleaner (Rose)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Biodegradable Herbal Floor Cleaner with Soothing Rose Fragrance',
    description: 'Natural herbal floor cleaner formulated with soothing rose fragrance. Effortlessly removes dirt, footprints, and stains while filling your home with sweet floral aroma.',
    image: '/images/herbal_floor_cleaner_rose.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Rose Fragrance'],
    keyFeatures: [
      'Natural rose aroma for an uplifting home environment',
      'Biodegradable and eco-friendly composition',
      'Rapid dirt-lifting and streak-free finish',
      'Suitable for all washable floor types'
    ],
    benefits: [
      'Long-lasting soothing rose aroma',
      'Quick drying action with zero tackiness',
      'Affordable bulk supply available in 5L and 20L'
    ],
    usageInstructions: 'Mix 1 capful (15ml) in 4 litres of water. Mop surface evenly.',
    applications: ['Marble', 'Granite', 'Vitrified Tiles', 'Kitchen Floors'],
    safetyInfo: 'Keep out of reach of children.',
    recommendedFor: 'floor',
    badge: 'Popular'
  },
  {
    id: 'srp-herbal-floor-cleaner-lavender',
    name: 'ESSAR Herbal Floor Cleaner (Lavender)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Biodegradable Herbal Floor Cleaner with Calming Lavender Fragrance',
    description: 'Premium lavender-scented herbal floor wash that cleans, deodorizes, and repels insects naturally. Perfect for daily mopping across all residential and commercial flooring surfaces.',
    image: '/images/herbal_floor_cleaner_lavender.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Lavender Relax'],
    keyFeatures: [
      'Calming lavender botanical fragrance',
      'Biodegradable herbal formulation',
      'Effectively lifts grease, grime, and mud marks',
      'Gentle on hands and floor sealants'
    ],
    benefits: [
      'Creates a relaxing, fresh ambiance at home',
      '99.9% hygiene and surface care',
      'Trusted cleaning solutions in Puducherry'
    ],
    usageInstructions: 'Add 1 capful to 4 litres of water. Mop gently.',
    applications: ['Bedrooms', 'Living Areas', 'Halls', 'Offices', 'Tiles'],
    safetyInfo: 'Store in a cool dry place.',
    recommendedFor: 'floor',
    badge: 'Herbal Care'
  },
  {
    id: 'srp-herbal-floor-cleaner-sandal',
    name: 'ESSAR Herbal Floor Cleaner (Sandal)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Biodegradable Herbal Floor Cleaner with Pure Sandal Aroma',
    description: 'Biodegradable herbal floor cleaner infused with calming sandalwood fragrance. Leaves floors gleaming and fills the house with a traditional soothing temple-like aroma.',
    image: '/images/herbal_floor_cleaner_sandal.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Sandalwood Bliss'],
    keyFeatures: [
      'Pure sandalwood soothing fragrance',
      'Biodegradable eco-friendly formula',
      'Lifts dirt and footprints without sticky film',
      'Safe for tiles, granite, and polished marble'
    ],
    benefits: [
      'Serene, auspicious aroma throughout the home',
      'Gentle on surfaces, tough on stains',
      'Direct factory rates from Puducherry supplier'
    ],
    usageInstructions: 'Dilute 15ml in 4 litres of water. Mop evenly.',
    applications: ['Living Rooms', 'Puja Rooms', 'Halls', 'Tiles', 'Marble'],
    safetyInfo: 'Keep container upright in a cool place.',
    recommendedFor: 'floor',
    badge: 'Herbal Aroma'
  },
  {
    id: 'srp-herbal-floor-cleaner-lemongrass',
    name: 'ESSAR Herbal Floor Cleaner (Lemongrass Oil)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Biodegradable Floor Cleaner with Natural Lemongrass Oil Insect Repellent',
    description: 'Herbal floor cleaner formulated with pure lemongrass essential oil. Cleans marble, granite, and tiles while naturally repelling flies, mosquitoes, and insects with refreshing citrus aroma.',
    image: '/images/herbal_floor_cleaner_lemongrass.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Natural Lemongrass'],
    keyFeatures: [
      'Enriched with real lemongrass essential oil',
      'Natural fly and mosquito repellent properties',
      'Sparkling clean surface with zero residue',
      'Crisp, energizing citrus herbal fragrance'
    ],
    benefits: [
      'Keeps pests and flies away naturally',
      'Ideal for dining areas, kitchens, and patios',
      'Eco-friendly and biodegradable'
    ],
    usageInstructions: 'Mix 1 capful in 4 litres of water. Mop floors daily for insect-free freshness.',
    applications: ['Dining Rooms', 'Kitchens', 'Living Areas', 'Verandas', 'Offices'],
    safetyInfo: 'Avoid contact with eyes. Store in a cool place.',
    recommendedFor: 'floor',
    badge: 'Insect Repellent'
  },
  {
    id: 'srp-white-cleaning-fluid',
    name: 'ESSAR White Cleaning Fluid (White Phenyl / All Fresh)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Made with Natural Essential Oils for Sparkling White Disinfection',
    description: 'Concentrated ESSAR white cleaning fluid enriched with natural essential pine oils. Produces rich milky cleaning emulsion in water for spotless, fresh, and germ-free floors.',
    image: '/images/essar_white_cleaning_fluid.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Natural Pine Oil'],
    keyFeatures: [
      'Enriched with pure natural essential pine oils',
      'Creates thick milky white emulsion in water',
      'Strong deodorizing and germicidal action',
      'Trusted household formula since 1995'
    ],
    benefits: [
      'Proven hygiene for homes, hospitals, and offices',
      'Lasting pine aroma and insect deterrent',
      'Direct manufacturer pricing in Puducherry'
    ],
    usageInstructions: 'Dilute 10-15ml in a bucket of water until it turns milky white. Mop floors thoroughly.',
    applications: ['Restroom Floors', 'Hospital Wards', 'Tile Floors', 'Offices', 'Hostels'],
    safetyInfo: 'For floor mopping only. Keep out of reach of children.',
    recommendedFor: 'floor',
    badge: 'Essential Oils'
  },
  {
    id: 'srp-blu-magic-green',
    name: 'BLU Magic 10X Floor Cleaner (Pine Green)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: '10X Cleaning Power & 99.9% Germ Protection',
    description: 'High-potency BLU Magic floor cleaner manufactured by Sri Raghavendra Products. Features a specialized precision dispensing neck, delivering 10X cleaning power on tough grime and germs.',
    image: '/images/blu_magic_floor_cleaner_green.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Mountain Pine'],
    keyFeatures: [
      '10X concentrated cleaning power against grease and grime',
      'Kills 99.9% bacteria and odor-causing microbes',
      'Convenient curved pour spout bottle design',
      'Radiant shine on all floor types'
    ],
    benefits: [
      'Superior stain removal with minimal effort',
      'Long-lasting mountain pine aroma',
      'Manufactured locally in Reddiarpalayam, Puducherry'
    ],
    usageInstructions: 'Add 1 capful to half a bucket of water. For tough stains, squirt directly and scrub.',
    applications: ['Kitchen Floors', 'Hallways', 'Commercial Spaces', 'Bathrooms'],
    safetyInfo: 'Keep tightly capped. Store away from direct sunlight.',
    recommendedFor: 'floor',
    badge: '10X Power'
  },
  {
    id: 'srp-blu-magic-yellow',
    name: 'BLU Magic 10X Floor Cleaner (Citrus Yellow)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: '10X Deep Cleaning Formula with Sparkling Citrus Action',
    description: 'BLU Magic Citrus Yellow floor cleaner with 10X action that dissolves stubborn floor grease, oily residues, and dirt while leaving a brilliant sparkle and fresh citrus aroma.',
    image: '/images/blu_magic_floor_cleaner_yellow.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Citrus Sunshine'],
    keyFeatures: [
      '10X active dirt dissolving formula',
      'Bright citrus freshness that lasts all day',
      'Anti-grease technology for kitchen and dining floors',
      'Precision pour bottle prevents spills'
    ],
    benefits: [
      'Removes oily kitchen footprints effortlessly',
      'Leaves a glossy, non-slip tile finish',
      'Wholesale bulk supply available across Puducherry'
    ],
    usageInstructions: 'Mix 1 cap in 4 litres of water. Mop gently for streak-free shine.',
    applications: ['Dining Rooms', 'Kitchen Tiles', 'Living Areas', 'Offices'],
    safetyInfo: 'Keep out of reach of children.',
    recommendedFor: 'floor',
    badge: '10X Citrus'
  },
  {
    id: 'srp-blu-magic-pink',
    name: 'BLU Magic 10X Floor Cleaner (Floral Pink)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: '10X Germ Protection & Long-Lasting Floral Perfume',
    description: 'BLU Magic Floral Pink floor cleaner engineered for complete home hygiene. Cuts through grime and leaves floors gleaming with a luxurious lasting floral fragrance.',
    image: '/images/blu_magic_floor_cleaner_pink.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Floral Bouquet'],
    keyFeatures: [
      '10X germ defense formula kills 99.9% germs',
      'Enriched with sweet floral aromatic notes',
      'Fast-evaporating streak-free shine',
      'Ergonomic angled bottle neck'
    ],
    benefits: [
      'Fills the entire home with floral fragrance',
      'Quick single-mop cleaning efficiency',
      'Reliable quality from local manufacturer'
    ],
    usageInstructions: 'Dilute 1 capful in 4L water. Mop evenly.',
    applications: ['Bedrooms', 'Living Rooms', 'Vitrified Tiles', 'Marble'],
    safetyInfo: 'Store in an upright position.',
    recommendedFor: 'floor',
    badge: '10X Floral'
  },
  {
    id: 'srp-herbal-floor-wash-supreme',
    name: 'Supreme Herbal Floor Wash (All Fresh - Blue)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Enriched with Herbal Extracts for All-Round Home Freshness',
    description: 'Supreme herbal floor wash formulated with active botanical herbal extracts. Delivers powerful deep cleaning action, germ protection, and fresh herbal aroma across all tiled floors.',
    image: '/images/fabric_conditioner_supreme.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Herbal All Fresh'],
    keyFeatures: [
      'Enriched with natural herbal extracts',
      'Effective grease and grime removal without stickiness',
      'Long-lasting clean herbal fragrance',
      'Safe pH-neutral formulation for tiles and marble'
    ],
    benefits: [
      'Authentic herbal cleanliness and germ protection',
      'Affordable direct supplier pricing in Puducherry',
      'Available in retail bottles and bulk cans'
    ],
    usageInstructions: 'Mix 1 capful (15ml) in 4 litres of water. Mop surface thoroughly.',
    applications: ['Marble', 'Granite', 'Ceramic Tiles', 'Vitrified Tiles', 'Mosaic'],
    safetyInfo: 'Keep out of reach of children. Store in an upright position.',
    recommendedFor: 'floor',
    badge: 'Herbal Extract'
  },
  {
    id: 'srp-supreme-sandal',
    name: 'Supreme Herbal Floor Wash (Sandal Breeze)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Herbal Floor Wash with Refreshing Sandal Breeze',
    description: 'Supreme Sandal Breeze herbal floor wash formulated for daily mopping across tiles, granite, and marble. Delivers long-lasting sandal fragrance and sparkling finish.',
    image: '/images/supreme_floor_wash_sandal.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Sandal Breeze'],
    keyFeatures: [
      'Fresh sandal breeze fragrance',
      'Formulated with herbal botanical extracts',
      'Lifts stubborn stains and leaves streak-free shine',
      'Gentle on tile glaze and polished stone'
    ],
    benefits: [
      'Long-lasting sandalwood freshness',
      'Non-slip, clean floor finish',
      'Economical bulk packing available'
    ],
    usageInstructions: 'Mix 1 capful in 4L water. Mop surface evenly.',
    applications: ['Tiles', 'Granite', 'Marble', 'Mosaic'],
    safetyInfo: 'Store in a cool dry place.',
    recommendedFor: 'floor',
    badge: 'Supreme Sandal'
  },
  {
    id: 'srp-supreme-rose',
    name: 'Supreme Aromatic Floor Wash (Rose)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Keep Our Environment Clean with Aromatic Rose Extracts',
    description: 'Supreme Aromatic Rose floor wash enriched with botanical floral extracts. Keeps home floors sanitized, glossy, and fragrant with authentic rose essence.',
    image: '/images/supreme_floor_wash_rose.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Aromatic Rose'],
    keyFeatures: [
      'Aromatic rose petal extract fragrance',
      'High cleaning efficacy on dust, dirt, and stains',
      'Keeps indoor environments hygienic and clean',
      'Biodegradable and non-corrosive'
    ],
    benefits: [
      'Pleasant rose floral ambiance in every room',
      'Safe for pets and children',
      'Manufactured with pride in Puducherry'
    ],
    usageInstructions: 'Add 15ml to 4 litres of water. Mop floors gently.',
    applications: ['Bedrooms', 'Living Areas', 'Patios', 'Offices'],
    safetyInfo: 'Keep out of reach of children.',
    recommendedFor: 'floor',
    badge: 'Supreme Rose'
  },
  {
    id: 'srp-supreme-exotic',
    name: 'Supreme Exotic Floor Wash (Floral Green)',
    brand: 'Sri Raghavendra Products',
    category: 'floor',
    categoryName: 'Floor Cleaners',
    subtitle: 'Exotic Botanical Floor Cleaner for Tiles & Marble',
    description: 'Supreme Exotic green floor wash formulated with herbal extracts to dissolve sticky dirt, footprints, and stains while filling homes with an exotic fresh botanical perfume.',
    image: '/images/supreme_floor_wash_exotic.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Exotic Botanical'],
    keyFeatures: [
      'Exotic floral botanical aroma',
      'Fast grease and dirt lifting action',
      'Quick drying with zero sticky residue',
      'Safe on ceramic, granite, and vitrified tiles'
    ],
    benefits: [
      'Exotic fragrance for modern living spaces',
      'Daily hygiene and germ control',
      'Direct factory rates from Sri Raghavendra Products'
    ],
    usageInstructions: 'Mix 1 capful in 4L water. Mop surface thoroughly.',
    applications: ['Ceramic Tiles', 'Marble', 'Granite', 'Living Rooms'],
    safetyInfo: 'Store in a cool dry area.',
    recommendedFor: 'floor',
    badge: 'Supreme Exotic'
  },

  // --- GLASS CLEANERS ---
  {
    id: 'srp-glass-cleaner',
    name: 'ESSAR Glass Cleaner Spray',
    brand: 'Sri Raghavendra Products',
    category: 'glass',
    categoryName: 'Glass Cleaners',
    subtitle: 'Crystal Clear Shine & Zero Streaks Multi-Surface Trigger Spray',
    description: 'ESSAR Glass Cleaner spray bottle (500 ml) designed for rapid spray-and-wipe cleaning. Effortlessly cleans glass windows, mirrors, TV screens, car windshields, and glossy laminates without streaks.',
    image: '/images/glass_cleaner_essar.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Aqua Sparkle'],
    keyFeatures: [
      'Convenient ergonomic trigger spray applicator',
      'Fast evaporating formula leaves zero streaks or haze',
      'Anti-static shield repels airborne dust settlement',
      'Safe for mirrors, windows, windshields, and acrylic'
    ],
    benefits: [
      'Crystal clear transparency in a single wipe',
      'Multi-surface versatility for tables and car glass',
      'Direct manufacturer rates in Puducherry'
    ],
    usageInstructions: 'Turn nozzle to spray. Spray lightly onto glass from 15cm distance. Wipe clean with a dry microfiber cloth.',
    applications: ['Mirrors', 'Glass Windows', 'Dining Tables', 'Car Windshields', 'TV Screens'],
    safetyInfo: 'Do not spray directly into eyes. Store in an upright position.',
    recommendedFor: 'glass',
    badge: 'Streak-Free'
  },

  // --- DISH WASH LIQUIDS ---
  {
    id: 'srp-lemon-dishwash',
    name: 'ESSAR Dish Wash Liquid',
    brand: 'Sri Raghavendra Products',
    category: 'dishwash',
    categoryName: 'Dish Wash Liquids',
    subtitle: 'Tough on Oil & Burnt Grease, Gentle on Hands',
    description: 'Concentrated lemon dishwashing liquid gel from your local manufacturer Sri Raghavendra Products in Puducherry. Cuts through thick grease, oil, and burnt food while keeping hands soft.',
    image: '/images/dishwash_liquid_essar.jpg',
    availableSizes: ['250 ml', '500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Real Lemon Spark'],
    keyFeatures: [
      '1 spoon is enough for a sink full of utensils',
      'Leaves zero white residue on glassware & steel',
      'Skin-friendly formulation for daily dishwashing',
      'Removes food odours like fish, garlic & onion'
    ],
    benefits: [
      'Fast grease breakdown saves washing effort',
      'Affordable quality from top home cleaning products company',
      'Rich foam and effortless rinse action'
    ],
    usageInstructions: 'Dilute 1 teaspoon (5ml) in a bowl of water (40ml). Dip sponge, scrub utensils, and rinse clean.',
    applications: ['Non-stick Cookware', 'Stainless Steel', 'Glassware', 'Ceramic Dishes'],
    safetyInfo: 'For utensil washing only. Do not mix with bleach or harsh chemicals.',
    recommendedFor: 'dishes',
    badge: 'Kitchen Care'
  },

  // --- LAUNDRY DETERGENT ---
  {
    id: 'srp-detergent-liquid',
    name: 'ESSAR Liquid Detergent',
    brand: 'Sri Raghavendra Products',
    category: 'detergent',
    categoryName: 'Detergent Liquids',
    subtitle: 'Deep Stain Removal & Fabric Color Protection',
    description: 'High-performance liquid laundry detergent manufactured by Sri Raghavendra Products—your premier detergent liquid supplier in Puducherry. Penetrates deep into fabric fibers to dissolve sweat and mud stains.',
    image: '/images/detergent_liquid_essar.jpg',
    availableSizes: ['500 ml', '1 Litre', '2 Litres', '5 Litres', '20 Litres'],
    fragrances: ['Fresh Floral Breeze'],
    keyFeatures: [
      'Dissolves 100% in water with zero powder residue',
      'Color protection formula keeps fabrics vibrant',
      'Effective home cleaning products for laundry',
      'Suitable for top-load, front-load and hand wash'
    ],
    benefits: [
      'Extends fabric lifespan and softness',
      'Leaves clothes smelling fresh all day',
      'Direct factory rates from detergent liquid supplier in Puducherry'
    ],
    usageInstructions: 'Use 1 cap (45ml) for regular load (10-12 clothes). For heavy stains, apply directly before washing.',
    applications: ['Cotton', 'Synthetics', 'Delicates', 'Uniforms', 'Bedsheets'],
    safetyInfo: 'Do not swallow. Keep container tightly sealed in a cool dry place.',
    recommendedFor: 'clothes',
    badge: 'Fabric Care'
  },

  // --- FABRIC CONDITIONER ---
  {
    id: 'srp-fabric-conditioner',
    name: 'ESSAR Fabric Softener',
    brand: 'Sri Raghavendra Products',
    category: 'conditioner',
    categoryName: 'Fabric Conditioners',
    subtitle: 'Irresistible Softness & Long-Lasting Fresh Fragrance',
    description: 'Specially formulated ESSAR Fabric Softener that smooths fabric fibers, reduces wrinkles and static cling, and infuses clothes and towels with an enduring, luxurious fresh floral fragrance.',
    image: '/images/fabric_softener_essar.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Morning Fresh Floral'],
    keyFeatures: [
      'Provides cloud-like softness to towels and clothes',
      'Reduces fabric stiffness and wrinkles',
      'Long-lasting fragrance burst after every wash',
      'Safe for sensitive skin and baby clothes'
    ],
    benefits: [
      'Keeps towels plush, soft and absorbent',
      'Protects clothes from fading and rough texture',
      'Delivers freshness for every home'
    ],
    usageInstructions: 'Add half cap (20ml) into the final rinse bucket or washing machine conditioner dispenser.',
    applications: ['Towels', 'Bedding', 'Baby Clothes', 'Daily Apparel'],
    safetyInfo: 'Do not pour directly onto dry fabrics. Always add to rinse water.',
    recommendedFor: 'clothes',
    badge: 'Fabric Softener'
  },

  // --- SOAP OIL ---
  {
    id: 'srp-soap-oil',
    name: 'ESSAR Multi-Purpose Soap Oil',
    brand: 'Sri Raghavendra Products',
    category: 'soapoil',
    categoryName: 'Soap Oil',
    subtitle: 'Heavy Duty Multi-Surface Cleaning Gel Soap Oil',
    description: 'High-strength concentrated multi-purpose soap oil manufactured by Sri Raghavendra Products. Penetrates deep to remove grease, dirt, and stubborn grime from floors, utensils, vehicles, and commercial surfaces.',
    image: '/images/soap_oil_essar.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Floral Fresh', 'Pine Fresh'],
    keyFeatures: [
      'Heavy duty degreasing and scrubbing power',
      'Economical multi-surface liquid soap oil',
      'Ideal for heavy floor washing, kitchens & vehicles',
      'Leaves clean streak-free finish'
    ],
    benefits: [
      'Versatile all-in-one cleaning soap oil',
      'Affordable direct factory rates in Puducherry',
      'Excellent foam & fast dirt lifting action'
    ],
    usageInstructions: 'Dilute 20ml in a bucket of water for floor cleaning. For heavy oil, apply directly and scrub.',
    applications: ['Tiled Floors', 'Kitchen Countertops', 'Commercial Kitchens', 'Outdoor Patios'],
    safetyInfo: 'Avoid contact with eyes. Keep out of reach of children.',
    recommendedFor: 'soapoil',
    badge: 'Multi Surface'
  },

  // --- MULTIPURPOSE CLEANERS ---
  {
    id: 'srp-multipurpose-cleaner',
    name: 'ESSAR Kitchen & Multi-Purpose Cleaner',
    brand: 'Sri Raghavendra Products',
    category: 'multipurpose',
    categoryName: 'Multipurpose Cleaners',
    subtitle: 'All-Surface Kitchen Degreaser & Countertop Cleaner Spray',
    description: 'Convenient ready-to-use trigger spray cleaner specially formulated for oily kitchen counters, chimneys, stove tops, tiles, dining tables, and appliances. Dissolves tough kitchen grease in seconds.',
    image: '/images/kitchen_multipurpose_cleaner.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Fresh Floral Citrus'],
    keyFeatures: [
      'Targeted trigger spray nozzle for easy application',
      'Breaks down burnt oil splatters and cooking grease instantly',
      'Safe for food-contact counters, stainless steel & granite',
      'Leaves a clean, fragrant and sanitized shine'
    ],
    benefits: [
      'Saves time scrubbing kitchen grease',
      'All-in-one cleaner for kitchen counters, tables & cabinets',
      'Leaves zero residue'
    ],
    usageInstructions: 'Spray directly on greasy surface, wait 30 seconds, then wipe clean with a sponge or microfiber cloth.',
    applications: ['Kitchen Counters', 'Stovetops', 'Dining Tables', 'Chimneys', 'Microwaves'],
    safetyInfo: 'Do not spray into eyes. Store in an upright position.',
    recommendedFor: 'multipurpose',
    badge: 'Kitchen Degreaser'
  },

  // --- TOILET CLEANERS ---
  {
    id: 'srp-toilet-cleaner',
    name: 'Power Toilet Cleaner',
    brand: 'Sri Raghavendra Products',
    category: 'toilet',
    categoryName: 'Toilet Cleaners',
    subtitle: 'Thick Gel Formula Kills 99.9% Germs & Removes Limescale',
    description: 'Heavy-duty thick gel designed to cling to porcelain surfaces, breaking down yellow scale stains and uric acid marks for complete restroom hygiene in Puducherry.',
    image: '/images/hero_cleaning_lineup_1786594799510.jpg',
    availableSizes: ['500 ml', '750 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Active Fresh', 'Pine Shield'],
    keyFeatures: [
      'Powerful action on tough yellow scale stains',
      'Thick formula clings under toilet rims',
      'Kills 99.9% odor-causing germs and bacteria',
      'Safe for septic tanks and plumbing'
    ],
    benefits: [
      'Eliminates foul restroom odors instantly',
      'Keeps commodes sparkling white',
      'Wholesale cleaning products in Puducherry'
    ],
    usageInstructions: 'Apply gel under the rim and around the bowl. Leave for 20 minutes. Brush gently and flush.',
    applications: ['Western Commodes', 'Indian Squat Toilets', 'Urinals'],
    safetyInfo: 'For toilet cleaning only. Keep out of reach of children.',
    recommendedFor: 'toilet',
    badge: 'Powerful Action'
  },

  // --- BATHROOM CLEANERS ---
  {
    id: 'srp-bathroom-cleaner',
    name: 'Lime & Scale Bathroom Cleaner',
    brand: 'Sri Raghavendra Products',
    category: 'bathroom',
    categoryName: 'Bathroom Cleaners',
    subtitle: 'Removes Soap Scum, Hard Water Marks & Tile Grime',
    description: 'Multi-action bathroom cleaner spray formulated to dissolve soap scum, hard water crusts, and tap water marks on tiles and chrome fittings across Puducherry.',
    image: '/images/hero_cleaning_lineup_1786594799510.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Ocean Breeze', 'Citrus Fresh'],
    keyFeatures: [
      'Rapid breakdown of white soap scum on tiles',
      'Restores shiny finish on chrome faucets',
      'Anti-fungal formula prevents mold spots',
      'Non-scratch formula safe for fittings'
    ],
    benefits: [
      'Keeps bathroom tiles and taps shining like new',
      'Quick spray and wipe cleaning action',
      'Supplied by top home cleaning products company in Puducherry'
    ],
    usageInstructions: 'Spray directly on taps, tiles, or wash basin. Wait 2 minutes. Wipe clean with damp cloth or rinse.',
    applications: ['Chrome Faucets', 'Ceramic Basins', 'Shower Glass', 'Wall Tiles'],
    safetyInfo: 'Avoid prolonged contact with natural unsealed marble.',
    recommendedFor: 'bathroom',
    badge: 'Fast Spray'
  },

  // --- OTHER PRODUCTS ---
  {
    id: 'srp-rose-water',
    name: 'Special Puja Rose Water (விசேஷ பன்னீர்)',
    brand: 'Sri Raghavendra Products',
    category: 'other',
    categoryName: 'Other Products',
    subtitle: 'Pure Fragrant Rose Water for Puja & Auspicious Occasions',
    description: 'Traditional high-quality rose water (பன்னீர்) manufactured by Sri Raghavendra Products. Specially crafted for home pujas, temple rituals, weddings, and auspicious spiritual occasions.',
    image: '/images/rose_water_puja.jpg',
    availableSizes: ['500 ml', '1 Litre', '5 Litres', '20 Litres'],
    fragrances: ['Traditional Natural Rose'],
    keyFeatures: [
      'Authentic sweet rose fragrance for spiritual sanctity',
      'Specially distilled for temple rituals and puja ceremonies',
      'Available in retail bottles and bulk cans for temples & caterers',
      'Pure formulation without harsh chemical additives'
    ],
    benefits: [
      'Essential for religious rituals and family celebrations',
      'Direct factory rates from manufacturer in Puducherry',
      'Consistently fresh and aromatic'
    ],
    usageInstructions: 'Sprinkle directly during puja ceremonies, abhishekams, and auspicious functions.',
    applications: ['Home Puja', 'Temples', 'Auspicious Events', 'Festivals'],
    safetyInfo: 'For puja and external use only. Keep away from direct sunlight.',
    recommendedFor: 'other',
    badge: 'Puja Special'
  },
  {
    id: 'srp-room-freshner',
    name: 'ESSAR Room Freshner Spray',
    brand: 'Sri Raghavendra Products',
    category: 'other',
    categoryName: 'Other Products',
    subtitle: 'Long-Lasting Ambient Air Freshener Spray',
    description: 'Premium ambient air freshener mist spray that eliminates foul odors and keeps living rooms, bedrooms, offices, hotels, and cars smelling fresh, vibrant, and welcoming.',
    image: '/images/room_freshner_essar.jpg',
    availableSizes: ['200 ml', '500 ml', '1 Litre', '5 Litres'],
    fragrances: ['Floral Blossom'],
    keyFeatures: [
      'Fine mist spray disperses fragrance evenly',
      'Neutralizes stubborn room odors instantly',
      'Long-lasting floral fragrance notes',
      'Non-staining formula safe for room fabrics'
    ],
    benefits: [
      'Creates an inviting environment for guests and family',
      'Affordable hotel & office wholesale supply',
      'Quick single-spray freshness'
    ],
    usageInstructions: 'Hold bottle upright and spray towards the center of the room. 2-3 pumps are sufficient for a medium room.',
    applications: ['Living Rooms', 'Bedrooms', 'Offices', 'Hotels', 'Restrooms', 'Cars'],
    safetyInfo: 'Do not spray directly onto eyes or open flames. Keep out of reach of children.',
    recommendedFor: 'other',
    badge: 'Air Care'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'S. Murugan',
    role: 'Apartment Secretary',
    company: 'Sri Lakshmi Apartments, Puducherry',
    rating: 5,
    review: 'We regularly buy Floor Cleaner, Dish Wash Liquid and Soap Oil in 20L bulk cans from Sri Raghavendra Products—the best cleaning products supplier in Puducherry.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    name: 'K. Anitha',
    role: 'Homemaker',
    company: 'Puducherry',
    rating: 5,
    review: 'ESSAR Herbal Floor Cleaner and Dish Wash Liquid from Sri Raghavendra Products keep my home sparkling clean and fresh! Top home cleaning products in Puducherry!',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    name: 'R. Baskaran',
    role: 'Restaurant Owner',
    company: 'Puducherry Food Court',
    rating: 5,
    review: 'Direct supply from Sri Raghavendra Products (established in 1995) has saved us significant money on wholesale cleaning products.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  }
];

export const CLEANING_GUIDES = [
  {
    id: 'marble-care',
    title: 'How to Keep Floor Tiles & Marble Spotless with Herbal Floor Cleaner in Puducherry',
    category: 'Floor Care',
    readTime: '3 min read',
    summary: 'Learn how to mop tile, granite, and marble floors effectively using ESSAR Herbal floor cleaner from your premier supplier in Puducherry.',
    tips: [
      'Sweep or dust mop loose dirt before mopping.',
      'Mix 1 capful of Herbal Floor Cleaner in half a bucket of water.',
      'Mop evenly for instant freshness and 99.9% germ protection.'
    ]
  },
  {
    id: 'grease-free-utensils',
    title: 'Removing Burnt Oil & Grease Easily with ESSAR Dish Wash Liquid',
    category: 'Kitchen Cleaning',
    readTime: '3 min read',
    summary: 'Oily vessels and burnt curry pans require concentrated dishwash gel from top cleaning products supplier in Puducherry.',
    tips: [
      'Dilute 1 teaspoon of Dish Wash gel in a bowl of water.',
      'Use a soft sponge to scrub non-stick and steel utensils.',
      'Rinse with water for squeaky clean dishes with zero white film.'
    ]
  },
  {
    id: 'b2b-restroom-hygiene',
    title: 'Restroom Household Cleaning Solutions for Homes, Offices & Restaurants',
    category: 'Restroom Hygiene',
    readTime: '4 min read',
    summary: 'A step-by-step cleaning standard operating procedure to maintain germ-free, fresh restrooms using Sri Raghavendra Products cleaning products.',
    tips: [
      'Apply Toilet Cleaner gel under the rim and allow 15-20 minutes dwell time.',
      'Use Bathroom Cleaner spray on taps and tile walls to dissolve soap scum.',
      'Finish by mopping floors with herbal floor cleaner.'
    ]
  }
];
