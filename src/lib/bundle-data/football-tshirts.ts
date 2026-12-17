import type { Supplier } from "@/lib/products"

export type FootballTshirtPackage = {
  id: number
  name: string
  supplier: string
  packagePrice: string
  perPiece: string
  grade: string
  shipping: string
  link: string
}

export type SupplierNote = {
  supplier: string
  region: string
  bestFor: string
  note: string
  contact?: string
}

/** 8 wholesale packages — links re-verified in stock on 17 Dec 2026; ratings from Trustpilot / Fleek. */
export const FOOTBALL_TSHIRTS_PACKAGES: FootballTshirtPackage[] = [
  {
    id: 1,
    name: "9x Nike Sports Jersey T-Shirts",
    supplier: "Fleek · Fabtex (4.7★ · 178 reviews)",
    packagePrice: "~€61",
    perPiece: "€6.73 / pc",
    grade: "A / B",
    shipping: "Shipping included! · 20–27 days",
    link: "https://www.joinfleek.com/products/9672493727982",
  },
  {
    id: 2,
    name: "RV5326 Branded Sportswear Jerseys",
    supplier: "Fleek · Raziq Vintage (4.8★ · 510 reviews)",
    packagePrice: "See page",
    perPiece: "€6.48 / pc",
    grade: "A / B",
    shipping: "Shipping included! · 20–27 days",
    link: "https://www.joinfleek.com/products/9621520974062",
  },
  {
    id: 3,
    name: "5x Authentic Football Jerseys Mix",
    supplier: "Fleek · drip.uz (4.7★ · 79 reviews)",
    packagePrice: "~€90",
    perPiece: "€17.91 / pc",
    grade: "Mix",
    shipping: "Shipping included! · 20–27 days",
    link: "https://www.joinfleek.com/products/8727037051118",
  },
  {
    id: 4,
    name: "Football & Sports Jerseys Collection (live listings)",
    supplier: "Fleek",
    packagePrice: "Varies",
    perPiece: "Varies by lot",
    grade: "Mix",
    shipping: "Shipping included! · 20–27 days",
    link: "https://www.joinfleek.com/collections/jerseys",
  },
  {
    id: 5,
    name: "10x Branded Jerseys (football / sport)",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    packagePrice: "~€151",
    perPiece: "~€15 / pc",
    grade: "A / B",
    shipping: "Europe-based supplier · shipping calculated at checkout",
    link: "https://vintagewholesaleeurope.com/products/branded-jerseys",
  },
  {
    id: 6,
    name: "€3/kg Box of Football Tops",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    packagePrice: "~€136",
    perPiece: "By the kilo",
    grade: "Mix",
    shipping: "Europe-based supplier · shipping calculated at checkout",
    link: "https://vintagewholesaleeurope.com/products/3-per-kilo-box-football-top",
  },
  {
    id: 7,
    name: "Sport Jerseys Mix (NBA / NFL / Football)",
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    packagePrice: "See page",
    perPiece: "Varies",
    grade: "A / B",
    shipping: "Europe-based supplier · shipping calculated at checkout",
    link: "https://vintagesuppliers1989.com/products/sport-jerseys-mix-nba-nfl-football-grade-a-b",
  },
  {
    id: 8,
    name: "20x Branded Polos Mix",
    supplier: "SP Vintage Wholesale (3.9★ · 457 Trustpilot)",
    packagePrice: "€159.50",
    perPiece: "€7.97 / pc",
    grade: "Mix Premium",
    shipping: "Calculated at checkout (ships from Spain/EU)",
    link: "https://spvintagewholesale.com/en/products/mix-polos-de-marca",
  },
]

export const FOOTBALL_TSHIRTS_NOTES: SupplierNote[] = [
  {
    supplier: "Vintage Wholesale Europe",
    region: "Europe",
    bestFor: "Jerseys by the piece or by the kilo",
    note: "4.4★ on Trustpilot from 467 reviews. Prices were converted from RON at ~5.45 per €, so always confirm the final price at checkout.",
    contact: "vintagewholesaleeurope.com",
  },
  {
    supplier: "Vintage Suppliers 1989",
    region: "EU",
    bestFor: "Mixed NBA / NFL / football jerseys",
    note: "3.7★ on Trustpilot from 611 reviews. Grade A/B mix, so expect some pieces with minor wear.",
    contact: "vintagesuppliers1989.com",
  },
  {
    supplier: "SP Vintage Wholesale",
    region: "Spain",
    bestFor: "Premium branded polos & tees",
    note: "3.9★ on Trustpilot from 457 reviews. Fast EU delivery; shipping is calculated at checkout.",
    contact: "spvintagewholesale.com/en/pages/contact",
  },
  {
    supplier: "Fleek (Fabtex, Raziq Vintage, drip.uz)",
    region: "Intl.",
    bestFor: "Cheapest per piece — shipping included",
    note: "Lots are one-off and sell out. Parcels ship from outside Europe (20–27 days) and customs may apply on arrival. If a lot is gone, open the jerseys collection.",
    contact: "Via Fleek platform chat",
  },
]

/** Maps the wholesale packages onto the generic Supplier shape for catalog use. */
export const FOOTBALL_TSHIRTS_SUPPLIERS: Supplier[] =
  FOOTBALL_TSHIRTS_PACKAGES.map((pkg) => ({
    name: pkg.supplier,
    category: pkg.name,
    link: pkg.link,
    moq: pkg.perPiece,
    quality: pkg.grade.includes("A") ? 5 : 4,
    platform:
      pkg.supplier.includes("Fleek")
        ? "Fleek"
        : "Direct",
    searchKeyword: pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    route: "vintage",
  }))
