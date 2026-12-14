import type { Supplier } from "@/lib/products"

/**
 * Designer Accessories Bundle — Bags, Wallets & Hats.
 * Re-verified 14 Dec 2026: only active Fleek lots from rated sellers + EU B2B supplier.
 *
 * ⚠️ Fleek customs note: Fleek vendors ship from Pakistan (non-EU).
 * Romanian customs duty may apply on arrival: ~12% import duty + 19% VAT on declared value.
 * Factor ~20–25% extra cost on top of Fleek purchase price.
 *
 * TicDistribution: EU-registered → NO customs for Romania. MOQ €400.
 */

export type DesignerPackage = {
  id: number
  name: string
  supplier: string
  sellType: string
  grade: string
  shipping: string
  link: string
  pricePerPc?: string
  category: "Bags" | "Belts" | "Hats & Caps" | "Sunglasses" | "Wallets" | "Mixed Accessories"
  brands?: string
  phone?: string
  whatsapp?: string
  email?: string
  notes?: string
}

export const DESIGNER_PACKAGES: DesignerPackage[] = [
  {
    id: 1,
    name: "Longchamp Branded Bags",
    supplier: "Fleek (vendor: vintage bags vault)",
    sellType: "Package (16 pcs)",
    grade: "Grade ABC",
    shipping: "Ships from PK via Fleek · EU customs may apply · 20–27 working days",
    link: "https://www.joinfleek.com/products/9612349636846",
    pricePerPc: "~€30/pc · lot total ~€473 (12% discount)",
    category: "Bags",
    brands: "Longchamp",
    email: "support@joinfleek.com",
  },
  {
    id: 2,
    name: "Dooney & Bourke Handbags and Totes",
    supplier: "Fleek (vendor: vintage bags vault)",
    sellType: "Package (13 pcs)",
    grade: "Grade A/B",
    shipping: "Ships from PK via Fleek · EU customs may apply · 20–27 working days",
    link: "https://www.joinfleek.com/products/9608781168878",
    pricePerPc: "~€41/pc · lot total ~€530 (12% discount)",
    category: "Bags",
    brands: "Dooney & Bourke",
    email: "support@joinfleek.com",
    notes: "Grade AB — better quality than other lots",
  },
  {
    id: 3,
    name: "Dooney & Bourke Leather Small Handbags",
    supplier: "Fleek (vendor: vintage bags vault)",
    sellType: "Package (12 pcs)",
    grade: "Grade ABC",
    shipping: "Ships from PK via Fleek · EU customs may apply · 20–27 working days",
    link: "https://www.joinfleek.com/products/9608782676206",
    pricePerPc: "~€41/pc · lot total ~€490 (12% discount)",
    category: "Bags",
    brands: "Dooney & Bourke",
    email: "support@joinfleek.com",
  },
  {
    id: 4,
    name: "Michael Kors Handbags Wholesale (EU B2B)",
    supplier: "TicDistribution",
    sellType: "MOQ €400 · B2B account required",
    grade: "New with original packaging, tags & warranty booklets",
    shipping: "Ships from EU · NO customs for Romania · EU freight forwarding available",
    link: "https://www.ticdistribution.com/michael-kors-handbags-wholesale/",
    pricePerPc: "Login required — 10% off from €500 · 20% off from €1,000 · 25% off from €3,700",
    category: "Bags",
    brands: "Michael Kors",
    email: "ticdistribution.com/contact/",
    notes: "EU-registered = zero customs for Romania. New with original packaging. Only EU B2B source found for MK.",
  },
  {
    id: 5,
    name: "Coach Card Holder",
    supplier: "Fleek (vendor: Liquid)",
    sellType: "Package (20 pcs)",
    grade: "Grade NWOT (Never Worn Original Tags)",
    shipping: "Ships from PK via Fleek · EU customs may apply · 20–27 working days",
    link: "https://www.joinfleek.com/products/9593560858862",
    pricePerPc: "~€12/pc · lot total ~€237",
    category: "Wallets",
    brands: "Coach",
    email: "support@joinfleek.com",
    notes: "Best margin per piece — small, light, easy to ship on Vinted",
  },
  {
    id: 6,
    name: "Adidas Knit Beanie Hats",
    supplier: "Fleek",
    sellType: "Package (17 pcs)",
    grade: "Grade ABC",
    shipping: "Ships from PK via Fleek · EU customs may apply · 20–27 working days",
    link: "https://www.joinfleek.com/products/9610758619374",
    pricePerPc: "~€9/pc · lot total ~€148",
    category: "Hats & Caps",
    brands: "Adidas",
    email: "support@joinfleek.com",
  },
  {
    id: 7,
    name: "Bags Collection (live listings)",
    supplier: "Fleek",
    sellType: "Collection",
    grade: "Mix",
    shipping: "Ships via Fleek · EU customs may apply · 20–27 working days",
    link: "https://www.joinfleek.com/collections/bags",
    category: "Bags",
    notes: "Lots are one-off. Many older Coach/Guess lots have sold out, so use the collection to find current ones and check each seller's rating.",
  },
]

export const DESIGNER_TIPS: string[] = [
  "⚠️ Fleek customs: vendors ship from outside the EU. For Romania: ~12% import duty + 19% VAT on declared value. Factor ~20–25% on top of purchase price. TicDistribution (EU) has zero customs — best for Michael Kors bags.",
  "Bags: vendor 'Vintage Bags Vault' on Fleek has 4.4/5 stars from 29 reviews — the most reliable bag seller we found. Authenticity is never guaranteed on Fleek: check hardware, stitching and serial tags before listing.",
  "Avoid listing any bag as 'designer' or 'luxury' on Vinted unless you can confirm authenticity. Use 'vintage Coach bag' — Vinted's trust team flags suspicious listings.",
  "Hats resell best in autumn/winter. Nike & Adidas caps: €10–€20 on Vinted. Ralph Lauren caps: €20–€35. Buy at €6–€9/pc from Fleek lots — fastest flip in the accessories category.",
]

export type DesignerContact = {
  supplier: string
  platform: string
  contact: string
  email?: string
}

export const DESIGNER_CONTACTS: DesignerContact[] = [
  {
    supplier: "Fleek (JoinFleek)",
    platform: "EU marketplace (vendors from PK)",
    contact: "Direct purchase at joinfleek.com — buyer protection included",
    email: "support@joinfleek.com",
  },
  {
    supplier: "TicDistribution",
    platform: "EU B2B wholesale (Michael Kors)",
    contact: "ticdistribution.com — register for B2B account",
    email: "Via contact form: ticdistribution.com/contact/",
  },
]

export const DESIGNER_SUPPLIERS: Supplier[] = DESIGNER_PACKAGES.map((pkg) => ({
  name: pkg.supplier,
  category: pkg.name,
  link: pkg.link,
  moq: pkg.sellType,
  quality: /NWT|NWOT|New with/.test(pkg.grade) ? 5 : /Grade A\/B/.test(pkg.grade) ? 4 : 3,
  platform: pkg.supplier.includes("Fleek") ? "Fleek" : "Direct",
  searchKeyword: pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  route: "vintage" as const,
}))
