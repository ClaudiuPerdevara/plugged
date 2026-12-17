import type { Supplier } from "@/lib/products"

/**
 * Ralph Lauren Mini Bundle — Polo Ralph Lauren cable knits, polos, shirts, chinos.
 * All links re-verified 17 Dec 2026. Ratings: Trustpilot (own sites) / Fleek seller ratings.
 * Suppliers: Fleek (rated sellers), SP Vintage (Spain), Vintage Wholesale Europe, Vintage Suppliers 1989.
 */

export type RalphLaurenPackage = {
  id: string
  name: string
  supplier: string
  supplierCountry: string
  euBased: boolean
  sellType: "exact" | "representative" | "by-weight" | "pre-order"
  grade: "A" | "A/B" | "B" | "new" | "mixed"
  moq: number
  moqUnit: "pcs" | "kg" | "lot"
  pricePerPc: number
  totalLotPrice?: number
  lotSize?: number
  category: "knitwear-cable" | "knitwear-quarter-zip" | "knitwear-round-neck" | "polo-shirts" | "shirts-oxford" | "fleece-zip" | "chino-trousers" | "mixed-lot" | "sweatshirts"
  inStock: boolean
  link: string
  phone?: string
  whatsapp?: string
  email?: string
  notes: string
  shipping: string
}

