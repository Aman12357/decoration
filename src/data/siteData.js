export const SITE_CONFIG = {
  monogram: 'AF',
  brandName: 'Atelier Fête',
  tagline: 'Balloons & Patisserie',
  footerBlurb:
    'Bespoke balloon decorations, event styling, and handcrafted celebration cakes. Business name, logo, and details are editable placeholders.',
  phoneDisplay: '+1 (555) 019-2834 (Placeholder)',
  phoneHref: 'tel:+15550192834',
  whatsappNumber: '15550192834',
  email: 'hello@atelierfete.example',
  address: '428 Ivory Lane, Suite 2B, Garden District',
  hours: 'Tue – Sun · 9:00 AM – 8:00 PM',
  instagramUrl: 'https://instagram.com/',
  currency: 'USD',
  currencyLocale: 'en-US',
  copyright: '© 2026 Atelier Fête · Editable Commercial Template',
  footerRight: 'Bespoke Balloon Decor & Custom Cakes',
};

export function formatPrice(amount) {
  return new Intl.NumberFormat(SITE_CONFIG.currencyLocale, {
    style: 'currency',
    currency: SITE_CONFIG.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Decorations', to: '/decorations' },
  { label: 'Cakes', to: '/cakes' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const FEATURED_CATEGORIES = [
  {
    id: 'birthday',
    title: 'Birthday Decorations',
    desc: 'Milestone backdrops, ring stands & organic garlands.',
    linkLabel: 'Explore setups',
    to: '/decorations',
    params: { category: 'Birthday Decorations' },
    icon: 'PartyPopper',
  },
  {
    id: 'anniversary',
    title: 'Anniversary & Surprise',
    desc: 'Candlelit room styling, fairy lights & floral accents.',
    linkLabel: 'Explore setups',
    to: '/decorations',
    params: { category: 'Anniversary & Surprise' },
    icon: 'Heart',
  },
  {
    id: 'baby-shower',
    title: 'Baby Showers',
    desc: 'Soft sage, cream & pastel welcome arches.',
    linkLabel: 'Explore setups',
    to: '/decorations',
    params: { category: 'Baby Showers' },
    icon: 'Baby',
  },
  {
    id: 'cakes',
    title: 'Customized Cakes',
    desc: 'Scratch-baked designer, floral & Belgian chocolate cakes.',
    linkLabel: 'Browse cakes',
    to: '/cakes',
    params: null,
    icon: 'CakeSlice',
  },
];

export const DECORATION_CATEGORIES = [
  'All Setups',
  'Birthday Decorations',
  'Balloon Backdrops',
  'Baby Showers',
  'Anniversary & Surprise',
  'Welcome Baby',
];

export const DECORATION_PACKAGES = [
  {
    id: 'dec-ivory-blush',
    slug: 'ivory-blush-organic-arch',
    kind: 'decoration',
    sku: 'AF-DEC-101',
    name: 'Ivory & Blush Organic Arch',
    category: 'Birthday Decorations',
    badgeLabel: 'Birthday Decorations',
    tag: 'Signature',
    featured: true,
    price: 195,
    image: './images/decor-ivory-blush.jpg',
    gallery: [
      './images/decor-ivory-blush.jpg',
      './images/hero-arch.jpg',
      './images/decor-birthday-milestone.jpg',
    ],
    shortDesc:
      'Full 7ft matte arch panel with 180 organic ivory, blush, and champagne balloons plus custom name vinyl.',
    fullDesc:
      'Designed as a soft, photogenic focal point for milestone birthdays, bridal lunches, and intimate gatherings at home. Each balloon is hand-sized and double-stuffed in matte ivory, warm blush, and champagne tones to achieve a refined tonal finish that photographs calmly in natural daylight.',
    palette: 'Matte Ivory, Soft Blush, Champagne Sand',
    dimensions: '7 ft × 5 ft arch panel (customisable width)',
    setupTime: '90 – 120 minutes on site',
    suitability: 'Indoor living rooms, dining spaces, covered terraces',
    inclusions: [
      '7 ft matte cream freestanding arch backdrop panel',
      '180 organic biodegradable latex balloons in custom blush palette',
      'Custom die-cut name or milestone vinyl decal',
      'Wall-safe rigging, concealed floor weights, and finishing greenery',
      'Full delivery, on-site styling, and next-day takedown option',
    ],
    pairWithCakeSlug: 'madagascar-vanilla-berry',
  },
  {
    id: 'dec-blue-silver',
    slug: 'blue-silver-ring-backdrop',
    kind: 'decoration',
    sku: 'AF-DEC-102',
    name: 'Blue & Silver Ring Backdrop',
    category: 'Balloon Backdrops',
    badgeLabel: 'Balloon Backdrops',
    tag: 'Popular',
    featured: true,
    price: 175,
    image: './images/decor-blue-silver.jpg',
    gallery: [
      './images/decor-blue-silver.jpg',
      './images/hero-arch.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Circular ring frame styled with 200 powder blue, slate, and brushed silver balloons, ideal for living rooms.',
    fullDesc:
      'A sleek circular silhouette that leaves plenty of breathing room around neutral interiors. Our decorators layer matte powder blue, cool slate, cream, and subtle brushed silver accents around a brushed-gold ring stand for crisp symmetry in family and milestone portraits.',
    palette: 'Powder Blue, Slate, Cream, Brushed Silver',
    dimensions: '6.5 ft diameter circular ring frame',
    setupTime: '75 – 90 minutes on site',
    suitability: 'Living rooms, studio spaces, apartment celebrations',
    inclusions: [
      'Freestanding 6.5 ft brushed-gold circular ring stand',
      '200 organic balloons in powder blue, slate, cream, and silver',
      'Weighted concealed base safe for wood and tile floors',
      'Optional fairy light thread or acrylic cake plinth add-on',
      'Punctual on-site installation and post-event packing option',
    ],
    pairWithCakeSlug: 'belgian-ganache-praline',
  },
  {
    id: 'dec-sage-welcome',
    slug: 'botanical-sage-welcome-setup',
    kind: 'decoration',
    sku: 'AF-DEC-103',
    name: 'Botanical Sage Welcome Setup',
    category: 'Baby Showers',
    badgeLabel: 'Baby Shower Decorations',
    tag: 'Bestseller',
    featured: true,
    price: 210,
    image: './images/decor-sage-welcome.jpg',
    gallery: [
      './images/decor-sage-welcome.jpg',
      './images/decor-welcome-baby.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Soft eucalyptus sage, warm cream, and peach balloons paired with an ivory arch board and welcome easel.',
    fullDesc:
      'Created for calm, gender-neutral baby showers and daytime brunches. Soft eucalyptus sage, alabaster cream, and muted peach balloons drape around a matte ivory welcome board and pale timber easel, with real or preserved eucalyptus sprigs tucked in for texture.',
    palette: 'Eucalyptus Sage, Warm Cream, Soft Peach',
    dimensions: '7 ft arch board + 5 ft timber easel',
    setupTime: '90 – 120 minutes on site',
    suitability: 'Garden conservatories, bright dining rooms, boutique venues',
    inclusions: [
      'Matte ivory welcome arch board and pale timber display easel',
      'Organic garland of eucalyptus sage, ivory, and muted peach balloons',
      'Preserved eucalyptus foliage woven throughout the garland',
      'Custom welcome message lettering prepared in advance',
      'White linen runner for gift or favour corner upon request',
    ],
    pairWithCakeSlug: 'garden-rose-atelier-cake',
  },
  {
    id: 'dec-milestone-table',
    slug: 'champagne-milestone-table',
    kind: 'decoration',
    sku: 'AF-DEC-104',
    name: 'Champagne Milestone Dessert Table',
    category: 'Birthday Decorations',
    badgeLabel: 'Birthday Decorations',
    tag: '',
    featured: false,
    price: 245,
    image: './images/decor-birthday-milestone.jpg',
    gallery: [
      './images/decor-birthday-milestone.jpg',
      './images/decor-ivory-blush.jpg',
      './images/cake-vanilla-berry.jpg',
    ],
    shortDesc:
      'Full dessert table styling with taupe, cream, and muted rose garland, linen drape, and ceramic cake stands.',
    fullDesc:
      'An editorial dessert focal point built for 21st, 30th, 40th, or intimate family birthdays. Includes an airy overhead balloon garland matched to crisp white linen drapery, tiered matte ceramic cake stands, taper candle holders, and minimalist white floral buds.',
    palette: 'Warm Champagne, Taupe, Cream, Muted Rose',
    dimensions: '8 ft styled table span × 7 ft height',
    setupTime: '2 hours on site',
    suitability: 'Dining rooms, private dining suites, garden pavilions',
    inclusions: [
      'Organic balloon garland spanning 8 ft across the wall',
      'Steamed floor-length white cotton-linen tablecloth',
      'Set of 3 matte ceramic cake and pastry pedestal stands',
      'Brass taper candle holders with dripless ivory tapers',
      'Delicate seasonal white floral buds in ceramic bud vases',
    ],
    pairWithCakeSlug: 'earl-grey-salted-caramel',
  },
  {
    id: 'dec-anniversary-candlelit',
    slug: 'candlelit-anniversary-corner',
    kind: 'decoration',
    sku: 'AF-DEC-105',
    name: 'Candlelit Anniversary Surprise',
    category: 'Anniversary & Surprise',
    badgeLabel: 'Anniversary & Surprise',
    tag: 'Romantic',
    featured: false,
    price: 165,
    image: './images/decor-anniversary.jpg',
    gallery: [
      './images/decor-anniversary.jpg',
      './images/hero-arch.jpg',
      './images/cake-garden-rose.jpg',
    ],
    shortDesc:
      'Intimate room styling with cream and dusty rose balloons, ivory taper candles, white garden roses, and fairy lights.',
    fullDesc:
      'Quietly romantic rather than overstated. We transform a home dining table or suite corner with soft ceiling-floating cream and dusty rose balloons, draped silk ribbons, warm micro-LED fairy lights, ivory tapers, and a low vase of fresh white garden roses.',
    palette: 'Cream, Dusty Rose, Warm Candlelight',
    dimensions: 'Tailored to bedroom or dining table footprint',
    setupTime: '60 – 75 minutes on site',
    suitability: 'Private dining rooms, home suites, hotel rooms',
    inclusions: [
      'Floating helium bouquet of cream and dusty rose matte balloons with silk ribbons',
      'Crisp white table linen dressing and napkin fold styling',
      'Fresh white garden rose arrangement in stoneware vase',
      'Warm battery-powered taper candles and delicate fairy light drape',
      'Discreet surprise timing window coordinated via WhatsApp',
    ],
    pairWithCakeSlug: 'garden-rose-atelier-cake',
  },
  {
    id: 'dec-welcome-baby',
    slug: 'oat-cream-welcome-baby-corner',
    kind: 'decoration',
    sku: 'AF-DEC-106',
    name: 'Oat & Sage Welcome Home Corner',
    category: 'Welcome Baby',
    badgeLabel: 'Welcome Baby',
    tag: '',
    featured: false,
    price: 155,
    image: './images/decor-welcome-baby.jpg',
    gallery: [
      './images/decor-welcome-baby.jpg',
      './images/decor-sage-welcome.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Calm nursery or living-room greeting with matte cream, warm oat, and muted sage helium balloons.',
    fullDesc:
      'A gentle welcome for parents and little ones arriving home. Soft muted earth tones frame a favourite armchair or sofa corner without crowding the room, creating an unhurried space for first family photographs.',
    palette: 'Warm Oat, Matte Cream, Muted Sage',
    dimensions: 'Flexible corner styling (approx. 5 ft × 5 ft)',
    setupTime: '45 – 60 minutes on site',
    suitability: 'Nurseries, living room seating corners, entryways',
    inclusions: [
      'Cluster of 28 matte cream, oat, and muted sage helium balloons',
      'Linen ribbon tails weighted with subtle fabric sacks',
      'Small organic mini-garland accent for doorway or mantel',
      'Fragrance-free, gentle setup suitable around newborns',
      'Custom scheduling around hospital discharge times',
    ],
    pairWithCakeSlug: 'madagascar-vanilla-berry',
  },
  {
    id: 'dec-pastel-living-room',
    slug: 'atelier-pastel-salon-arch',
    kind: 'decoration',
    sku: 'AF-DEC-107',
    name: 'Atelier Pastel Salon Installation',
    category: 'Balloon Backdrops',
    badgeLabel: 'Balloon Backdrops',
    tag: 'Premium',
    featured: false,
    price: 285,
    image: './images/hero-arch.jpg',
    gallery: [
      './images/hero-arch.jpg',
      './images/decor-ivory-blush.jpg',
      './images/decor-birthday-milestone.jpg',
    ],
    shortDesc:
      'Statement architectural arch in ivory, blush, and champagne paired with fresh eucalyptus and full table styling.',
    fullDesc:
      'Our fullest residential installation, balancing organic balloon proportion with quiet interior architecture. Ideal for milestone anniversaries, baby showers, and intimate engagement dinners hosted in sunlit spaces.',
    palette: 'Ivory, Blush Petal, Warm Champagne, Eucalyptus',
    dimensions: '9 ft organic sweeping arch installation',
    setupTime: '2 – 2.5 hours on site',
    suitability: 'Sunlit dining rooms, boutique galleries, private courtyards',
    inclusions: [
      '260 double-stuffed organic latex balloons in bespoke salon palette',
      'Freestanding modular arch rigging with wall-safe anchoring',
      'Fresh eucalyptus stems and linen backdrop draping',
      'Coordinated centerpiece floral buds and ceramic cake riser',
      'Dedicated stylist walkthrough before guests arrive',
    ],
    pairWithCakeSlug: 'madagascar-vanilla-berry',
  },
  {
    id: 'dec-petite-shower',
    slug: 'intimate-blush-shower-panel',
    kind: 'decoration',
    sku: 'AF-DEC-108',
    name: 'Intimate Blush Shower Arch',
    category: 'Baby Showers',
    badgeLabel: 'Baby Shower Decorations',
    tag: '',
    featured: false,
    price: 185,
    image: './images/decor-ivory-blush.jpg',
    gallery: [
      './images/decor-ivory-blush.jpg',
      './images/decor-sage-welcome.jpg',
      './images/cake-garden-rose.jpg',
    ],
    shortDesc:
      'Soft blush and alabaster balloon framing with minimalist arch panel scaled for home brunches.',
    fullDesc:
      'Thoughtfully proportioned for apartments and cosy brunch tables where full-width installations feel oversized. Delicate tonal layering keeps the frame light, warm, and ready for group photographs.',
    palette: 'Alabaster, Ballet Blush, Warm Sand',
    dimensions: '6 ft × 4 ft single arch panel',
    setupTime: '60 – 75 minutes on site',
    suitability: 'Apartments, breakfast nooks, intimate tea rooms',
    inclusions: [
      '6 ft freestanding matte cream arch panel',
      '140 organic balloons in alabaster, blush, and sand',
      'Optional printed welcome decal or neutral lettering',
      'Floor-safe concealed base and quick tidy removal',
    ],
    pairWithCakeSlug: 'raspberry-lemon-ribbon',
  },
];

export const CAKE_CATEGORIES = [
  'All Cakes',
  'Birthday Cakes',
  'Chocolate Cakes',
  'Designer Cakes',
  'Eggless Options',
];

export const CAKES = [
  {
    id: 'cake-vanilla-berry',
    slug: 'madagascar-vanilla-berry',
    kind: 'cake',
    sku: 'AF-CAK-201',
    name: 'Madagascar Vanilla & Berry',
    category: 'Birthday Cakes',
    badgeLabel: 'Birthday Cakes',
    tag: 'Signature',
    featured: true,
    egglessAvailable: true,
    price: 85,
    defaultWeightIndex: 1,
    weights: [
      { label: '1 kg (Serves 10–12)', price: 68 },
      { label: '1.5 kg (2-Tier · Serves 16–20)', price: 85 },
      { label: '2 kg (2-Tier · Serves 24–28)', price: 112 },
    ],
    image: './images/cake-vanilla-berry.jpg',
    gallery: [
      './images/cake-vanilla-berry.jpg',
      './images/hero-arch.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Vanilla bean sponge with raspberry compote and Swiss meringue buttercream · 1.5 kg (2-Tier).',
    fullDesc:
      'Light, aromatic vanilla bean sponge brushed gently with citrus syrup, layered with house-simmered raspberry compote, and finished in silky ivory Swiss meringue buttercream adorned with fresh seasonal berries and olive leaf sprigs.',
    flavourProfile: 'Madagascar vanilla bean, tart raspberry, cultured butter',
    finish: 'Smooth matte ivory Swiss meringue buttercream with fresh berries',
    leadTime: '48 hours notice recommended',
    storage: 'Keep chilled; bring to cool room temperature 40 minutes before serving',
    allergens: 'Wheat, dairy, eggs (eggless sponge available on request)',
    pairWithDecorSlug: 'ivory-blush-organic-arch',
  },
  {
    id: 'cake-belgian-ganache',
    slug: 'belgian-ganache-praline',
    kind: 'cake',
    sku: 'AF-CAK-202',
    name: 'Belgian Ganache & Praline',
    category: 'Chocolate Cakes',
    badgeLabel: 'Chocolate Cakes',
    tag: 'Bestseller',
    featured: true,
    egglessAvailable: true,
    price: 78,
    defaultWeightIndex: 0,
    weights: [
      { label: '1 kg (Serves 10–12)', price: 78 },
      { label: '1.5 kg (Serves 16–20)', price: 98 },
      { label: '2 kg (2-Tier · Serves 24–28)', price: 128 },
    ],
    image: './images/cake-belgian-ganache.jpg',
    gallery: [
      './images/cake-belgian-ganache.jpg',
      './images/decor-blue-silver.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      '70% dark chocolate sponge layered with silky ganache and roasted hazelnut crunch · 1 kg.',
    fullDesc:
      'Deep, balanced cocoa richness made with 70% Belgian couverture chocolate. Tender dark sponge is layered with glossy whipped ganache and caramelised roasted hazelnut praline crunch for quiet texture in every slice.',
    flavourProfile: '70% Belgian dark couverture, roasted Piedmont hazelnut, sea salt',
    finish: 'Velvet dark chocolate ganache with crown of toasted hazelnut praline',
    leadTime: '48 hours notice recommended',
    storage: 'Keep cool; slice with a warm dry knife for clean edges',
    allergens: 'Wheat, dairy, tree nuts (hazelnuts), eggs (eggless option available)',
    pairWithDecorSlug: 'blue-silver-ring-backdrop',
  },
  {
    id: 'cake-garden-rose',
    slug: 'garden-rose-atelier-cake',
    kind: 'cake',
    sku: 'AF-CAK-203',
    name: 'Garden Rose Atelier Cake',
    category: 'Designer Cakes',
    badgeLabel: 'Designer Cakes',
    tag: 'Seasonal',
    featured: true,
    egglessAvailable: true,
    price: 95,
    defaultWeightIndex: 1,
    weights: [
      { label: '1 kg (Serves 10–12)', price: 76 },
      { label: '1.5 kg (Serves 16–20)', price: 95 },
      { label: '2 kg (2-Tier · Serves 24–28)', price: 125 },
    ],
    image: './images/cake-garden-rose.jpg',
    gallery: [
      './images/cake-garden-rose.jpg',
      './images/decor-anniversary.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Rosewater pistachio sponge finished in textured blush buttercream and organic garden roses · 1.5 kg.',
    fullDesc:
      'Our studio signature for baby showers, anniversaries, and afternoon teas. Fragrant roasted pistachio sponge lightly perfumed with organic rosewater is paired with honey mascarpone filling, textured blush buttercream, and pesticide-free garden blooms.',
    flavourProfile: 'Roasted pistachio, delicate rosewater, cardamom cream',
    finish: 'Hand-textured blush buttercream with organic garden roses',
    leadTime: '72 hours notice recommended for floral sourcing',
    storage: 'Refrigerate until 30 minutes prior to cutting; remove florals before slicing',
    allergens: 'Wheat, dairy, tree nuts (pistachio), eggs (eggless available)',
    pairWithDecorSlug: 'botanical-sage-welcome-setup',
  },
  {
    id: 'cake-earl-grey',
    slug: 'earl-grey-salted-caramel',
    kind: 'cake',
    sku: 'AF-CAK-204',
    name: 'Earl Grey & Salted Caramel',
    category: 'Designer Cakes',
    badgeLabel: 'Designer Cakes',
    tag: '',
    featured: false,
    egglessAvailable: true,
    price: 72,
    defaultWeightIndex: 0,
    weights: [
      { label: '1 kg (Serves 10–12)', price: 72 },
      { label: '1.5 kg (Serves 16–20)', price: 92 },
      { label: '2 kg (2-Tier · Serves 24–28)', price: 118 },
    ],
    image: './images/cake-caramel-chamomile.jpg',
    gallery: [
      './images/cake-caramel-chamomile.jpg',
      './images/decor-birthday-milestone.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Bergamot-infused sponge with amber salted caramel and chamomile cream · 1 kg.',
    fullDesc:
      'Understated and aromatic for grown-up birthday dinners. Whole-leaf Earl Grey tea is steeped into warm cultured milk before baking, creating a tender crumb finished with slow-cooked salted caramel, toasted almonds, and dried chamomile blossoms.',
    flavourProfile: 'Bergamot tea, salted butter caramel, roasted almond',
    finish: 'Warm cream buttercream with dried chamomile and slivered almonds',
    leadTime: '48 hours notice recommended',
    storage: 'Best enjoyed cool-room temperature',
    allergens: 'Wheat, dairy, tree nuts (almonds), eggs (eggless option available)',
    pairWithDecorSlug: 'champagne-milestone-table',
  },
  {
    id: 'cake-raspberry-lemon',
    slug: 'raspberry-lemon-ribbon',
    kind: 'cake',
    sku: 'AF-CAK-205',
    name: 'White Berry & Lemon Curd',
    category: 'Birthday Cakes',
    badgeLabel: 'Birthday Cakes',
    tag: 'Eggless Friendly',
    featured: false,
    egglessAvailable: true,
    price: 69,
    defaultWeightIndex: 0,
    weights: [
      { label: '1 kg (Serves 10–12)', price: 69 },
      { label: '1.5 kg (Serves 16–20)', price: 88 },
      { label: '2 kg (2-Tier · Serves 24–28)', price: 115 },
    ],
    image: './images/cake-vanilla-berry.jpg',
    gallery: [
      './images/cake-vanilla-berry.jpg',
      './images/decor-welcome-baby.jpg',
    ],
    shortDesc:
      'Zesty lemon sponge layered with bright curd and whipped mascarpone cream · 1 kg.',
    fullDesc:
      'Crisp citrus brightness balanced by soft creaminess—a favourite for daytime baby showers and garden celebrations. Available in both classic and eggless sponge formulations with zero artificial extracts.',
    flavourProfile: 'Meyer lemon zest, whipped mascarpone, fresh berry finish',
    finish: 'Clean ivory buttercream with seasonal red berries',
    leadTime: '48 hours notice recommended',
    storage: 'Store chilled and serve cool',
    allergens: 'Wheat, dairy (eggless formulation available on request)',
    pairWithDecorSlug: 'intimate-blush-shower-panel',
  },
  {
    id: 'cake-truffle-eggless',
    slug: 'dark-cocoa-espresso-tier',
    kind: 'cake',
    sku: 'AF-CAK-206',
    name: 'Dark Cocoa & Espresso Torte',
    category: 'Chocolate Cakes',
    badgeLabel: 'Chocolate Cakes',
    tag: '',
    featured: false,
    egglessAvailable: true,
    price: 82,
    defaultWeightIndex: 0,
    weights: [
      { label: '1 kg (Serves 10–12)', price: 82 },
      { label: '1.5 kg (Serves 16–20)', price: 104 },
      { label: '2 kg (2-Tier · Serves 24–28)', price: 134 },
    ],
    image: './images/cake-belgian-ganache.jpg',
    gallery: [
      './images/cake-belgian-ganache.jpg',
      './images/decor-anniversary.jpg',
    ],
    shortDesc:
      'Rich cocoa sponge brushed with mild espresso syrup and silky dark truffle frosting · 1 kg.',
    fullDesc:
      'Tailored for evening celebrations and chocolate purists. We keep sweetness restrained so the roasted cacao and gentle espresso aroma come through clearly.',
    flavourProfile: 'Dutch-process cocoa, arabica espresso note, bittersweet ganache',
    finish: 'Textured dark truffle coat with cocoa nib crown',
    leadTime: '48 hours notice recommended',
    storage: 'Keep refrigerated; soften for 30 minutes before serving',
    allergens: 'Wheat, dairy (eggless and decaf syrup options available)',
    pairWithDecorSlug: 'candlelit-anniversary-corner',
  },
];

export const CAKE_SIZE_GUIDE = [
  {
    weight: '0.5 kg Petite',
    tiers: 'Single Tier (5 in)',
    servings: '4 – 6 guests',
    bestFor: 'Intimate dinners & anniversaries',
  },
  {
    weight: '1 kg Classic',
    tiers: 'Single Tier (6 in)',
    servings: '10 – 12 guests',
    bestFor: 'Home birthdays & small gatherings',
  },
  {
    weight: '1.5 kg Atelier',
    tiers: '1 or 2-Tier (6 in / 4+6 in)',
    servings: '16 – 20 guests',
    bestFor: 'Baby showers & milestone lunches',
  },
  {
    weight: '2 kg Signature',
    tiers: '2-Tier (5 in + 7 in)',
    servings: '24 – 28 guests',
    bestFor: 'Larger home or boutique venue celebrations',
  },
];

export const CRAFT_PILLARS = [
  {
    icon: 'Palette',
    title: 'Custom Color Styling',
    desc: 'Every balloon installation and cake palette is color-matched to your room, florals, and attire.',
  },
  {
    icon: 'Clock3',
    title: 'Punctual On-Site Setup',
    desc: 'Our decorators arrive with all stands, lighting, and wall-safe rigging, finishing neatly before guests arrive.',
  },
  {
    icon: 'CakeSlice',
    title: 'Baked Fresh to Order',
    desc: 'Cakes are prepared in small batches using Belgian couverture chocolate, cultured butter, and seasonal fruit.',
  },
  {
    icon: 'MessageCircle',
    title: 'Direct WhatsApp Planning',
    desc: 'Confirm availability, share inspiration photos, and customize inclusions directly with our lead stylist.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share Date & Space',
    desc: 'Send your event date, a quick photo of your wall or table, and preferred palette via WhatsApp or our enquiry form.',
  },
  {
    step: '02',
    title: 'Curated Proposal',
    desc: 'We reply with clear package pricing, colour swatch suggestions, cake flavour pairings, and setup timing.',
  },
  {
    step: '03',
    title: 'Studio Prep & Baking',
    desc: 'Your balloons are custom double-stuffed to palette and your cake is baked fresh in small batches right before the event.',
  },
  {
    step: '04',
    title: 'Punctual Styling',
    desc: 'Our team arrives on schedule with wall-safe hardware, finishes every detail neatly, and leaves the space spotless.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Ivory & Blush Salon Arch',
    category: 'Birthday',
    image: './images/hero-arch.jpg',
    caption: 'Sunlit dining room arch paired with a minimalist ivory cake table.',
    linkTo: '/item/decoration/atelier-pastel-salon-arch',
    featuredHome: true,
  },
  {
    id: 'gal-2',
    title: 'Powder Blue Ring Installation',
    category: 'Birthday',
    image: './images/decor-blue-silver.jpg',
    caption: 'Circular ring backdrop styled in slate, powder blue, and brushed silver.',
    linkTo: '/item/decoration/blue-silver-ring-backdrop',
    featuredHome: true,
  },
  {
    id: 'gal-3',
    title: 'Botanical Sage Welcome Board',
    category: 'Baby Shower',
    image: './images/decor-sage-welcome.jpg',
    caption: 'Eucalyptus sage and cream organic garland framing an ivory welcome arch.',
    linkTo: '/item/decoration/botanical-sage-welcome-setup',
    featuredHome: true,
  },
  {
    id: 'gal-4',
    title: 'Vanilla Bean & Fresh Berry Tier',
    category: 'Cakes',
    image: './images/cake-vanilla-berry.jpg',
    caption: 'Two-tier Swiss meringue buttercream finished with seasonal raspberries.',
    linkTo: '/item/cake/madagascar-vanilla-berry',
    featuredHome: true,
  },
  {
    id: 'gal-5',
    title: 'Candlelit Anniversary Table',
    category: 'Anniversary',
    image: './images/decor-anniversary.jpg',
    caption: 'Intimate dusk styling with ivory tapers, garden roses, and warm fairy lights.',
    linkTo: '/item/decoration/candlelit-anniversary-corner',
    featuredHome: false,
  },
  {
    id: 'gal-6',
    title: 'Belgian Ganache & Hazelnut Praline',
    category: 'Cakes',
    image: './images/cake-belgian-ganache.jpg',
    caption: '70% dark chocolate ganache glaze with toasted hazelnut crunch.',
    linkTo: '/item/cake/belgian-ganache-praline',
    featuredHome: false,
  },
  {
    id: 'gal-7',
    title: 'Champagne Milestone Dessert Table',
    category: 'Birthday',
    image: './images/decor-birthday-milestone.jpg',
    caption: 'Warm taupe, champagne, and dusty rose styling over crisp white linen.',
    linkTo: '/item/decoration/champagne-milestone-table',
    featuredHome: false,
  },
  {
    id: 'gal-8',
    title: 'Garden Rose & Pistachio Cake',
    category: 'Cakes',
    image: './images/cake-garden-rose.jpg',
    caption: 'Hand-textured blush buttercream crowned with organic garden roses.',
    linkTo: '/item/cake/garden-rose-atelier-cake',
    featuredHome: false,
  },
  {
    id: 'gal-9',
    title: 'Welcome Home Nursery Corner',
    category: 'Baby Shower',
    image: './images/decor-welcome-baby.jpg',
    caption: 'Calm oat, cream, and muted sage floating balloons for arriving home.',
    linkTo: '/item/decoration/oat-cream-welcome-baby-corner',
    featuredHome: false,
  },
  {
    id: 'gal-10',
    title: 'Earl Grey & Salted Caramel',
    category: 'Cakes',
    image: './images/cake-caramel-chamomile.jpg',
    caption: 'Bergamot tea sponge dressed in warm cream, chamomile, and almonds.',
    linkTo: '/item/cake/earl-grey-salted-caramel',
    featuredHome: false,
  },
  {
    id: 'gal-11',
    title: 'Full 7ft Ivory & Blush Arch',
    category: 'Birthday',
    image: './images/decor-ivory-blush.jpg',
    caption: 'Matte cream arch backdrop softened with ivory, blush, and champagne tones.',
    linkTo: '/item/decoration/ivory-blush-organic-arch',
    featuredHome: false,
  },
  {
    id: 'gal-12',
    title: 'Behind the Colour Table',
    category: 'Anniversary',
    image: './images/about-studio.jpg',
    caption: 'Matching latex swatches, silk ribbons, and botanical stems in morning light.',
    linkTo: '/about',
    featuredHome: false,
  },
];

export const TESTIMONIALS = [
  {
    id: 't-1',
    quote:
      '[Sample Placeholder] The ivory and blush arch transformed our dining room in under two hours, and the vanilla berry cake was the highlight of the afternoon.',
    author: 'Client Name Placeholder 1',
    occasion: 'First Birthday Setup · Sample',
  },
  {
    id: 't-2',
    quote:
      '[Sample Placeholder] Booking via WhatsApp was effortless. We shared a photo of our living room and they matched the blue and silver backdrop proportions cleanly.',
    author: 'Client Name Placeholder 2',
    occasion: 'Milestone Birthday · Sample',
  },
  {
    id: 't-3',
    quote:
      '[Sample Placeholder] Soft sage balloons and the two-tier floral cake arrived together on time. Our guests could not stop taking photos in front of the arch.',
    author: 'Client Name Placeholder 3',
    occasion: 'Baby Shower Package · Sample',
  },
];

export const FAQS = [
  {
    question: 'How far in advance should I reserve a decoration setup?',
    answer:
      'For weekend dates we recommend reserving 1 to 2 weeks ahead so your preferred palette and hardware are held for you. Weekday home setups can often be accommodated with 48 to 72 hours notice.',
  },
  {
    question: 'Do you offer eggless or custom cake flavours?',
    answer:
      'Yes. All core celebration cake sponges are available in an eggless formulation baked fresh in small batches. Share any dietary notes or flavour requests in your WhatsApp message or enquiry form.',
  },
  {
    question: 'Will the balloon installation damage my walls or paint?',
    answer:
      'No. Every arch and ring installation uses freestanding weighted frames or low-tack wall-safe rigging specifically chosen for residential plaster, wallpaper, and wood surfaces.',
  },
  {
    question: 'Can I book both a balloon setup and a celebration cake together?',
    answer:
      'Yes—coordinating both in one enquiry allows us to colour-match your buttercream finish directly to the balloon palette and deliver everything together in a single scheduled window.',
  },
];

export const ALL_CATALOG_ITEMS = [...DECORATION_PACKAGES, ...CAKES];

export function findCatalogItem(kind, slug) {
  return ALL_CATALOG_ITEMS.find(
    (item) => item.kind === kind && item.slug === slug
  );
}
