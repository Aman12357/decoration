export const SITE_CONFIG = {
  monogram: 'YS',
  brandName: 'Your Celebration Studio',
  tagline: 'Balloon Decorations & Celebration Cakes',
  footerBlurb:
    'Balloon decorations, birthday room setups, anniversary surprises, and freshly prepared celebration cakes. Prices are indicative starting prices in INR. Final quotes may vary by cake size, decoration customisation, travel, and venue. Product photos are illustrative stock images; confirm the exact design and final setup with the studio before ordering. Replace this temporary studio name and contact information before launch.',
  phoneDisplay: 'Add business phone number',
  phoneHref: '#',
  whatsappNumber: '',
  email: 'Add business email',
  address: 'Add business address, city, India',
  hours: 'Add business working hours',
  instagramUrl: 'https://instagram.com/',
  currency: 'INR',
  currencyLocale: 'en-IN',
  copyright: '© 2026 Your Celebration Studio',
  footerRight: 'Balloon Decorations & Custom Cakes',
};

export function formatPrice(amount) {
  return new Intl.NumberFormat(SITE_CONFIG.currencyLocale, {
    style: 'currency',
    currency: SITE_CONFIG.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message) {
  const number = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  const baseUrl = number ? `https://wa.me/${number}` : 'https://wa.me/';
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Balloon Decoration', to: '/decorations' },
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
    title: 'Anniversary Decorations',
    desc: 'Candlelit room styling, fairy lights & floral accents.',
    linkLabel: 'Explore setups',
    to: '/decorations',
    params: { category: 'Anniversary Decorations' },
    icon: 'Heart',
  },
  {
    id: 'baby-shower',
    title: 'Baby Shower Decorations',
    desc: 'Soft sage, cream & pastel welcome arches.',
    linkLabel: 'Explore setups',
    to: '/decorations',
    params: { category: 'Baby Shower Decorations' },
    icon: 'Baby',
  },
  {
    id: 'cakes',
    title: 'Custom Cakes',
    desc: 'Scratch-baked designer, floral & Belgian chocolate cakes.',
    linkLabel: 'Browse cakes',
    to: '/cakes',
    params: null,
    icon: 'CakeSlice',
  },
];

export const DECORATION_CATEGORIES = [
  'All',
  'Birthday Decorations',
  'Anniversary Decorations',
  'Baby Shower Decorations',
  'Room Decorations',
  'Balloon Arches',
  'Balloon Backdrops',
  'Surprise Decorations',
  'Custom Event Decorations',
];

export const DECORATION_PACKAGES = [
  {
    id: 'dec-ivory-blush',
    slug: 'ivory-blush-organic-arch',
    kind: 'decoration',
    sku: 'AF-DEC-101',
    name: 'Ivory & Blush Birthday Balloon Arch',
    category: 'Birthday Decorations',
    badgeLabel: 'Birthday Decorations',
    tag: 'Signature',
    featured: true,
    price: 4999,
    image: './images/decor-ivory-blush.jpg',
    gallery: [
      './images/decor-ivory-blush.jpg',
      './images/hero-arch.jpg',
      './images/decor-champagne-arch.jpg',
    ],
    shortDesc:
      '7ft matte arch backdrop framed by 180 organic ivory, dusty rose, and champagne balloons with custom vinyl lettering.',
    fullDesc:
      'Designed as a soft, photogenic focal point for milestone birthdays, bridal lunches, and intimate gatherings at home. Each balloon is hand-sized and double-stuffed in matte ivory, dusty rose, and champagne tones to achieve a refined tonal finish that photographs calmly in natural daylight.',
    palette: 'Matte Ivory, Dusty Rose, Warm Champagne',
    dimensions: '7 ft × 5 ft arch panel (customisable width)',
    setupTime: '90 – 120 minutes on site',
    suitability: 'Indoor living rooms, dining spaces, covered terraces',
    inclusions: [
      '7 ft matte cream freestanding arch backdrop panel',
      '180 organic biodegradable latex balloons in custom blush palette',
      'Custom die-cut name or milestone vinyl lettering',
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
    name: 'Blue & Silver Birthday Backdrop',
    category: 'Balloon Backdrops',
    badgeLabel: 'Balloon Backdrops',
    tag: 'Popular',
    featured: true,
    price: 4499,
    image: './images/decor-blue-silver.jpg',
    gallery: [
      './images/decor-blue-silver.jpg',
      './images/hero-arch.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Minimalist circular ring stand dressed with 200 powder blue, slate, and brushed silver balloons for milestone birthdays.',
    fullDesc:
      'A sleek circular silhouette that leaves plenty of breathing room around neutral interiors. Our decorators layer matte powder blue, cool slate, cream, and subtle brushed silver accents around a circular ring stand for crisp symmetry in family and milestone portraits.',
    palette: 'Powder Blue, Slate, Cream, Brushed Silver',
    dimensions: '6.5 ft diameter circular ring frame',
    setupTime: '75 – 90 minutes on site',
    suitability: 'Living rooms, studio spaces, apartment celebrations',
    inclusions: [
      'Freestanding 6.5 ft circular ring stand',
      '200 organic balloons in powder blue, slate, cream, and brushed silver',
      'Weighted concealed base safe for wood and tile floors',
      'Optional fairy light thread or acrylic cake plinth add-on',
      'Punctual on-site installation and post-event packing option',
    ],
    pairWithCakeSlug: 'belgian-ganache-praline',
  },
  {
    id: 'dec-anniversary-pearl',
    slug: 'candlelit-pearl-anniversary-setup',
    kind: 'decoration',
    sku: 'AF-DEC-103',
    name: 'Romantic Anniversary Room Decoration',
    category: 'Anniversary Decorations',
    badgeLabel: 'Anniversary Decorations',
    tag: 'Romantic',
    featured: false,
    price: 3999,
    image: './images/decor-anniversary.jpg',
    gallery: [
      './images/decor-anniversary.jpg',
      './images/decor-bedroom-surprise.jpg',
      './images/cake-ivory-pearl.jpg',
    ],
    shortDesc:
      'Intimate evening styling with warm fairy lights, pearl white and rosewood balloons, white florals, and table candles.',
    fullDesc:
      'Quietly romantic rather than overstated. We transform a home dining table or suite corner with soft ceiling-floating pearl white and rosewood balloons, warm micro-LED fairy lights, white florals, and ivory table candles ready before evening arrival.',
    palette: 'Pearl White, Muted Rosewood, Warm Candlelight',
    dimensions: 'Tailored to dining table or suite corner footprint',
    setupTime: '60 – 75 minutes on site',
    suitability: 'Private dining rooms, home suites, hotel rooms',
    inclusions: [
      'Pearl white and rosewood balloon bouquet with silk ribbon tails',
      'Warm micro-LED fairy lights woven discreetly across the backdrop',
      'Fresh white floral arrangement in stoneware vessel',
      'Crisp white table linen dressing and dripless ivory taper candles',
      'Discreet surprise timing window coordinated via WhatsApp',
    ],
    pairWithCakeSlug: 'ivory-pearl-anniversary-tier',
  },
  {
    id: 'dec-sage-welcome',
    slug: 'botanical-sage-welcome-setup',
    kind: 'decoration',
    sku: 'AF-DEC-104',
    name: 'Pastel Baby Shower Balloon Arch',
    category: 'Baby Shower Decorations',
    badgeLabel: 'Baby Shower Decorations',
    tag: 'Bestseller',
    featured: true,
    price: 5499,
    image: './images/decor-sage-welcome.jpg',
    gallery: [
      './images/decor-sage-welcome.jpg',
      './images/decor-champagne-arch.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Eucalyptus sage, warm cream, and soft peach organic balloon garland around an ivory arch board with welcome easel.',
    fullDesc:
      'Created for calm, gender-neutral baby showers and daytime brunches. Soft eucalyptus sage, warm cream, and muted peach balloons drape around a matte ivory welcome arch board and pale timber easel, with preserved eucalyptus sprigs tucked in for texture.',
    palette: 'Eucalyptus Sage, Warm Cream, Soft Peach',
    dimensions: '7 ft arch board + 5 ft timber easel',
    setupTime: '90 – 120 minutes on site',
    suitability: 'Garden conservatories, bright dining rooms, boutique venues',
    inclusions: [
      'Matte ivory welcome arch board and pale timber display easel',
      'Organic garland of eucalyptus sage, warm cream, and soft peach balloons',
      'Preserved eucalyptus foliage woven throughout the garland',
      'Custom welcome message lettering prepared in advance',
      'White linen runner for gift or favour corner upon request',
    ],
    pairWithCakeSlug: 'garden-rose-atelier-cake',
  },
  {
    id: 'dec-bedroom-surprise',
    slug: 'sunlit-bedroom-surprise-styling',
    kind: 'decoration',
    sku: 'AF-DEC-105',
    name: 'Birthday Bedroom Balloon Decoration',
    category: 'Room Decorations',
    badgeLabel: 'Room Decorations',
    tag: '',
    featured: false,
    price: 2499,
    image: './images/decor-bedroom-surprise.jpg',
    gallery: [
      './images/decor-bedroom-surprise.jpg',
      './images/decor-suite-surprise.jpg',
      './images/decor-anniversary.jpg',
    ],
    shortDesc:
      'Tasteful room transformation with ceiling-draped pearl ivory and champagne balloons arranged cleanly before arrival.',
    fullDesc:
      'Designed for quiet birthday mornings and milestone surprises at home. Pearl ivory and warm champagne helium balloons drift softly across the ceiling with silk ribbon tails—zero clutter, wall-safe weights, and finished cleanly before your guest opens the door.',
    palette: 'Pearl Ivory, Warm Champagne, Soft Linen',
    dimensions: 'Flexible styling across standard bedroom ceilings',
    setupTime: '45 – 60 minutes on site',
    suitability: 'Bedrooms, master suites, cosy home apartments',
    inclusions: [
      '35 pearl ivory and warm champagne helium ceiling balloons',
      'Soft matte silk ribbon tails cut to staggered heights',
      'Bedside balloon cluster weighted with neutral fabric sacks',
      'Clean, fragrance-free setup with gentle zero-residue removal',
    ],
    pairWithCakeSlug: 'framed-keepsake-photo-cake',
  },
  {
    id: 'dec-champagne-sand-arch',
    slug: 'champagne-sand-balloon-arch',
    kind: 'decoration',
    sku: 'AF-DEC-106',
    name: 'Champagne & Gold Balloon Arch Setup',
    category: 'Balloon Arches',
    badgeLabel: 'Balloon Arches',
    tag: '',
    featured: false,
    price: 5999,
    image: './images/decor-champagne-arch.jpg',
    gallery: [
      './images/decor-champagne-arch.jpg',
      './images/hero-arch.jpg',
      './images/decor-ivory-blush.jpg',
    ],
    shortDesc:
      'Asymmetrical organic balloon arch in ivory, champagne, and blush tones paired with a pedestal cake stand.',
    fullDesc:
      'An editorial asymmetrical arch that balances organic balloon volume with open negative space. Framed in ivory, champagne, sand, and soft blush tones and anchored with a minimal pedestal stand sized for your signature cake.',
    palette: 'Ivory, Champagne, Warm Sand, Soft Blush',
    dimensions: '8 ft sweeping asymmetrical arch',
    setupTime: '90 – 120 minutes on site',
    suitability: 'Sunlit dining rooms, garden lunches, engagement dinners',
    inclusions: [
      '220 double-stuffed organic latex balloons in ivory, champagne, and blush',
      'Freestanding curved frame with concealed wall-safe weights',
      'Minimal matte pedestal cake stand styled alongside the arch',
      'Fresh eucalyptus sprigs tucked in for natural texture',
    ],
    pairWithCakeSlug: 'madagascar-vanilla-berry',
  },
  {
    id: 'dec-private-suite-surprise',
    slug: 'private-suite-surprise-package',
    kind: 'decoration',
    sku: 'AF-DEC-107',
    name: 'Romantic Room Surprise Decoration',
    category: 'Surprise Decorations',
    badgeLabel: 'Surprise Decorations',
    tag: '',
    featured: false,
    price: 3999,
    image: './images/decor-suite-surprise.jpg',
    gallery: [
      './images/decor-suite-surprise.jpg',
      './images/decor-bedroom-surprise.jpg',
      './images/decor-anniversary.jpg',
    ],
    shortDesc:
      'Coordinated discreet setup for homes or hotel rooms including ribbon-tailed balloons, fairy lights, and floral accents.',
    fullDesc:
      'Planned smoothly with concierge or household timing so the reveal stays effortless. Combines ribbon-tailed helium balloons, delicate warm fairy lights, linen table draping, ceramic risers, and subtle fresh white floral accents.',
    palette: 'Warm Champagne, Taupe, Cream, Dusty Rose',
    dimensions: 'Tailored to hotel suites or home living areas',
    setupTime: '75 – 90 minutes on site',
    suitability: 'Boutique hotels, private dining suites, home lounges',
    inclusions: [
      'Ribbon-tailed organic balloon garland and floating corner bouquet',
      'Warm battery-operated micro-LED fairy lights',
      'Linen table drape with minimalist ceramic cake and candle risers',
      'Seasonal white floral accents in matte bud vases',
      'Discreet check-in window coordinated via WhatsApp',
    ],
    pairWithCakeSlug: 'garden-rose-atelier-cake',
  },
  {
    id: 'dec-architectural-cloud',
    slug: 'bespoke-architectural-balloon-cloud',
    kind: 'decoration',
    sku: 'AF-DEC-108',
    name: 'Premium Custom Balloon Decoration',
    category: 'Custom Event Decorations',
    badgeLabel: 'Custom Event Decorations',
    tag: 'Premium',
    featured: false,
    price: 8999,
    image: './images/decor-balloon-cloud.jpg',
    gallery: [
      './images/decor-balloon-cloud.jpg',
      './images/decor-champagne-arch.jpg',
      './images/hero-arch.jpg',
    ],
    shortDesc:
      'Custom-proportioned balloon installation in sand, ivory, and muted blush with ceramic plinths for larger venues.',
    fullDesc:
      'Our fullest custom installation tailored to venue ceiling heights and architectural sightlines. Layered organic clusters in sand, warm ivory, cream, and muted blush billow beside minimalist fluted ceramic plinths for milestone dinners, brand launches, and intimate receptions.',
    palette: 'Sand, Warm Ivory, Cream, Muted Blush',
    dimensions: 'Custom venue scale (10 ft+ modular spans)',
    setupTime: '2.5 – 3 hours on site',
    suitability: 'Gallery spaces, private dining venues, intimate receptions',
    inclusions: [
      '320+ custom double-stuffed biodegradable latex balloons',
      'Bespoke modular overhead and floor-rising cloud framing',
      'Trio of matte white fluted ceramic display plinths',
      'On-site design review and full post-event strike option',
    ],
    pairWithCakeSlug: 'bespoke-palette-celebration-cake',
  },
];

export const CAKE_CATEGORIES = [
  'All',
  'Birthday Cakes',
  'Chocolate Cakes',
  'Designer Cakes',
  'Photo Cakes',
  'Anniversary Cakes',
  'Custom Cakes',
];

export const CAKES = [
  {
    id: 'cake-vanilla-berry',
    slug: 'madagascar-vanilla-berry',
    kind: 'cake',
    sku: 'AF-CAK-201',
    name: 'Classic Vanilla Berry Cake',
    category: 'Birthday Cakes',
    badgeLabel: 'Birthday Cakes',
    tag: 'Signature',
    featured: true,
    egglessAvailable: true,
    price: 1499,
    flavourShort: 'Vanilla Bean & Raspberry Compote',
    weightShort: '1.5 kg (2-Tier)',
    defaultWeightIndex: 1,
    weights: [
      { label: '1 kg (Serves 8–10)', price: 999 },
      { label: '1.5 kg (Serves 12–15)', price: 1499 },
      { label: '2 kg (Serves 18–20)', price: 1999 },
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
    name: 'Belgian Chocolate Truffle Cake',
    category: 'Chocolate Cakes',
    badgeLabel: 'Chocolate Cakes',
    tag: 'Bestseller',
    featured: true,
    egglessAvailable: true,
    price: 1099,
    flavourShort: '70% Dark Chocolate & Roasted Hazelnut',
    weightShort: '1.0 kg (6-inch)',
    defaultWeightIndex: 0,
    weights: [
      { label: '1 kg (Serves 8–10)', price: 1099 },
      { label: '1.5 kg (Serves 12–15)', price: 1599 },
      { label: '2 kg (Serves 18–20)', price: 2199 },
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
    name: 'Rose Pistachio Designer Cake',
    category: 'Designer Cakes',
    badgeLabel: 'Designer Cakes',
    tag: 'Seasonal',
    featured: true,
    egglessAvailable: true,
    price: 1799,
    flavourShort: 'Rosewater Pistachio & Mascarpone',
    weightShort: '1.5 kg (6-inch Tall)',
    defaultWeightIndex: 1,
    weights: [
      { label: '1 kg (Serves 8–10)', price: 1299 },
      { label: '1.5 kg (Serves 12–15)', price: 1799 },
      { label: '2 kg (Serves 18–20)', price: 2399 },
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
    flavourProfile: 'Roasted pistachio, delicate rosewater, whipped mascarpone',
    finish: 'Hand-textured blush buttercream with organic garden roses',
    leadTime: '72 hours notice recommended for floral sourcing',
    storage: 'Refrigerate until 30 minutes prior to cutting; remove florals before slicing',
    allergens: 'Wheat, dairy, tree nuts (pistachio), eggs (eggless available)',
    pairWithDecorSlug: 'botanical-sage-welcome-setup',
  },
  {
    id: 'cake-ivory-pearl',
    slug: 'ivory-pearl-anniversary-tier',
    kind: 'cake',
    sku: 'AF-CAK-204',
    name: 'Ivory Pearl Anniversary Cake',
    category: 'Anniversary Cakes',
    badgeLabel: 'Anniversary Cakes',
    tag: 'Romantic',
    featured: false,
    egglessAvailable: true,
    price: 2499,
    flavourShort: 'Champagne Vanilla & Strawberry Coulis',
    weightShort: '2.0 kg (2-Tier)',
    defaultWeightIndex: 1,
    weights: [
      { label: '1.5 kg (Serves 12–15)', price: 1999 },
      { label: '2 kg (Serves 18–20)', price: 2499 },
      { label: '3 kg (Serves 28–30)', price: 3499 },
    ],
    image: './images/cake-ivory-pearl.jpg',
    gallery: [
      './images/cake-ivory-pearl.jpg',
      './images/decor-anniversary.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Two-tier champagne vanilla sponge with strawberry coulis and delicate edible ivory pearls · 2.0 kg.',
    fullDesc:
      'Refined minimalism tailored for anniversaries, vow renewals, and intimate milestone dinners. Layered with bright strawberry coulis and light non-alcoholic champagne-note vanilla cream, dressed in satin ivory buttercream and tiny hand-placed sugar pearls.',
    flavourProfile: 'Champagne vanilla note, ripe strawberry coulis, cultured buttercream',
    finish: 'Satin ivory buttercream with delicate edible sugar pearls',
    leadTime: '72 hours notice recommended',
    storage: 'Store chilled; soften 35 minutes before serving',
    allergens: 'Wheat, dairy, eggs (eggless formulation available on request)',
    pairWithDecorSlug: 'candlelit-pearl-anniversary-setup',
  },
  {
    id: 'cake-keepsake-photo',
    slug: 'framed-keepsake-photo-cake',
    kind: 'cake',
    sku: 'AF-CAK-205',
    name: 'Personalised Photo Cake',
    category: 'Photo Cakes',
    badgeLabel: 'Photo Cakes',
    tag: '',
    featured: false,
    egglessAvailable: true,
    price: 899,
    flavourShort: 'Classic Red Velvet & Cream Cheese',
    weightShort: '1.0 kg (Square)',
    defaultWeightIndex: 0,
    weights: [
      { label: '1 kg (Serves 8–10)', price: 899 },
      { label: '1.5 kg (Serves 12–15)', price: 1299 },
      { label: '2 kg (Serves 18–20)', price: 1699 },
    ],
    image: './images/cake-keepsake-photo.jpg',
    gallery: [
      './images/cake-keepsake-photo.jpg',
      './images/decor-bedroom-surprise.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Square red velvet sponge with tangy cream cheese frosting and a clean edible-frame keepsake top · 1.0 kg.',
    fullDesc:
      'Our restrained editorial take on the classic photo cake. Send your cherished portrait or milestone graphic over WhatsApp and we print it onto crisp matte wafer or sugar sheet framed by delicate blush piping over tender cocoa-hinted red velvet sponge.',
    flavourProfile: 'Cocoa-hinted red velvet, tangy cream cheese frosting',
    finish: 'Square cream cheese coat with muted blush piped frame',
    leadTime: '48 hours notice (send high-resolution photo via WhatsApp)',
    storage: 'Keep chilled; avoid moisture directly on edible print surface',
    allergens: 'Wheat, dairy, eggs (eggless available)',
    pairWithDecorSlug: 'sunlit-bedroom-surprise-styling',
  },
  {
    id: 'cake-bespoke-palette',
    slug: 'bespoke-palette-celebration-cake',
    kind: 'cake',
    sku: 'AF-CAK-206',
    name: 'Custom Designer Celebration Cake',
    category: 'Custom Cakes',
    badgeLabel: 'Custom Cakes',
    tag: 'Custom',
    featured: false,
    egglessAvailable: true,
    price: 3499,
    flavourShort: 'Custom Flavour & Dietary Options',
    weightShort: '2.5 kg+ (Custom)',
    defaultWeightIndex: 0,
    weights: [
      { label: '2.5 kg (Custom Design · Serves 22–25)', price: 3499 },
      { label: '3.5 kg (Custom Design · Serves 30–35)', price: 4999 },
      { label: '4.5 kg+ (Large Custom Design)', price: 6999 },
    ],
    image: './images/cake-caramel-chamomile.jpg',
    gallery: [
      './images/cake-caramel-chamomile.jpg',
      './images/decor-balloon-cloud.jpg',
      './images/about-studio.jpg',
    ],
    shortDesc:
      'Custom multi-tier sculpture tinted to your event palette with tailored flavour and dietary notes · 2.5 kg+.',
    fullDesc:
      'Collaborate directly with our head patissier to design a tiered centerpiece shaped around your venue lighting, florals, and balloon swatches. Choose from vanilla berry, Belgian chocolate, pistachio rose, Earl Grey caramel, or custom dietary sponges.',
    flavourProfile: 'Tailored to guest preferences (eggless / reduced-sugar available)',
    finish: 'Palette-painted textured buttercream with wafer-paper pleats or florals',
    leadTime: '5 – 7 days notice recommended',
    storage: 'Delivered chilled inside insulated studio boxes',
    allergens: 'Customised per selected sponge & filling',
    pairWithDecorSlug: 'bespoke-architectural-balloon-cloud',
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
    weight: '1.0 kg Classic',
    tiers: 'Single Tier (6 in / Square)',
    servings: '10 – 12 guests',
    bestFor: 'Home birthdays & small gatherings',
  },
  {
    weight: '1.5 kg Celebration Size',
    tiers: '1 Tall or 2-Tier (4+6 in)',
    servings: '16 – 20 guests',
    bestFor: 'Baby showers & milestone lunches',
  },
  {
    weight: '2.0 kg – 2.5 kg+',
    tiers: '2-Tier / Custom Multi-Tier',
    servings: '24 – 34+ guests',
    bestFor: 'Anniversaries & venue celebrations',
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
    title: 'Champagne & Gold Balloon Arch Setup',
    category: 'Birthday',
    image: './images/decor-champagne-arch.jpg',
    caption: 'Sunlit dining room arch paired with a minimalist ivory cake table.',
    linkTo: '/item/decoration/champagne-sand-balloon-arch',
    featuredHome: true,
  },
  {
    id: 'gal-2',
    title: 'Blue & Silver Birthday Backdrop',
    category: 'Birthday',
    image: './images/decor-blue-silver.jpg',
    caption: 'Circular ring backdrop styled in slate, powder blue, and brushed silver.',
    linkTo: '/item/decoration/blue-silver-ring-backdrop',
    featuredHome: true,
  },
  {
    id: 'gal-3',
    title: 'Pastel Baby Shower Balloon Arch',
    category: 'Baby Shower',
    image: './images/decor-sage-welcome.jpg',
    caption: 'Eucalyptus sage and cream organic garland framing an ivory welcome arch.',
    linkTo: '/item/decoration/botanical-sage-welcome-setup',
    featuredHome: true,
  },
  {
    id: 'gal-4',
    title: 'Classic Vanilla Berry Cake',
    category: 'Cakes',
    image: './images/cake-vanilla-berry.jpg',
    caption: 'Two-tier Swiss meringue buttercream finished with seasonal raspberries.',
    linkTo: '/item/cake/madagascar-vanilla-berry',
    featuredHome: true,
  },
  {
    id: 'gal-5',
    title: 'Romantic Anniversary Room Decoration',
    category: 'Anniversary',
    image: './images/decor-anniversary.jpg',
    caption: 'Intimate dusk styling with ivory tapers, garden roses, and warm fairy lights.',
    linkTo: '/item/decoration/candlelit-pearl-anniversary-setup',
    featuredHome: false,
  },
  {
    id: 'gal-6',
    title: 'Belgian Chocolate Truffle Cake',
    category: 'Cakes',
    image: './images/cake-belgian-ganache.jpg',
    caption: '70% dark chocolate ganache glaze with toasted hazelnut crunch.',
    linkTo: '/item/cake/belgian-ganache-praline',
    featuredHome: false,
  },
  {
    id: 'gal-7',
    title: 'Romantic Room Surprise Decoration',
    category: 'Birthday',
    image: './images/decor-suite-surprise.jpg',
    caption: 'Warm taupe, champagne, and dusty rose styling over crisp white linen.',
    linkTo: '/item/decoration/private-suite-surprise-package',
    featuredHome: false,
  },
  {
    id: 'gal-8',
    title: 'Rose Pistachio Designer Cake',
    category: 'Cakes',
    image: './images/cake-garden-rose.jpg',
    caption: 'Hand-textured blush buttercream crowned with organic garden roses.',
    linkTo: '/item/cake/garden-rose-atelier-cake',
    featuredHome: false,
  },
  {
    id: 'gal-9',
    title: 'Birthday Bedroom Balloon Decoration',
    category: 'Anniversary',
    image: './images/decor-bedroom-surprise.jpg',
    caption: 'Pearl ivory and warm champagne ceiling balloons with soft silk ribbons.',
    linkTo: '/item/decoration/sunlit-bedroom-surprise-styling',
    featuredHome: false,
  },
  {
    id: 'gal-10',
    title: 'Ivory Pearl Anniversary Cake',
    category: 'Cakes',
    image: './images/cake-ivory-pearl.jpg',
    caption: 'Two-tier ivory buttercream accented with delicate edible sugar pearls.',
    linkTo: '/item/cake/ivory-pearl-anniversary-tier',
    featuredHome: false,
  },
  {
    id: 'gal-11',
    title: 'Premium Custom Balloon Decoration',
    category: 'Birthday',
    image: './images/decor-balloon-cloud.jpg',
    caption: 'Sand, ivory, and muted blush balloon cloud alongside fluted ceramic plinths.',
    linkTo: '/item/decoration/bespoke-architectural-balloon-cloud',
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

export const SITE_IMAGES = {
  about: './images/about-studio.jpg',
};

let CURRENT_SITE_CONTENT = {};

export function getSiteContent() {
  return CURRENT_SITE_CONTENT;
}

export function applySiteContent(content = {}) {
  CURRENT_SITE_CONTENT = content && typeof content === 'object' ? content : {};

  // Rebuild custom catalogue entries from saved admin content without duplicating them.
  for (let i = DECORATION_PACKAGES.length - 1; i >= 0; i--) if (DECORATION_PACKAGES[i].isCustom) DECORATION_PACKAGES.splice(i, 1);
  for (let i = CAKES.length - 1; i >= 0; i--) if (CAKES[i].isCustom) CAKES.splice(i, 1);

  for (const [key, saved] of Object.entries(CURRENT_SITE_CONTENT)) {
    if (!key.startsWith('product:') || !saved || typeof saved !== 'object' || saved.isCustom !== true) continue;
    const id = key.slice('product:'.length);
    const kind = saved.kind === 'cake' ? 'cake' : 'decoration';
    const name = typeof saved.name === 'string' ? saved.name.slice(0, 140) : 'New catalogue item';
    const slug = typeof saved.slug === 'string' ? saved.slug : id;
    const price = Math.max(0, Math.min(10000000, Math.round(Number(saved.price) || 0)));
    const image = typeof saved.image === 'string' ? saved.image : '';
    const category = typeof saved.category === 'string' ? saved.category.slice(0, 80) : (kind === 'cake' ? 'Custom Cakes' : 'Custom Event Decorations');
    const weights = typeof saved.weightPrices === 'string'
      ? saved.weightPrices.split('\n').map(line => line.trim()).filter(Boolean).map(line => {
          const parts = line.split('=');
          const amount = Number((parts.pop() || '').trim().replace(/[₹,]/g, ''));
          const label = parts.join('=').trim();
          return label && Number.isFinite(amount) && amount >= 0 ? { label, price: Math.round(amount) } : null;
        }).filter(Boolean)
      : [];
    const item = {
      id, slug, kind, sku: typeof saved.sku === 'string' ? saved.sku : `YS-${id.slice(-6).toUpperCase()}`,
      name, category, badgeLabel: category, tag: typeof saved.tag === 'string' ? saved.tag : '',
      featured: false, price: kind === 'cake' && weights.length ? weights[0].price : price,
      image, gallery: image ? [image] : [],
      shortDesc: typeof saved.shortDesc === 'string' ? saved.shortDesc.slice(0, 700) : '',
      fullDesc: typeof saved.fullDesc === 'string' ? saved.fullDesc.slice(0, 3000) : '',
      isCustom: true,
      themeIds: Array.isArray(saved.themeIds) ? saved.themeIds.filter(id => typeof id === 'string') : [],
    };
    if (kind === 'cake') {
      item.weights = weights.length ? weights : [{ label: '1 kg', price }];
      item.defaultWeightIndex = 0;
      item.flavourShort = typeof saved.flavourShort === 'string' ? saved.flavourShort : 'Custom flavour';
      item.weightShort = item.weights.map(w => w.label).join(', ');
      item.flavourProfile = item.flavourShort;
      item.egglessAvailable = true;
      CAKES.push(item);
      if (!CAKE_CATEGORIES.includes(category)) CAKE_CATEGORIES.push(category);
    } else {
      item.palette = '';
      item.dimensions = '';
      item.setupTime = '';
      item.suitability = '';
      item.inclusions = [];
      DECORATION_PACKAGES.push(item);
      if (!DECORATION_CATEGORIES.includes(category)) DECORATION_CATEGORIES.push(category);
    }
  }

  // Keep the combined lookup list in sync with both catalogues.
  ALL_CATALOG_ITEMS.splice(0, ALL_CATALOG_ITEMS.length, ...DECORATION_PACKAGES, ...CAKES);

  for (const item of ALL_CATALOG_ITEMS) {
    const saved = CURRENT_SITE_CONTENT[`product:${item.id}`];
    if (saved && typeof saved === 'object' && !item.isCustom) {
      if (typeof saved.name === 'string') item.name = saved.name.slice(0, 140);
      if (typeof saved.weightPrices === 'string' && Array.isArray(item.weights)) {
        const lines = saved.weightPrices.split('\n').map((line) => line.trim()).filter(Boolean);
        const parsed = lines.map((line) => {
          const parts = line.split('=');
          const price = Number((parts.pop() || '').trim().replace(/[₹,]/g, ''));
          const label = parts.join('=').trim();
          return label && Number.isFinite(price) && price >= 0 ? { label, price: Math.round(price) } : null;
        }).filter(Boolean);
        if (parsed.length) {
          item.weights = parsed;
          if (!Number.isFinite(Number(saved.price))) item.price = parsed[0].price;
        }
      }
      if (Number.isFinite(Number(saved.price))) item.price = Math.max(0, Math.min(10000000, Math.round(Number(saved.price))));
      if (typeof saved.image === 'string') {
        item.image = saved.image;
        if (Array.isArray(item.gallery) && item.gallery.length) item.gallery = [saved.image, ...item.gallery.slice(1)];
      }
      if (typeof saved.shortDesc === 'string') item.shortDesc = saved.shortDesc.slice(0, 700);
      if (typeof saved.fullDesc === 'string') item.fullDesc = saved.fullDesc.slice(0, 3000);
      if (typeof saved.tag === 'string') item.tag = saved.tag.slice(0, 40);
      if (Array.isArray(saved.themeIds)) item.themeIds = saved.themeIds.filter(id => typeof id === 'string');
    }
  }
  for (const item of GALLERY_ITEMS) {
    const saved = CURRENT_SITE_CONTENT[`gallery:${item.id}`];
    if (saved && typeof saved === 'object') {
      if (typeof saved.title === 'string') item.title = saved.title.slice(0, 140);
      if (typeof saved.caption === 'string') item.caption = saved.caption.slice(0, 500);
      if (typeof saved.image === 'string') item.image = saved.image;
    }
  }
  const about = CURRENT_SITE_CONTENT['section:about'];
  if (about && typeof about.image === 'string') SITE_IMAGES.about = about.image;
}
export function findCatalogItem(kind, slug) {
  return ALL_CATALOG_ITEMS.find(
    (item) => item.kind === kind && item.slug === slug
  );
}
