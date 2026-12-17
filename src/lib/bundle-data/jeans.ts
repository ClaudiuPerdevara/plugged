import type { Supplier } from "@/lib/products"

export type JeansPackage = {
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

/** 10 vintage & hip-hop baggy denim packages — links re-verified in stock 17 Dec 2026; supplier ratings from Trustpilot / Fleek. */
export const JEANS_PACKAGES: JeansPackage[] = [
  { id: 1, name: "50x Lee & Levi's Jeans Bundle", supplier: "Fleek · HD Vintage (4.8★ · 47 reviews)", packagePrice: "~€340", perPiece: "€6.79 / pc", grade: "Mix", shipping: "Shipping included · 20–27 days", link: "https://www.joinfleek.com/products/9685745533166" },
  { id: 2, name: "10x Y2K Flared Jeans", supplier: "Fleek · 5th Era Thrift (4.9★ · 182 reviews)", packagePrice: "~€96", perPiece: "€9.61 / pc", grade: "Mix", shipping: "Shipping included · 20–27 days", link: "https://www.joinfleek.com/products/8973972898030" },
  { id: 3, name: "30x Levi's Jeans Grade B/C (501/505/511/550…)", supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)", packagePrice: "~€182", perPiece: "~€6.1 / pc", grade: "B / C", shipping: "Europe-based supplier · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/levis-jeans-grade-b-c" },
  { id: 4, name: "30x Levi's Jeans (men's, mixed models)", supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)", packagePrice: "~€363", perPiece: "~€12.1 / pc", grade: "A / B", shipping: "Europe-based supplier · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/30x-levis-jeans" },
  { id: 5, name: "30x Oversized Levi's Jeans", supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)", packagePrice: "See page", perPiece: "Baggy / oversized cuts", grade: "A / B", shipping: "Europe-based supplier · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/oversized-levis-jeans-1" },
  { id: 6, name: "Levi's Box (by the kilo, from 5 kg)", supplier: "Rivintagekilo (4.3★ · 1K Trustpilot)", packagePrice: "from ~€100 (5 kg, Grade B)", perPiece: "~€14–20 / kg", grade: "A / B", shipping: "Italy-based supplier · shipping calculated at checkout", link: "https://rivintagekilo.com/en/products/levis-box" },
  { id: 7, name: "30x Jeans/Cargo Bundle (Levi's, Lee, Wrangler, Diesel…)", supplier: "Rivintagekilo (4.3★ · 1K Trustpilot)", packagePrice: "~€120 (oversize A/B)", perPiece: "Mixed lot", grade: "Oversize A / B", shipping: "Italy-based supplier · shipping calculated at checkout", link: "https://rivintagekilo.com/en/products/x20-liquidation-brand-jeans-grado-b" },
  { id: 8, name: "Levi's Collection (live listings)", supplier: "Fleek (4.3★ · 1K Trustpilot)", packagePrice: "Varies", perPiece: "Varies by lot", grade: "Mix", shipping: "Shipping included · 20–27 days", link: "https://www.joinfleek.com/collections/levis" },
  { id: 9, name: "Levi's Jeans Wholesale Offers", supplier: "Merkandi (B2B marketplace · 4.0★ · 383 Trustpilot)", packagePrice: "Varies", perPiece: "Varies by seller", grade: "Mix / Stock", shipping: "B2B platform · cost depends on chosen seller · live offers from ~$9.75/pc", link: "https://merkandi.us/wholesale/levis-jeans" },
  { id: 10, name: "Vintage & Modern Levi's 505 Mix of 20", supplier: "LA Vintage (USA)", packagePrice: "~$400", perPiece: "~$20 / pc", grade: "Mix", shipping: "Ships from USA · high EU customs", link: "https://lavintage.com/collections/wholesale-vintage-denim" },
]

export const JEANS_NOTES: SupplierNote[] = [
  { supplier: "Vintage Wholesale Europe", region: "Europe", bestFor: "Levi's by grade, fast & predictable", note: "4.4★ on Trustpilot from 467 reviews. Sells by the piece in bundles of 10/30/50/100, so you can start with 30 pcs. Prices converted from RON at ~5.45 per €.", contact: "vintagewholesaleeurope.com" },
  { supplier: "Rivintagekilo", region: "Italy (EU)", bestFor: "Cheap by-the-kilo Levi's boxes", note: "4.3★ on Trustpilot from ~1,000 reviews. Many variants sell out; Grade B boxes are the ones usually in stock.", contact: "rivintagekilo.com" },
  { supplier: "Fleek (Lee/Levi's & Y2K flared)", region: "Intl.", bestFor: "Trusted individual sellers, shipping included", note: "Every lot is one-off and sells fast, so if a link shows 'sold' use the Levi's collection link. Seller ratings are shown on each product page.", contact: "Via Fleek platform chat" },
  { supplier: "Merkandi", region: "EU/Intl.", bestFor: "Liquidated / bankrupt stock of Levi's", note: "Marketplace, not a shop. 4.0★ on Trustpilot from 383 reviews; you need an account to see seller contact details.", contact: "merkandi.us (account required)" },
  { supplier: "LA Vintage", region: "USA", bestFor: "Raw bulk (tens of pieces / kg)", note: "Ships USA→EU, so expect high customs + VAT. We could not find independent reviews, so test with one small order first.", contact: "lavintage.com" },
]

/** Maps packages onto the generic Supplier shape for catalog use. */
export const JEANS_SUPPLIERS: Supplier[] = JEANS_PACKAGES.map((pkg) => ({
  name: pkg.supplier,
  category: pkg.name,
  link: pkg.link,
  moq: pkg.perPiece,
  quality: pkg.grade.includes("A") ? 5 : 4,
  platform: pkg.supplier.includes("Fleek") ? "Fleek" : "Direct",
  searchKeyword: pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  route: "vintage",
}))
