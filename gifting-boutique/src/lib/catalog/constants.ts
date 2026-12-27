import type {
  CouponDefinition,
  DiaryType,
  HamperBoxOption,
  HamperPackagingOption,
  OccasionTag,
  ProductCategory,
  RelationshipTag,
} from "../types";

export const BRAND_NAME = "BRAND NAME";

export const RELATIONSHIP_CARDS: {
  slug: RelationshipTag;
  title: string;
  subtitle: string;
  image: string;
}[] = [
  {
    slug: "for-her",
    title: "For Her",
    subtitle: "Delicate florals, keepsake diaries & rosy hampers",
    image: "/images/flowers-bouquet.jpg",
  },
  {
    slug: "for-him",
    title: "For Him",
    subtitle: "Monogrammed journals, artisan truffles & travel keepsakes",
    image: "/images/diary-travel.jpg",
  },
  {
    slug: "best-friend",
    title: "For Your Best Friend",
    subtitle: "Inside-joke memory books & hand-painted wish jars",
    image: "/images/jar-handpainted.jpg",
  },
  {
    slug: "partner",
    title: "For Your Partner",
    subtitle: "Couple memory diaries, love notes & romantic boxes",
    image: "/images/diary-couple.jpg",
  },
  {
    slug: "mom",
    title: "For Mom",
    subtitle: "Warm letters, botanical keepsakes & timeless tea hampers",
    image: "/images/hamper-cozy.jpg",
  },
  {
    slug: "dad",
    title: "For Dad",
    subtitle: "Classic leather-touch diaries, framed photos & fine treats",
    image: "/images/photo-frame-keepsake.jpg",
  },
  {
    slug: "everyone-special",
    title: "For Everyone Special",
    subtitle: "Colleagues, siblings & bespoke thoughtful surprises",
    image: "/images/hamper-luxury.jpg",
  },
];

export const OCCASION_CARDS: {
  slug: OccasionTag;
  title: string;
  tagline: string;
  image: string;
}[] = [
  {
    slug: "birthdays",
    title: "Birthdays",
    tagline: "Milestone diaries, blooms & celebratory hampers",
    image: "/images/hero-gifting.jpg",
  },
  {
    slug: "anniversaries",
    title: "Anniversaries",
    tagline: "Chapters of your story, bound in linen & gold",
    image: "/images/diary-couple.jpg",
  },
  {
    slug: "valentines-day",
    title: "Valentine's Day",
    tagline: "Love letters, blush roses & dark pralines",
    image: "/images/flowers-bouquet.jpg",
  },
  {
    slug: "weddings",
    title: "Weddings",
    tagline: "Heirloom trousseaus & bespoke couple keepsakes",
    image: "/images/hamper-luxury.jpg",
  },
  {
    slug: "friendship",
    title: "Friendship",
    tagline: "Snapshots, hand-painted jars & shared laughter",
    image: "/images/jar-handpainted.jpg",
  },
  {
    slug: "mothers-day",
    title: "Mother's Day",
    tagline: "Gentle rituals & handwritten gratitude cards",
    image: "/images/cards-personalised.jpg",
  },
  {
    slug: "fathers-day",
    title: "Father's Day",
    tagline: "Framed moments & timeless keepsake boxes",
    image: "/images/photo-frame-keepsake.jpg",
  },
  {
    slug: "just-because",
    title: "Just Because",
    tagline: "Quiet surprises for ordinary days made memorable",
    image: "/images/hamper-cozy.jpg",
  },
  {
    slug: "festive-celebrations",
    title: "Festive Celebrations",
    tagline: "Artisanal hampers crafted for warm gatherings",
    image: "/images/chocolates-artisan.jpg",
  },
];

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  "personalised-diaries": "Personalised Diaries",
  "greeting-cards": "Personalised Greeting Cards",
  "photo-gifts": "Custom Photo Gifts",
  "handmade-hampers": "Handmade Hampers",
  "hand-painted-jars": "Hand-Painted Jars",
  "flowers-bouquets": "Flowers & Bouquets",
  chocolates: "Artisanal Chocolates",
  "curated-keepsakes": "Curated Keepsakes",
};

