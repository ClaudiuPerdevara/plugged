import type { Supplier } from "@/lib/products"

/**
 * Racing & Motorsports (NASCAR, Ferrari, F1) — Mini Bundle.
 * A small, high-hype, limited-time drop. Data collected 30 Jun 2026
 * (from date_produse_racing.md). Single jackets resell €100–€300 on Depop/Vinted.
 */

export type RacingPackage = {
  id: number
  name: string
  supplier: string
  sellType: string
  grade: string
  shipping: string
  link: string
}

export const RACING_PACKAGES: RacingPackage[] = [
  { id: 1, name: "Complete Racing Jackets Collection (live listings)", supplier: "Fleek", sellType: "Bale / Package", grade: "Mix", shipping: "Included in price · 20–27 days", link: "https://www.joinfleek.com/collections/racing-jackets" },
  { id: 2, name: "10x Racing Fleece Jackets", supplier: "Fleek · Vintage Texas (4.7★ · 198 reviews)", sellType: "Package (10 pcs) · €19.79 / pc", grade: "Grade A/B", shipping: "Included in price · 20–27 days", link: "https://www.joinfleek.com/products/9697841316078" },
  { id: 3, name: "12x Upcycled Racing-Inspired Denim Jackets", supplier: "Fleek · Vintage Storm Reworks (4.6★ · 33 reviews)", sellType: "Package (12 pcs) · €18.80 / pc", grade: "Rework", shipping: "Included in price · 20–27 days", link: "https://www.joinfleek.com/products/9626229899502" },
  { id: 4, name: "10x Harley-Davidson Racing Jackets (Chase Authentics)", supplier: "Fleek · MNG Vintage (5.0★ · 18 reviews)", sellType: "Package (10 pcs) · €35.03 / pc", grade: "Mix", shipping: "Included in price · 20–27 days", link: "https://www.joinfleek.com/products/9668456612078" },
  { id: 5, name: "All racing lots from Vintage Texas (new drops)", supplier: "Fleek · Vintage Texas (4.7★ · 198 reviews)", sellType: "Seller page + reviews", grade: "A/B", shipping: "Included in price · 20–27 days", link: "https://www.joinfleek.com/vendor/vintage-texas" },
  { id: 6, name: "All racing-inspired reworks from Vintage Storm", supplier: "Fleek · Vintage Storm Reworks (4.6★ · 33 reviews)", sellType: "Seller page + reviews", grade: "Rework", shipping: "Included in price · 20–27 days", link: "https://www.joinfleek.com/vendor/vintage-storm-reworks" },
  { id: 7, name: "NASCAR Tees (bundle by the piece)", supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)", sellType: "Bundle", grade: "Mix Vintage", shipping: "Europe-based supplier · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/nascar-tees" },
]

export const RACING_TIPS: string[] = [
  "“Rework” jackets (Vintage Storm Reworks): upcycled racing-inspired jackets with patches added. Describe them honestly as reworked (not original race-worn) when you list them — buyers pay double when the jacket looks cool worn, and honest listings avoid returns.",
  "Fleek lots are one-offs and sell fast. If a lot link shows sold, open the seller page or the racing-jackets collection — the same sellers re-list similar jackets regularly.",
  "Value perception: NASCAR / racing jackets grab attention instantly. Shoot your Vinted/Depop photos on a model, in an urban setting — buyers pay double when the jacket looks cool worn.",
]

export type SupplierContact = {
  supplier: string
  platform: string
  contact: string
}

export const RACING_CONTACTS: SupplierContact[] = [
  { supplier: "JoinFleek (Fleek)", platform: "International marketplace", contact: "Direct chat with sellers via the Fleek messaging system" },
  { supplier: "Vintage Wholesale Europe", platform: "Own website", contact: "vintagewholesaleeurope.com" },
]

export const RACING_SUPPLIERS: Supplier[] = RACING_PACKAGES.map((pkg) => ({
  name: pkg.supplier,
  category: pkg.name,
  link: pkg.link,
  moq: pkg.sellType,
  quality: /Premium|A/.test(pkg.grade) ? 5 : 4,
  platform: pkg.supplier.includes("Fleek") ? "Fleek" : "Direct",
  searchKeyword: pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  route: "vintage" as const,
}))