export const RALPH_LAUREN_PACKAGES: RalphLaurenPackage[] = [
  {
    id: "fleek-rl-sweaters-reunion",
    name: "Ralph Lauren Mixed Sweaters (9 pcs, exact photos)",
    supplier: "Fleek · Reunion 31 (4.8★ · 75 reviews)",
    supplierCountry: "INTL",
    euBased: false,
    sellType: "exact",
    grade: "A/B",
    moq: 9,
    moqUnit: "pcs",
    pricePerPc: 24.08,
    totalLotPrice: 216.7,
    lotSize: 9,
    category: "knitwear-cable",
    inStock: true,
    link: "https://www.joinfleek.com/products/9536253427950",
    notes: "Exact bundle with photos (sizes S–XXL). Price shown in USD on Fleek. Re-checked in stock 17 Dec 2026.",
    shipping: "Shipping included in price. Ships from outside the EU: customs/VAT may apply on arrival (20–27 days).",
  },
  {
    id: "fleek-rl-polos-pickup-royal",
    name: "Polo Ralph Lauren Polo Shirts (10 pcs)",
    supplier: "Fleek · Pickup Royal Collection (4.6★ · 18 reviews)",
    supplierCountry: "INTL",
    euBased: false,
    sellType: "representative",
    grade: "A/B",
    moq: 10,
    moqUnit: "pcs",
    pricePerPc: 9.46,
    totalLotPrice: 94.6,
    lotSize: 10,
    category: "polo-shirts",
    inStock: true,
    link: "https://www.joinfleek.com/products/9625841828078",
    notes: "Solid & striped polos with pony logo, sizes S–XXL. Price shown in GBP on Fleek. One buyer noted mixed grading, so inspect on arrival.",
    shipping: "Shipping included in price. Ships from outside the EU: customs/VAT may apply on arrival (20–27 days).",
  },
  {
    id: "fleek-rl-polos-house-of-wears",
    name: "Ralph Lauren Polo Shirts Lot",
    supplier: "Fleek · House of Wears (4.7★ · 91 reviews)",
    supplierCountry: "INTL",
    euBased: false,
    sellType: "representative",
    grade: "A/B",
    moq: 20,
    moqUnit: "pcs",
    pricePerPc: 8.84,
    category: "polo-shirts",
    inStock: true,
    link: "https://www.joinfleek.com/products/9626211090670",
    notes: "~€8.84/pc at last check, 20 pcs per lot. Re-checked in stock 17 Dec 2026.",
    shipping: "Shipping included in price. Ships from outside the EU: customs/VAT may apply on arrival (20–27 days).",
  },
  {
    id: "fleek-rl-shirts-house-of-wears",
    name: "Ralph Lauren Button-Up Shirts Lot",
    supplier: "Fleek · House of Wears (4.7★ · 91 reviews)",
    supplierCountry: "INTL",
    euBased: false,
    sellType: "representative",
    grade: "A/B",
    moq: 1,
    moqUnit: "lot",
    pricePerPc: 12.37,
    category: "shirts-oxford",
    inStock: true,
    link: "https://www.joinfleek.com/products/9632685752558",
    notes: "~€12.37/pc at last check. Re-checked in stock 17 Dec 2026.",
    shipping: "Shipping included in price. Ships from outside the EU: customs/VAT may apply on arrival (20–27 days).",
  },
  {
    id: "fleek-rl-shorts-authentic-vintage",
    name: "Ralph Lauren Shorts Lot",
    supplier: "Fleek · Authentic Vintage (4.9★ · 81 reviews)",
    supplierCountry: "INTL",
    euBased: false,
    sellType: "representative",
    grade: "A/B",
    moq: 1,
    moqUnit: "lot",
    pricePerPc: 0,
    category: "mixed-lot",
    inStock: true,
    link: "https://www.joinfleek.com/products/9712334930158",
    notes: "Summer shorts lot — check lot page for piece count and price. Re-checked in stock 17 Dec 2026.",
    shipping: "Shipping included in price. Ships from outside the EU: customs/VAT may apply on arrival (20–27 days).",
  },
  {
    id: "fleek-rl-collection",
    name: "Ralph Lauren Collection (live listings)",
    supplier: "Fleek",
    supplierCountry: "INTL",
    euBased: false,
    sellType: "representative",
    grade: "mixed",
    moq: 1,
    moqUnit: "lot",
    pricePerPc: 0,
    category: "mixed-lot",
    inStock: true,
    link: "https://www.joinfleek.com/collections/ralph-lauren",
    notes: "Open this when a single lot sells out — new RL lots from rated sellers appear daily.",
    shipping: "Shipping included in price. Ships from outside the EU: customs/VAT may apply on arrival (20–27 days).",
  },
  {
    id: "spvintage-rl-box-15kg",
    name: "Ralph Lauren Reseller Box 15kg",
    supplier: "SP Vintage Wholesale (3.9★ · 457 Trustpilot)",
    supplierCountry: "ES",
    euBased: true,
    sellType: "by-weight",
    grade: "A",
    moq: 15,
    moqUnit: "kg",
    pricePerPc: 9.0,
    totalLotPrice: 472.45,
    lotSize: 50,
    category: "mixed-lot",
    inStock: true,
    link: "https://spvintagewholesale.com/en/products/ralph-lauren-reseller-box-15kg",
    notes: "Spain (EU) so no customs for Romania. Mixed RL: shirts, knitwear, polos, jackets. In stock 17 Dec 2026. Check the page for current promos.",
    shipping: "Ships from Spain (EU). 3–7 days within EU.",
  },
  {
    id: "spvintage-rl-box-7kg",
    name: "Ralph Lauren Vintage Starter Box 7kg (pre-order)",
    supplier: "SP Vintage Wholesale (3.9★ · 457 Trustpilot)",
    supplierCountry: "ES",
    euBased: true,
    sellType: "pre-order",
    grade: "A",
    moq: 7,
    moqUnit: "kg",
    pricePerPc: 9.5,
    totalLotPrice: 176.35,
    lotSize: 24,
    category: "mixed-lot",
    inStock: true,
    link: "https://spvintagewholesale.com/en/products/ralph-lauren-reseller-box",
    notes: "Good starter order to test quality. Listed as pre-order on 14 Dec 2026.",
    shipping: "Ships from Spain (EU). 3–7 days within EU.",
  },
  {
    id: "spvintage-rl-polos",
    name: "Polos Ralph Lauren (Mix, 20+ pcs)",
    supplier: "SP Vintage Wholesale (3.9★ · 457 Trustpilot)",
    supplierCountry: "ES",
    euBased: true,
    sellType: "representative",
    grade: "A",
    moq: 20,
    moqUnit: "pcs",
    pricePerPc: 0,
    category: "polo-shirts",
    inStock: true,
    link: "https://spvintagewholesale.com/en/products/polos-ralph-lauren",
    notes: "Premium polo mix. In stock 17 Dec 2026.",
    shipping: "Ships from Spain (EU). 3–7 days within EU.",
  },
  {
    id: "spvintage-rl-lacoste-box",
    name: "Ralph Lauren & Lacoste Reseller Box 15kg",
    supplier: "SP Vintage Wholesale (3.9★ · 457 Trustpilot)",
    supplierCountry: "ES",
    euBased: true,
    sellType: "pre-order",
    grade: "A",
    moq: 15,
    moqUnit: "kg",
    pricePerPc: 0,
    category: "mixed-lot",
    inStock: true,
    link: "https://spvintagewholesale.com/en/products/ralph-lauren-lacoste-reseller-box-15kg",
    notes: "Pre-order on 14 Dec 2026.",
    shipping: "Ships from Spain (EU). 3–7 days within EU.",
  },
  {
    id: "vwe-lauren-mix",
    name: "Lauren Ralph Lauren Mix (10 pcs, ~€6 / pc)",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    supplierCountry: "EU",
    euBased: true,
    sellType: "representative",
    grade: "A/B",
    moq: 10,
    moqUnit: "pcs",
    pricePerPc: 6.05,
    totalLotPrice: 60.5,
    lotSize: 10,
    category: "mixed-lot",
    inStock: true,
    link: "https://vintagewholesaleeurope.com/products/lauren-ralph-lauren-mix",
    notes: "Converted from RON (~5.45 per €) — confirm final price at checkout. In stock 17 Dec 2026.",
    shipping: "Ships from Europe · shipping calculated at checkout.",
  },
  {
    id: "vwe-branded-sweaters",
    name: "30x Branded Sweaters incl. Ralph Lauren",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    supplierCountry: "EU",
    euBased: true,
    sellType: "representative",
    grade: "A/B",
    moq: 30,
    moqUnit: "pcs",
    pricePerPc: 7.87,
    totalLotPrice: 236,
    lotSize: 30,
    category: "knitwear-round-neck",
    inStock: true,
    link: "https://vintagewholesaleeurope.com/products/30x-branded-sweaters",
    notes: "30 pcs ~€236 (10 pcs ~€81). Mix of brands incl. Ralph Lauren; confirm price at checkout.",
    shipping: "Ships from Europe · shipping calculated at checkout.",
  },
  {
    id: "vwe-rl-shirts",
    name: "Lauren Ralph Lauren Shirts",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    supplierCountry: "EU",
    euBased: true,
    sellType: "representative",
    grade: "A/B",
    moq: 10,
    moqUnit: "pcs",
    pricePerPc: 0,
    category: "shirts-oxford",
    inStock: true,
    link: "https://vintagewholesaleeurope.com/products/lauren-ralph-lauren-shirts",
    notes: "In stock 17 Dec 2026.",
    shipping: "Ships from Europe · shipping calculated at checkout.",
  },
  {
    id: "vwe-rl-chinos",
    name: "Oversized Ralph Lauren Chinos",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    supplierCountry: "EU",
    euBased: true,
    sellType: "representative",
    grade: "A/B",
    moq: 10,
    moqUnit: "pcs",
    pricePerPc: 0,
    category: "chino-trousers",
    inStock: true,
    link: "https://vintagewholesaleeurope.com/products/oversized-ralph-lauren-chinos",
    notes: "In stock 17 Dec 2026.",
    shipping: "Ships from Europe · shipping calculated at checkout.",
  },
  {
    id: "vs1989-rl-polo",
    name: "30x Ralph Lauren Polos",
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    supplierCountry: "EU",
    euBased: true,
    sellType: "representative",
    grade: "A/B",
    moq: 30,
    moqUnit: "pcs",
    pricePerPc: 0,
    category: "polo-shirts",
    inStock: true,
    link: "https://vintagesuppliers1989.com/products/30x-ralph-lauren-polo",
    notes: "In stock 17 Dec 2026.",
    shipping: "Ships from Europe · shipping calculated at checkout.",
  },
  {
    id: "vs1989-rl-sweater",
    name: "Ralph Lauren Sweaters",
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    supplierCountry: "EU",
    euBased: true,
    sellType: "representative",
    grade: "B",
    moq: 10,
    moqUnit: "pcs",
    pricePerPc: 0,
    category: "knitwear-cable",
    inStock: true,
    link: "https://vintagesuppliers1989.com/products/ralph-lauren-sweater",
    notes: "In stock 17 Dec 2026. Check page for grade and per-piece price.",
    shipping: "Ships from Europe · shipping calculated at checkout.",
  },
  {
    id: "vs1989-rl-wool-sweaters",
    name: "10x Ralph Lauren Sweaters (shrunk wool)",
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    supplierCountry: "EU",
    euBased: true,
    sellType: "representative",
    grade: "B",
    moq: 10,
    moqUnit: "pcs",
    pricePerPc: 0,
    category: "knitwear-round-neck",
    inStock: true,
    link: "https://vintagesuppliers1989.com/products/10x-ralph-lauren-sweaters-shrunk-wool",
    notes: "Shrunk wool = smaller sizes; list as 'XS/S' honestly. In stock 17 Dec 2026.",
    shipping: "Ships from Europe · shipping calculated at checkout.",
  },
  {
    id: "vs1989-rl-mix",
    name: "30x Ralph Lauren Mix",
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    supplierCountry: "EU",
    euBased: true,
    sellType: "representative",
    grade: "mixed",
    moq: 30,
    moqUnit: "pcs",
    pricePerPc: 0,
    category: "mixed-lot",
    inStock: true,
    link: "https://vintagesuppliers1989.com/products/30x-ralph-lauren-mix",
    notes: "In stock 17 Dec 2026.",
    shipping: "Ships from Europe · shipping calculated at checkout.",
  },
]