export const DIARY_TYPES: {
  id: DiaryType;
  title: string;
  subtitle: string;
  basePriceInr: number;
  fullCustomExtraInr: number;
  image: string;
  suggestedPrompts: string[];
}[] = [
  {
    id: "birthday",
    title: "Birthday Diary",
    subtitle: "Wishes, milestone photos & letters from everyone who loves them.",
    basePriceInr: 1299,
    fullCustomExtraInr: 900,
    image: "/images/diary-custom.jpg",
    suggestedPrompts: ["Birth year highlights", "21 / 25 / 30 reasons we adore you", "Letter pages"],
  },
  {
    id: "anniversary",
    title: "Anniversary Diary",
    subtitle: "Year-by-year chapters celebrating how far you've come together.",
    basePriceInr: 1499,
    fullCustomExtraInr: 1000,
    image: "/images/diary-couple.jpg",
    suggestedPrompts: ["First date timeline", "Favourite trips", "Vows & promises"],
  },
  {
    id: "couple",
    title: "Couple Memory Diary",
    subtitle: "Intimate polaroid spreads, song lyrics, dates & love notes.",
    basePriceInr: 1499,
    fullCustomExtraInr: 1000,
    image: "/images/diary-couple.jpg",
    suggestedPrompts: ["How we met", "Our little rituals", "Future bucket list"],
  },
  {
    id: "best-friend",
    title: "Best Friend Diary",
    subtitle: "Inside jokes, late-night memories & snapshots of your friendship.",
    basePriceInr: 1249,
    fullCustomExtraInr: 850,
    image: "/images/diary-custom.jpg",
    suggestedPrompts: ["Core memories", "Unfiltered quotes", "Friendship timeline"],
  },
  {
    id: "travel",
    title: "Travel Memory Diary",
    subtitle: "Boarding-pass pockets, city checklists & photo-journal spreads.",
    basePriceInr: 1399,
    fullCustomExtraInr: 950,
    image: "/images/diary-travel.jpg",
    suggestedPrompts: ["Destination map", "Itinerary notes", "Postcard pockets"],
  },
  {
    id: "custom-memory",
    title: "Custom Memory Diary",
    subtitle: "Designed completely around your story, theme & uploaded memories.",
    basePriceInr: 1599,
    fullCustomExtraInr: 1100,
    image: "/images/diary-custom.jpg",
    suggestedPrompts: ["Family heirloom", "Graduation keepsake", "Long-distance letters"],
  },
];

export const DIARY_THEMES = [
  "Warm Ivory & Gold Foil",
  "Soft Blush & Pressed Florals",
  "Champagne Minimalist Linen",
  "Vintage Kraft & Wax Seals",
  "Muted Rose Romantic",
  "Walnut Heritage Classic",
];

export const HAMPER_BOX_OPTIONS: HamperBoxOption[] = [
  {
    id: "petite-keepsake",
    name: "Petite Keepsake Box",
    subtitle: "Ideal for 2–3 intimate treasures & a handwritten note.",
    capacityLabel: "Up to 3 items",
    maxItems: 3,
    basePriceInr: 299,
    dimensions: "22 × 18 × 10 cm",
    image: "/images/hamper-cozy.jpg",
  },
  {
    id: "signature-atelier",
    name: "Signature Atelier Box",
    subtitle: "Our bestselling linen-textured rigid keepsake box.",
    capacityLabel: "Up to 5 items",
    maxItems: 5,
    basePriceInr: 499,
    dimensions: "30 × 24 × 12 cm",
    image: "/images/hamper-luxury.jpg",
  },
  {
    id: "grand-heirloom",
    name: "Grand Heirloom Trunk",
    subtitle: "Generous woven & ivory trunk for milestone celebrations.",
    capacityLabel: "Up to 8 items",
    maxItems: 8,
    basePriceInr: 799,
    dimensions: "38 × 30 × 15 cm",
    image: "/images/hero-gifting.jpg",
  },
];

