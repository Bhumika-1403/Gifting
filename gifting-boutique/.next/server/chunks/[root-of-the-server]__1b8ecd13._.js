module.exports = [
"[project]/.next-internal/server/app/api/products/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/node:fs [external] (node:fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:fs", () => require("node:fs"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[project]/src/lib/catalog/seedData.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SEED_PRODUCTS",
    ()=>SEED_PRODUCTS
]);
const SEED_PRODUCTS = [
    {
        id: "prod-diary-couple",
        slug: "eternal-story-couple-memory-diary",
        name: "Eternal Story Couple Memory Diary",
        subtitle: "Linen hardcover · Gold foil · Photo spreads",
        description: "Hand-bound in warm champagne linen, this bespoke couple diary holds your milestones, Polaroid snapshots, handwritten letters, and little inside jokes—thoughtfully composed by our studio from your uploaded photos and notes.",
        priceInr: 1499,
        compareAtInr: 1799,
        images: [
            "/images/diary-couple.jpg",
            "/images/diary-custom.jpg"
        ],
        category: "personalised-diaries",
        relationships: [
            "partner",
            "for-her",
            "for-him"
        ],
        occasions: [
            "anniversaries",
            "valentines-day",
            "weddings",
            "just-because"
        ],
        isPersonalisable: true,
        personalisationHint: "Custom names, milestone date, theme & photo uploads",
        hamperEligible: true,
        hamperCategory: "diaries",
        variants: [
            {
                id: "v-cover",
                label: "Cover Personalisation (A5 · 160 Pages)",
                priceDeltaInr: 0,
                stock: 24
            },
            {
                id: "v-full",
                label: "Full Custom Memory Edition (Photo Spreads)",
                priceDeltaInr: 1000,
                stock: 18
            }
        ],
        stock: 42,
        isBestseller: true,
        badge: "Signature Personalised",
        createdAt: "2026-12-01T10:00:00Z"
    },
    {
        id: "prod-diary-birthday",
        slug: "chapters-of-you-birthday-diary",
        name: "Chapters of You Birthday Diary",
        subtitle: "Warm ivory linen · Pressed floral accents",
        description: "Designed to celebrate another golden year—include birthday letters from friends and family, childhood snapshots, and favourite moments curated into an heirloom keepsake book.",
        priceInr: 1299,
        compareAtInr: 1499,
        images: [
            "/images/diary-custom.jpg",
            "/images/diary-couple.jpg"
        ],
        category: "personalised-diaries",
        relationships: [
            "for-her",
            "for-him",
            "best-friend",
            "mom",
            "dad",
            "everyone-special"
        ],
        occasions: [
            "birthdays",
            "friendship",
            "just-because"
        ],
        isPersonalisable: true,
        personalisationHint: "Recipient name, age/year, heartfelt notes & photos",
        hamperEligible: true,
        hamperCategory: "diaries",
        variants: [
            {
                id: "v-cover",
                label: "Cover Personalisation",
                priceDeltaInr: 0,
                stock: 30
            },
            {
                id: "v-full",
                label: "Full Memory Diary (Up to 25 Photos)",
                priceDeltaInr: 900,
                stock: 20
            }
        ],
        stock: 50,
        isBestseller: true,
        badge: "Bestseller",
        createdAt: "2026-12-01T10:05:00Z"
    },
    {
        id: "prod-diary-travel",
        slug: "wanderlust-linen-travel-diary",
        name: "Wanderlust Linen Travel Diary",
        subtitle: "Camel-beige linen · Keepsake boarding-pass pockets",
        description: "For the storyteller who collects sunsets and ticket stubs. Personalised with their name and destinations, featuring thick acid-free cotton pages, map spreads, and photo pockets.",
        priceInr: 1399,
        images: [
            "/images/diary-travel.jpg",
            "/images/diary-custom.jpg"
        ],
        category: "personalised-diaries",
        relationships: [
            "for-him",
            "for-her",
            "best-friend",
            "partner",
            "dad"
        ],
        occasions: [
            "birthdays",
            "friendship",
            "just-because",
            "fathers-day"
        ],
        isPersonalisable: true,
        personalisationHint: "Monogram, travel quote & optional photo pages",
        hamperEligible: true,
        hamperCategory: "diaries",
        variants: [
            {
                id: "v-cover",
                label: "Cover Monogram + Map Endpapers",
                priceDeltaInr: 0,
                stock: 22
            },
            {
                id: "v-full",
                label: "Full Trip Memory Book",
                priceDeltaInr: 950,
                stock: 14
            }
        ],
        stock: 36,
        isBestseller: false,
        badge: "Travel Edition",
        createdAt: "2026-12-01T10:10:00Z"
    },
    {
        id: "prod-hamper-velvet-rose",
        slug: "velvet-rose-keepsake-hamper",
        name: "The Velvet Rose Keepsake Hamper",
        subtitle: "Curated box · Preserved blooms · Truffles · Diary",
        description: "Our signature ivory keepsake box curated with a personalised linen mini-diary, hand-painted botanical wish jar, artisanal rose-pistachio chocolates, and a hand-tied preserved floral posy.",
        priceInr: 2899,
        compareAtInr: 3299,
        images: [
            "/images/hamper-luxury.jpg",
            "/images/hero-gifting.jpg"
        ],
        category: "handmade-hampers",
        relationships: [
            "for-her",
            "partner",
            "mom",
            "best-friend"
        ],
        occasions: [
            "birthdays",
            "anniversaries",
            "valentines-day",
            "mothers-day",
            "weddings"
        ],
        isPersonalisable: true,
        personalisationHint: "Name on diary + custom wax-sealed note card",
        hamperEligible: false,
        variants: [
            {
                id: "v-sig",
                label: "Signature Edition (4 Treasures)",
                priceDeltaInr: 0,
                stock: 16
            },
            {
                id: "v-grand",
                label: "Grand Edition (+ Preserved Rose Bouquet)",
                priceDeltaInr: 700,
                stock: 10
            }
        ],
        stock: 26,
        isBestseller: true,
        badge: "Signature Hamper",
        createdAt: "2026-12-01T10:15:00Z"
    },
    {
        id: "prod-hamper-cozy-evening",
        slug: "warm-evening-artisan-hamper",
        name: "Warm Evening Artisan Hamper",
        subtitle: "Soy candle · Spiced cocoa · Linen journal · Lavender",
        description: "Crafted for slow Sunday mornings and quiet comfort. Pairs our hand-poured vanilla-amber ceramic soy candle with gourmet hot cocoa, a linen pocket notebook, and dried lavender.",
        priceInr: 2199,
        images: [
            "/images/hamper-cozy.jpg",
            "/images/hero-gifting.jpg"
        ],
        category: "handmade-hampers",
        relationships: [
            "mom",
            "best-friend",
            "for-her",
            "for-him",
            "everyone-special"
        ],
        occasions: [
            "just-because",
            "mothers-day",
            "birthdays",
            "festive-celebrations"
        ],
        isPersonalisable: true,
        personalisationHint: "Custom ribbon tag & handwritten note inside",
        hamperEligible: false,
        variants: [
            {
                id: "v-std",
                label: "Standard Cozy Box",
                priceDeltaInr: 0,
                stock: 19
            },
            {
                id: "v-deluxe",
                label: "Deluxe (+ Personalised Mug & Truffles)",
                priceDeltaInr: 550,
                stock: 12
            }
        ],
        stock: 31,
        isBestseller: true,
        badge: "Cozy Favourite",
        createdAt: "2026-12-01T10:20:00Z"
    },
    {
        id: "prod-jar-wish",
        slug: "hand-painted-botanical-wish-jar",
        name: "Hand-Painted Botanical Memory & Wish Jar",
        subtitle: "Frosted glass · 30 rolled kraft notes · Fairy glow",
        description: "Each frosted glass jar is individually hand-painted with delicate muted-rose florals and gold leaf highlights. Includes 30 pre-rolled kraft memory scrolls ready for your custom messages.",
        priceInr: 899,
        compareAtInr: 1099,
        images: [
            "/images/jar-handpainted.jpg",
            "/images/lifestyle-idea.jpg"
        ],
        category: "hand-painted-jars",
        relationships: [
            "best-friend",
            "partner",
            "for-her",
            "mom",
            "everyone-special"
        ],
        occasions: [
            "birthdays",
            "friendship",
            "anniversaries",
            "valentines-day",
            "just-because"
        ],
        isPersonalisable: true,
        personalisationHint: "Custom jar label + up to 5 custom note prompts",
        hamperEligible: true,
        hamperCategory: "jars",
        variants: [
            {
                id: "v-30",
                label: "30 Rolled Memory Notes + Cork Lid",
                priceDeltaInr: 0,
                stock: 28
            },
            {
                id: "v-60-led",
                label: "60 Notes + Warm Fairy Lights Lid",
                priceDeltaInr: 250,
                stock: 20
            }
        ],
        stock: 48,
        isBestseller: true,
        badge: "Handcrafted",
        createdAt: "2026-12-01T10:25:00Z"
    },
    {
        id: "prod-jar-gratitude",
        slug: "golden-hour-gratitude-painted-jar",
        name: "Golden Hour Hand-Painted Gratitude Jar",
        subtitle: "Warm amber brushwork · Custom brass tag",
        description: "A thoughtful keepsake jar brushed with warm terracotta and champagne florals—ideal for Mother's Day, Father's Day, or milestones where words mean everything.",
        priceInr: 949,
        images: [
            "/images/jar-handpainted.jpg"
        ],
        category: "hand-painted-jars",
        relationships: [
            "mom",
            "dad",
            "everyone-special",
            "best-friend"
        ],
        occasions: [
            "mothers-day",
            "fathers-day",
            "birthdays",
            "festive-celebrations"
        ],
        isPersonalisable: true,
        personalisationHint: "Engraved tag name & recipient title",
        hamperEligible: true,
        hamperCategory: "jars",
        variants: [
            {
                id: "v-std",
                label: "Standard Jar (350 ml)",
                priceDeltaInr: 0,
                stock: 18
            },
            {
                id: "v-tall",
                label: "Tall Heirloom Jar (500 ml)",
                priceDeltaInr: 200,
                stock: 14
            }
        ],
        stock: 32,
        isBestseller: false,
        createdAt: "2026-12-01T10:30:00Z"
    },
    {
        id: "prod-bouquet-blush",
        slug: "blush-garden-rose-linen-bouquet",
        name: "Blush Garden Rose & Eucalyptus Bouquet",
        subtitle: "Preserved & fresh-look stems · Cotton paper wrap",
        description: "Soft blush pink roses, ivory spray blooms, and fragrant eucalyptus hand-wrapped in textured ivory cotton paper with a trailing champagne silk ribbon.",
        priceInr: 1199,
        images: [
            "/images/flowers-bouquet.jpg",
            "/images/hero-gifting.jpg"
        ],
        category: "flowers-bouquets",
        relationships: [
            "for-her",
            "partner",
            "mom",
            "best-friend",
            "everyone-special"
        ],
        occasions: [
            "valentines-day",
            "anniversaries",
            "birthdays",
            "mothers-day",
            "weddings"
        ],
        isPersonalisable: true,
        personalisationHint: "Complimentary calligraphed ribbon tag",
        hamperEligible: true,
        hamperCategory: "flowers",
        variants: [
            {
                id: "v-mini",
                label: "Hamper Posy Size (7 Stems)",
                priceDeltaInr: -350,
                stock: 25
            },
            {
                id: "v-classic",
                label: "Classic Hand-Tied Bouquet (14 Stems)",
                priceDeltaInr: 0,
                stock: 22
            },
            {
                id: "v-luxe",
                label: "Luxe Preserved Forever Bouquet",
                priceDeltaInr: 650,
                stock: 15
            }
        ],
        stock: 62,
        isBestseller: true,
        badge: "Artisan Florals",
        createdAt: "2026-12-01T10:35:00Z"
    },
    {
        id: "prod-bouquet-ivory",
        slug: "champagne-meadow-dried-floral-posy",
        name: "Champagne Meadow Dried Floral Posy",
        subtitle: "Long-lasting dried bunny tails & cream roses",
        description: "Designed to stay beautiful for months—preserved cream blooms, dried bunny tails, and baby's breath styled to slip gracefully into a hamper or stand in a bedside vase.",
        priceInr: 699,
        images: [
            "/images/flowers-bouquet.jpg"
        ],
        category: "flowers-bouquets",
        relationships: [
            "for-her",
            "mom",
            "best-friend",
            "everyone-special"
        ],
        occasions: [
            "just-because",
            "friendship",
            "festive-celebrations",
            "weddings"
        ],
        isPersonalisable: false,
        hamperEligible: true,
        hamperCategory: "flowers",
        variants: [
            {
                id: "v-posy",
                label: "Petite Hamper Posy",
                priceDeltaInr: 0,
                stock: 34
            },
            {
                id: "v-vase",
                label: "Posy + Ceramic Bud Vase",
                priceDeltaInr: 350,
                stock: 16
            }
        ],
        stock: 50,
        isBestseller: false,
        createdAt: "2026-12-01T10:40:00Z"
    },
    {
        id: "prod-choc-rose-pistachio",
        slug: "rose-pistachio-artisan-praline-box",
        name: "Rose & Roasted Pistachio Praline Box",
        subtitle: "Hand-tempered Belgian dark & ivory chocolate",
        description: "Small-batch artisanal pralines infused with Iranian pistachio, Kashmiri saffron, and edible rose petals, presented in our signature champagne keepsake drawer box.",
        priceInr: 799,
        images: [
            "/images/chocolates-artisan.jpg"
        ],
        category: "chocolates",
        relationships: [
            "for-her",
            "for-him",
            "partner",
            "mom",
            "dad",
            "best-friend",
            "everyone-special"
        ],
        occasions: [
            "festive-celebrations",
            "valentines-day",
            "birthdays",
            "anniversaries",
            "just-because"
        ],
        isPersonalisable: true,
        personalisationHint: "Custom belly-band message on box",
        hamperEligible: true,
        hamperCategory: "chocolates",
        variants: [
            {
                id: "v-9",
                label: "Box of 9 Assorted Pralines",
                priceDeltaInr: 0,
                stock: 45
            },
            {
                id: "v-16",
                label: "Box of 16 Grand Assortment",
                priceDeltaInr: 450,
                stock: 30
            }
        ],
        stock: 75,
        isBestseller: true,
        badge: "Small-Batch",
        createdAt: "2026-12-01T10:45:00Z"
    },
    {
        id: "prod-choc-sea-salt",
        slug: "salted-caramel-espresso-truffles",
        name: "Salted Caramel & Roasted Espresso Truffles",
        subtitle: "70% single-origin dark ganache · Cocoa dusted",
        description: "Velvety dark chocolate ganache truffles balanced with Maldon sea salt caramel and single-estate Arabica espresso. A refined pairing for him, dads, and colleagues.",
        priceInr: 649,
        images: [
            "/images/chocolates-artisan.jpg"
        ],
        category: "chocolates",
        relationships: [
            "for-him",
            "dad",
            "everyone-special",
            "partner",
            "best-friend"
        ],
        occasions: [
            "fathers-day",
            "birthdays",
            "festive-celebrations",
            "just-because"
        ],
        isPersonalisable: false,
        hamperEligible: true,
        hamperCategory: "chocolates",
        variants: [
            {
                id: "v-8",
                label: "8 Truffles Keepsake Tin",
                priceDeltaInr: 0,
                stock: 40
            },
            {
                id: "v-14",
                label: "14 Truffles Gift Box",
                priceDeltaInr: 350,
                stock: 24
            }
        ],
        stock: 64,
        isBestseller: false,
        createdAt: "2026-12-01T10:50:00Z"
    },
    {
        id: "prod-card-wax-seal",
        slug: "deckle-edge-wax-sealed-greeting-card",
        name: "Deckle-Edge Wax-Sealed Greeting Card",
        subtitle: "350gsm cotton paper · Hand-printed message inside",
        description: "Handmade cotton rag greeting card featuring delicate botanical blind debossing, a personalised message printed or hand-lettered inside, and a real muted-rose wax seal.",
        priceInr: 299,
        images: [
            "/images/cards-personalised.jpg"
        ],
        category: "greeting-cards",
        relationships: [
            "for-her",
            "for-him",
            "partner",
            "best-friend",
            "mom",
            "dad",
            "everyone-special"
        ],
        occasions: [
            "birthdays",
            "anniversaries",
            "valentines-day",
            "weddings",
            "friendship",
            "mothers-day",
            "fathers-day",
            "just-because"
        ],
        isPersonalisable: true,
        personalisationHint: "Recipient name + custom message printed inside",
        hamperEligible: true,
        hamperCategory: "cards",
        variants: [
            {
                id: "v-ivory",
                label: "Warm Ivory + Blush Wax Seal",
                priceDeltaInr: 0,
                stock: 80
            },
            {
                id: "v-floral",
                label: "Pressed Flower Edition + Gold Seal",
                priceDeltaInr: 100,
                stock: 50
            }
        ],
        stock: 130,
        isBestseller: false,
        badge: "Hand-Finished",
        createdAt: "2026-12-01T10:55:00Z"
    },
    {
        id: "prod-photo-walnut-frame",
        slug: "heirloom-walnut-brass-photo-frame",
        name: "Heirloom Walnut & Brass Photo Keepsake",
        subtitle: "Includes archival matte print of your uploaded photo",
        description: "Minimalist solid walnut frame accented with a brushed brass nameplate. Upload your favourite memory photo and a meaningful date—we print, mount, and gift-wrap it ready to display.",
        priceInr: 1149,
        images: [
            "/images/photo-frame-keepsake.jpg"
        ],
        category: "photo-gifts",
        relationships: [
            "mom",
            "dad",
            "partner",
            "for-him",
            "for-her",
            "best-friend"
        ],
        occasions: [
            "anniversaries",
            "fathers-day",
            "mothers-day",
            "birthdays",
            "weddings"
        ],
        isPersonalisable: true,
        personalisationHint: "Upload 1 high-res photo + engraved caption/date",
        hamperEligible: true,
        hamperCategory: "keepsakes",
        variants: [
            {
                id: "v-5x7",
                label: "Desk Size (5×7 in)",
                priceDeltaInr: 0,
                stock: 26
            },
            {
                id: "v-8x10",
                label: "Gallery Size (8×10 in)",
                priceDeltaInr: 400,
                stock: 18
            }
        ],
        stock: 44,
        isBestseller: true,
        badge: "Photo Personalised",
        createdAt: "2026-12-01T11:00:00Z"
    },
    {
        id: "prod-photo-polaroid-string",
        slug: "polaroid-memory-reel-linen-box",
        name: "20 Polaroid Memory Prints in Linen Box",
        subtitle: "Thick matte art stock · Custom captions below each print",
        description: "Turn 20 camera-roll moments into tactile retro keepsakes. Includes wooden mini-clips, natural jute twine, and a champagne keepsake sleeve embossed with your chosen title.",
        priceInr: 749,
        images: [
            "/images/diary-couple.jpg",
            "/images/photo-frame-keepsake.jpg"
        ],
        category: "photo-gifts",
        relationships: [
            "best-friend",
            "partner",
            "for-her",
            "for-him",
            "everyone-special"
        ],
        occasions: [
            "birthdays",
            "friendship",
            "anniversaries",
            "valentines-day",
            "just-because"
        ],
        isPersonalisable: true,
        personalisationHint: "Box title + photo uploads",
        hamperEligible: true,
        hamperCategory: "keepsakes",
        variants: [
            {
                id: "v-20",
                label: "Set of 20 Prints + Twine & Clips",
                priceDeltaInr: 0,
                stock: 40
            },
            {
                id: "v-36",
                label: "Set of 36 Prints + Linen Box",
                priceDeltaInr: 300,
                stock: 28
            }
        ],
        stock: 68,
        isBestseller: false,
        createdAt: "2026-12-01T11:05:00Z"
    },
    {
        id: "prod-keepsake-candle",
        slug: "ivory-ceramic-amber-rose-candle",
        name: "Ivory Ceramic Damask Rose & Amber Candle",
        subtitle: "Hand-poured soy wax · 45-hour clean burn",
        description: "Poured into a reusable matte cream ceramic vessel with notes of soft damask rose, warm vanilla bean, and sandalwood. Customisable label with their name or a short wish.",
        priceInr: 699,
        images: [
            "/images/hamper-cozy.jpg"
        ],
        category: "curated-keepsakes",
        relationships: [
            "for-her",
            "mom",
            "best-friend",
            "everyone-special"
        ],
        occasions: [
            "just-because",
            "mothers-day",
            "festive-celebrations",
            "birthdays",
            "weddings"
        ],
        isPersonalisable: true,
        personalisationHint: "Custom name/title on minimalist label",
        hamperEligible: true,
        hamperCategory: "keepsakes",
        variants: [
            {
                id: "v-180",
                label: "180g Ceramic Vessel",
                priceDeltaInr: 0,
                stock: 38
            },
            {
                id: "v-300",
                label: "300g Twin-Wick Vessel",
                priceDeltaInr: 400,
                stock: 22
            }
        ],
        stock: 60,
        isBestseller: false,
        createdAt: "2026-12-01T11:10:00Z"
    },
    {
        id: "prod-hamper-gentleman",
        slug: "heritage-gentleman-curated-box",
        name: "Heritage Gentleman Curated Gift Box",
        subtitle: "Walnut photo frame · Travel diary · Espresso truffles",
        description: "Thoughtfully tailored for fathers, partners, brothers, and mentors. Brings together our camel linen travel diary, solid walnut photo frame, and dark espresso truffles.",
        priceInr: 2699,
        images: [
            "/images/diary-travel.jpg",
            "/images/photo-frame-keepsake.jpg"
        ],
        category: "handmade-hampers",
        relationships: [
            "for-him",
            "dad",
            "partner",
            "everyone-special"
        ],
        occasions: [
            "fathers-day",
            "birthdays",
            "anniversaries",
            "festive-celebrations"
        ],
        isPersonalisable: true,
        personalisationHint: "Monogram initials + engraved frame note",
        hamperEligible: false,
        variants: [
            {
                id: "v-std",
                label: "Signature 3-Piece Box",
                priceDeltaInr: 0,
                stock: 15
            },
            {
                id: "v-brass",
                label: "Grand Box (+ Brass Pen & Wax Card)",
                priceDeltaInr: 450,
                stock: 12
            }
        ],
        stock: 27,
        isBestseller: false,
        badge: "For Him & Dad",
        createdAt: "2026-12-01T11:15:00Z"
    }
];
}),
"[project]/src/lib/db/sqlite.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getDb",
    ()=>getDb
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:fs [external] (node:fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__url__external__node$3a$sqlite__ = __turbopack_context__.x("node:sqlite", ()=>require("node:sqlite"), true);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2f$seedData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalog/seedData.ts [app-route] (ecmascript)");
;
;
;
;
let dbInstance = null;
function resolveDatabasePath() {
    const configured = process.env.DATABASE_PATH || "./data/boutique.db";
    return __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].isAbsolute(configured) ? configured : __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), configured);
}
function getDb() {
    if (dbInstance) {
        return dbInstance;
    }
    const dbPath = resolveDatabasePath();
    const dir = __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].dirname(dbPath);
    if (!__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].existsSync(dir)) {
        __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$fs__$5b$external$5d$__$28$node$3a$fs$2c$__cjs$29$__["default"].mkdirSync(dir, {
            recursive: true
        });
    }
    const db = new __TURBOPACK__url__external__node$3a$sqlite__["DatabaseSync"](dbPath);
    db.exec("PRAGMA journal_mode = WAL;");
    db.exec("PRAGMA foreign_keys = ON;");
    db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      description TEXT NOT NULL,
      price_inr INTEGER NOT NULL,
      compare_at_inr INTEGER,
      images_json TEXT NOT NULL,
      category TEXT NOT NULL,
      relationships_json TEXT NOT NULL,
      occasions_json TEXT NOT NULL,
      is_personalisable INTEGER NOT NULL DEFAULT 0,
      personalisation_hint TEXT,
      hamper_eligible INTEGER NOT NULL DEFAULT 0,
      hamper_category TEXT,
      variants_json TEXT NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      is_bestseller INTEGER NOT NULL DEFAULT 0,
      badge TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      order_number TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      shipping_address_json TEXT NOT NULL,
      gift_message TEXT,
      items_json TEXT NOT NULL,
      subtotal_inr INTEGER NOT NULL,
      discount_inr INTEGER NOT NULL DEFAULT 0,
      coupon_code TEXT,
      delivery_charge_inr INTEGER NOT NULL DEFAULT 0,
      total_inr INTEGER NOT NULL,
      payment_provider TEXT NOT NULL DEFAULT 'razorpay',
      payment_status TEXT NOT NULL,
      order_status TEXT NOT NULL,
      razorpay_order_id TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS custom_gift_requests (
      id TEXT PRIMARY KEY,
      request_number TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      recipient_for TEXT NOT NULL,
      occasion TEXT NOT NULL,
      budget_inr TEXT NOT NULL,
      gift_description TEXT NOT NULL,
      preferred_delivery_date TEXT,
      reference_images_json TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);
    const countRow = db.prepare("SELECT COUNT(*) as cnt FROM products").get();
    if (!countRow || Number(countRow.cnt) === 0) {
        const insert = db.prepare(`
      INSERT INTO products (
        id, slug, name, subtitle, description, price_inr, compare_at_inr,
        images_json, category, relationships_json, occasions_json,
        is_personalisable, personalisation_hint, hamper_eligible, hamper_category,
        variants_json, stock, is_bestseller, badge, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
        for (const p of __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2f$seedData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SEED_PRODUCTS"]){
            insert.run(p.id, p.slug, p.name, p.subtitle, p.description, p.priceInr, p.compareAtInr ?? null, JSON.stringify(p.images), p.category, JSON.stringify(p.relationships), JSON.stringify(p.occasions), p.isPersonalisable ? 1 : 0, p.personalisationHint ?? null, p.hamperEligible ? 1 : 0, p.hamperCategory ?? null, JSON.stringify(p.variants), p.stock, p.isBestseller ? 1 : 0, p.badge ?? null, p.createdAt);
        }
    }
    dbInstance = db;
    return db;
}
}),
"[project]/src/lib/db/repositories/productRepo.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createProductAdmin",
    ()=>createProductAdmin,
    "getProductBySlug",
    ()=>getProductBySlug,
    "listProducts",
    ()=>listProducts,
    "updateProductAdmin",
    ()=>updateProductAdmin
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$sqlite$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db/sqlite.ts [app-route] (ecmascript)");
;
;
function mapRowToProduct(row) {
    return {
        id: String(row.id),
        slug: String(row.slug),
        name: String(row.name),
        subtitle: String(row.subtitle),
        description: String(row.description),
        priceInr: Number(row.price_inr),
        compareAtInr: row.compare_at_inr ? Number(row.compare_at_inr) : undefined,
        images: JSON.parse(String(row.images_json)),
        category: String(row.category),
        relationships: JSON.parse(String(row.relationships_json)),
        occasions: JSON.parse(String(row.occasions_json)),
        isPersonalisable: Boolean(row.is_personalisable),
        personalisationHint: row.personalisation_hint ? String(row.personalisation_hint) : undefined,
        hamperEligible: Boolean(row.hamper_eligible),
        hamperCategory: row.hamper_category ? String(row.hamper_category) : undefined,
        variants: JSON.parse(String(row.variants_json)),
        stock: Number(row.stock),
        isBestseller: Boolean(row.is_bestseller),
        badge: row.badge ? String(row.badge) : undefined,
        createdAt: String(row.created_at)
    };
}
function listProducts(filters = {}) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$sqlite$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])();
    const rows = db.prepare("SELECT * FROM products ORDER BY created_at ASC").all();
    let products = rows.map(mapRowToProduct);
    if (filters.category && filters.category !== "all") {
        products = products.filter((p)=>p.category === filters.category);
    }
    if (filters.relationship && filters.relationship !== "all") {
        products = products.filter((p)=>p.relationships.includes(filters.relationship));
    }
    if (filters.occasion && filters.occasion !== "all") {
        products = products.filter((p)=>p.occasions.includes(filters.occasion));
    }
    if (filters.personalisable) {
        products = products.filter((p)=>p.isPersonalisable);
    }
    if (filters.hamperEligible) {
        products = products.filter((p)=>p.hamperEligible);
    }
    if (filters.bestsellers) {
        products = products.filter((p)=>p.isBestseller);
    }
    if (filters.search && filters.search.trim()) {
        const q = filters.search.trim().toLowerCase();
        products = products.filter((p)=>p.name.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.occasions.some((o)=>o.toLowerCase().includes(q)) || p.relationships.some((r)=>r.toLowerCase().includes(q)));
    }
    switch(filters.sort){
        case "price-asc":
            products.sort((a, b)=>a.priceInr - b.priceInr);
            break;
        case "price-desc":
            products.sort((a, b)=>b.priceInr - a.priceInr);
            break;
        case "newest":
            products.sort((a, b)=>b.createdAt.localeCompare(a.createdAt));
            break;
        default:
            products.sort((a, b)=>Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)));
    }
    return products;
}
function getProductBySlug(slug) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$sqlite$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])();
    const row = db.prepare("SELECT * FROM products WHERE slug = ?").get(slug);
    return row ? mapRowToProduct(row) : null;
}
function updateProductAdmin(id, patch) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$sqlite$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])();
    const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
    if (!existing) return null;
    const current = mapRowToProduct(existing);
    const nextPrice = patch.priceInr ?? current.priceInr;
    const nextStock = patch.stock ?? current.stock;
    const nextBestseller = patch.isBestseller ?? current.isBestseller;
    const nextBadge = patch.badge !== undefined ? patch.badge : current.badge;
    db.prepare(`UPDATE products SET price_inr = ?, stock = ?, is_bestseller = ?, badge = ? WHERE id = ?`).run(nextPrice, nextStock, nextBestseller ? 1 : 0, nextBadge ?? null, id);
    const updated = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
    return updated ? mapRowToProduct(updated) : null;
}
function createProductAdmin(input) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$sqlite$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])();
    const id = `prod-${__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["default"].randomUUID().slice(0, 8)}`;
    const slugBase = input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const slug = `${slugBase}-${id.slice(-4)}`;
    const now = new Date().toISOString();
    const product = {
        id,
        slug,
        name: input.name,
        subtitle: input.subtitle,
        description: input.description,
        priceInr: input.priceInr,
        images: [
            input.image || "/images/hero-gifting.jpg"
        ],
        category: input.category,
        relationships: [
            "everyone-special"
        ],
        occasions: [
            "just-because",
            "birthdays"
        ],
        isPersonalisable: Boolean(input.isPersonalisable),
        hamperEligible: Boolean(input.hamperEligible),
        variants: [
            {
                id: "v-std",
                label: "Standard Edition",
                priceDeltaInr: 0,
                stock: input.stock
            }
        ],
        stock: input.stock,
        isBestseller: false,
        badge: "New Arrival",
        createdAt: now
    };
    db.prepare(`
    INSERT INTO products (
      id, slug, name, subtitle, description, price_inr, compare_at_inr,
      images_json, category, relationships_json, occasions_json,
      is_personalisable, personalisation_hint, hamper_eligible, hamper_category,
      variants_json, stock, is_bestseller, badge, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(product.id, product.slug, product.name, product.subtitle, product.description, product.priceInr, null, JSON.stringify(product.images), product.category, JSON.stringify(product.relationships), JSON.stringify(product.occasions), product.isPersonalisable ? 1 : 0, null, product.hamperEligible ? 1 : 0, null, JSON.stringify(product.variants), product.stock, 0, product.badge ?? null, product.createdAt);
    return product;
}
}),
"[project]/src/app/api/products/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$repositories$2f$productRepo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db/repositories/productRepo.ts [app-route] (ecmascript)");
;
;
async function GET(request) {
    const { searchParams } = new URL(request.url);
    const products = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$repositories$2f$productRepo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listProducts"])({
        category: searchParams.get("category") ?? undefined,
        relationship: searchParams.get("relationship") ?? undefined,
        occasion: searchParams.get("occasion") ?? undefined,
        search: searchParams.get("search") ?? undefined,
        personalisable: searchParams.get("personalisable") === "true",
        hamperEligible: searchParams.get("hamperEligible") === "true",
        bestsellers: searchParams.get("bestsellers") === "true",
        sort: searchParams.get("sort") ?? "featured"
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        products
    });
}
async function POST(request) {
    try {
        const adminToken = process.env.ADMIN_ACCESS_TOKEN?.trim();
        if (adminToken) {
            const provided = request.headers.get("x-admin-token");
            if (provided !== adminToken) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: "Unauthorized"
                }, {
                    status: 401
                });
            }
        }
        const body = await request.json();
        if (!body.name || !body.priceInr || !body.category) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Product name, priceInr, and category are required."
            }, {
                status: 400
            });
        }
        const created = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2f$repositories$2f$productRepo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createProductAdmin"])({
            name: body.name.trim(),
            subtitle: body.subtitle?.trim() || "Handcrafted boutique piece",
            description: body.description?.trim() || "Thoughtfully curated and finished to order at BRAND NAME.",
            priceInr: Number(body.priceInr),
            category: body.category,
            stock: Number(body.stock ?? 10),
            isPersonalisable: Boolean(body.isPersonalisable),
            hamperEligible: Boolean(body.hamperEligible),
            image: body.image
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            product: created
        }, {
            status: 201
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error instanceof Error ? error.message : "Failed to create product"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1b8ecd13._.js.map