export const RALPH_LAUREN_TIPS: string[] = [
  "🏆 Cable knits are the crown jewel: buy at €23–€35/pc, resell €40–€110 on Vinted. The Reunion 31 sweater lot on Fleek has exact photos of every piece — the safest way to buy knitwear online.",
  "✅ Zero-customs picks for Romania: SP Vintage (Spain) reseller boxes and Vintage Wholesale Europe / Vintage Suppliers 1989 by the piece.",
  "⚠️ Fleek ships from outside the EU: factor ~12% import duty + 19% VAT on declared value. Fleek lots are one-off — if a link shows sold, open the Ralph Lauren collection link.",
  "📸 Photograph knitwear folded on linen or on a wooden hanger. Use keywords 'old money', 'preppy', 'quiet luxury', 'cable knit vintage' in Vinted titles.",
  "🔍 Authenticity: check labels, stitching and the RN number on every piece before listing — mixed lots can include fakes.",
  "🎯 Recommended first order: SP Vintage 7kg starter box (~€176) to test quality, plus the Fleek Reunion 31 knitwear lot.",
]

export type SupplierContact = {
  supplier: string
  platform: string
  country: string
  euBased: boolean
  contact: string
  phone?: string
  whatsapp?: string
  email?: string
}

export const RALPH_LAUREN_CONTACTS: SupplierContact[] = [
  { supplier: "Fleek (JoinFleek)", platform: "International marketplace", country: "INTL", euBased: false, contact: "Direct purchase at joinfleek.com — buyer protection included", email: "support@joinfleek.com" },
  { supplier: "SP Vintage Wholesale", platform: "Own website (Spain, EU) · 3.9★ · 457 Trustpilot", country: "ES", euBased: true, contact: "spvintagewholesale.com/en/pages/contact" },
  { supplier: "Vintage Wholesale Europe", platform: "Own website · 4.4★ · 467 Trustpilot", country: "EU", euBased: true, contact: "vintagewholesaleeurope.com" },
  { supplier: "Vintage Suppliers 1989", platform: "Own website · 3.7★ · 611 Trustpilot", country: "EU", euBased: true, contact: "vintagesuppliers1989.com" },
]

// Legacy type alias for backward compatibility
export type RalphLaurenPackageLegacy = {
  id: number
  name: string
  supplier: string
  sellType: string
  grade: string
  shipping: string
  link: string
  pricePerPc?: string
  category: "knitwear" | "polo-shirts" | "oxford-shirts" | "fleece" | "chinos" | "mixed"
}

export const RALPH_LAUREN_SUPPLIERS: Supplier[] = RALPH_LAUREN_PACKAGES.map((pkg) => ({
  name: pkg.supplier,
  category: pkg.name,
  link: pkg.link,
  moq: `${pkg.moq} ${pkg.moqUnit}`,
  quality: pkg.grade === "new" ? 5 : pkg.grade === "A" ? 5 : pkg.grade === "A/B" ? 4 : 3,
  platform: pkg.supplier.includes("Fleek") ? "Fleek" : "Direct",
  searchKeyword: pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  route: "vintage" as const,
}))