export const HAMPER_PACKAGING_OPTIONS: HamperPackagingOption[] = [
  {
    id: "champagne-silk",
    name: "Ivory Tissue & Champagne Silk Ribbon",
    description: "Includes hand-tied satin bow & wax-sealed outer sleeve.",
    priceInr: 0,
    swatchHex: "#E5D5C3",
  },
  {
    id: "blush-botanical",
    name: "Blush Linen Wrap & Dried Baby's Breath",
    description: "Pressed floral tuck-in with muted rose cotton ribbon.",
    priceInr: 149,
    swatchHex: "#E8C5C1",
  },
  {
    id: "heirloom-wax",
    name: "Monogrammed Sleeve & Custom Wax Seal",
    description: "Recipient's initial embossed on the gift wrap band.",
    priceInr: 249,
    swatchHex: "#8B6F5C",
  },
];

export const COUPONS: CouponDefinition[] = [
  {
    code: "WELCOME10",
    description: "10% off your first thoughtful gift order",
    type: "percent",
    value: 10,
    minOrderInr: 999,
  },
  {
    code: "PERSONAL15",
    description: "₹250 off personalised hampers & diaries above ₹2,000",
    type: "flat",
    value: 250,
    minOrderInr: 2000,
  },
  {
    code: "FREESHIP",
    description: "Complimentary insured boutique delivery",
    type: "free-shipping",
    value: 0,
    minOrderInr: 499,
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    author: "Ananya S. (Demo Review)",
    location: "Mumbai",
    giftPurchased: "Couple Memory Diary — Full Customisation",
    rating: 5,
    quote:
      "I uploaded 24 polaroids and half-written notes from the last three years, and the final diary brought my partner to tears. Every page felt intentional and warm.",
  },
  {
    id: "t2",
    author: "Rohan K. (Demo Review)",
    location: "Bengaluru",
    giftPurchased: "Build Your Own Anniversary Hamper",
    rating: 5,
    quote:
      "Being able to pair a hand-painted wish jar with dark rose chocolates and a linen diary inside one champagne box saved me hours and looked straight out of Pinterest.",
  },
  {
    id: "t3",
    author: "Meera & Dev (Demo Review)",
    location: "New Delhi",
    giftPurchased: "Tell Us Your Idea — Bespoke Gift",
    rating: 5,
    quote:
      "We only had a rough moodboard for our mom's 60th birthday. They turned our family recipes and childhood photos into the most graceful keepsake hamper.",
  },
  {
    id: "t4",
    author: "Kavya N. (Demo Review)",
    location: "Pune",
    giftPurchased: "Best Friend Hand-Painted Wish Jar",
    rating: 5,
    quote:
      "The packaging alone feels like opening a love letter—soft ivory paper, real wax seal, and delicate brushwork on the jar. Truly unmatched attention to detail.",
  },
];

export const INSTAGRAM_GALLERY = [
  {
    id: "ig1",
    image: "/images/hero-gifting.jpg",
    caption: "Morning light & ribbon-tied birthday surprises.",
    tag: "@brandname.gifting",
  },
  {
    id: "ig2",
    image: "/images/diary-couple.jpg",
    caption: "Binding three years of polaroids into linen.",
    tag: "Couple Memory Diaries",
  },
  {
    id: "ig3",
    image: "/images/jar-handpainted.jpg",
    caption: "365 tiny notes tucked inside hand-painted glass.",
    tag: "Handmade Studio",
  },
  {
    id: "ig4",
    image: "/images/flowers-bouquet.jpg",
    caption: "Blush garden roses wrapped in cotton & silk.",
    tag: "Fresh & Preserved Blooms",
  },
  {
    id: "ig5",
    image: "/images/cards-personalised.jpg",
    caption: "Deckle-edge cotton notes sealed in muted rose wax.",
    tag: "Hand-Calligraphed",
  },
  {
    id: "ig6",
    image: "/images/lifestyle-idea.jpg",
    caption: "Inside our custom gifting desk — tell us your idea.",
    tag: "Bespoke Atelier",
  },
];
