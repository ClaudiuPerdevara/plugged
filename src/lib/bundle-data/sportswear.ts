import type { Supplier } from "@/lib/products"

/**
 * Vintage Nike & Adidas Sportswear — Trackpants, Sweaters & T-Shirts.
 * Data collected & updated 29 Jun 2026 (from date_produse_sportswear.md).
 */

export type SportswearPackage = {
  id: number
  name: string
  supplier: string
  sellType: string
  grade: string
  shipping: string
  link: string
}

export type SportswearCategory = {
  title: string
  description: string
  packages: SportswearPackage[]
}

export const SPORTSWEAR_CATEGORIES: SportswearCategory[] = [
  {
    title: "Trackpants & Joggers",
    description:
      "Baggy retro Nike & Adidas track pants — the Y2K / streetwear staple that moves fast on Vinted & Depop.",
    packages: [
      { id: 1, name: "Nike Sweatpants (10 pcs, ~€12 / pc)", supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)", sellType: "Package", grade: "Grade A/B", shipping: "Europe-based supplier · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/nike-sweatpants" },
      { id: 2, name: "Branded Track Pants (10 pcs, ~€10 / pc)", supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)", sellType: "Package", grade: "Grade A/B", shipping: "Europe-based supplier · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/10x-branded-trackpants" },
      { id: 3, name: "Adidas Trackpants (20 pcs)", supplier: "SP Vintage (3.9★ · 457 Trustpilot)", sellType: "Package", grade: "Mix Premium", shipping: "Ships from ES · no EU customs", link: "https://spvintagewholesale.com/en/products/adidas-trackpants" },
      { id: 4, name: "Nike & Adidas Track Pants / Track Jackets (live listings)", supplier: "Fleek", sellType: "Collection", grade: "Mix", shipping: "Included in price · 20–27 days", link: "https://www.joinfleek.com/collections/nike" },
    ],
  },
  {
    title: "Sport T-Shirts",
    description:
      "Vintage Nike & Adidas tees — center-swoosh logos and classic sport graphics that sell rapidly in summer.",
    packages: [
      { id: 5, name: "17x Nike Printed Athletic T-Shirts (€4.45 / pc)", supplier: "Fleek · IR Thrifty Vintage (4.8★ · 43 reviews)", sellType: "Package", grade: "Grade A/B", shipping: "Included in price · 20–27 days", link: "https://www.joinfleek.com/products/9647119892718" },
      { id: 6, name: "9x Nike Sports Jersey T-Shirts (€6.73 / pc)", supplier: "Fleek · Fabtex (4.7★ · 178 reviews)", sellType: "Package", grade: "Grade A/B", shipping: "Included in price · 20–27 days", link: "https://www.joinfleek.com/products/9672493727982" },
      { id: 7, name: "20x Nike Polo Shirts (€5.33 / pc)", supplier: "Fleek · Drip Syndicate (5.0★ · 31 reviews)", sellType: "Package", grade: "Grade A/B", shipping: "Included in price · 20–27 days", link: "https://www.joinfleek.com/products/9668452450542" },
      { id: 8, name: "Nike Tees (bundle by the piece)", supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)", sellType: "Package", grade: "Grade A/B", shipping: "Europe-based supplier · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/nike-tees" },
    ],
  },
  {
    title: "Sweaters & Hoodies",
    description:
      "Heavy-weight pieces — vintage Nike hoodies and Adidas sweaters that resell at 3–5x wholesale.",
    packages: [
      { id: 9, name: "Nike Hoodies & Sweatshirts (30 pcs, ~€12 / pc)", supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)", sellType: "Package", grade: "Grade A/B", shipping: "Europe-based supplier · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/nike-hoodies-sweatshirts" },
      { id: 10, name: "20x Vintage & Modern Nike Jackets (min. 20 pcs)", supplier: "SP Vintage Wholesale (3.9★ · 459 Trustpilot)", sellType: "Package", grade: "Mixed", shipping: "Spain (EU) · shipping calculated at checkout · confirm price at checkout", link: "https://spvintagewholesale.com/en/products/chaquetas-nike-por-piezas" },
      { id: 11, name: "Sudaderas Nike Vintage", supplier: "SP Vintage (3.9★ · 457 Trustpilot)", sellType: "Package", grade: "Mix Premium", shipping: "Ships from ES · no EU customs", link: "https://spvintagewholesale.com/en/products/sudaderas-nike-vintage" },
      { id: 12, name: "Sudaderas Adidas Vintage", supplier: "SP Vintage (3.9★ · 457 Trustpilot)", sellType: "Package", grade: "Mix Premium", shipping: "Ships from ES · no EU customs", link: "https://spvintagewholesale.com/en/products/sudaderas-adidas-vintage" },
      { id: 13, name: "Sudaderas Vintage Premium (Branded)", supplier: "SP Vintage (3.9★ · 457 Trustpilot)", sellType: "Package", grade: "Mix Premium", shipping: "Ships from ES · no EU customs", link: "https://spvintagewholesale.com/en/products/sudaderas-vintage-premium-de-marca" },
    ],
  },
]

export type ImageSearchPlatform = {
  name: string
  link: string
  note: string
}

/** Sourcing direct from China by uploading a product photo. */
export type SupplierContact = {
  supplier: string
  platform: string
  contact: string
}

export const SPORTSWEAR_CONTACTS: SupplierContact[] = [
  { supplier: "Vintage Wholesale Europe", platform: "Own website (4.4★ · 467 Trustpilot)", contact: "vintagewholesaleeurope.com" },
  { supplier: "SP Vintage Wholesale", platform: "Own website (3.9★ · 457 Trustpilot)", contact: "spvintagewholesale.com/en/pages/contact" },
  { supplier: "Fleek sellers", platform: "Marketplace (seller ratings on each lot)", contact: "Direct chat via the JoinFleek platform" },
]

/** Maps every package onto the generic Supplier shape for catalog use. */
export const SPORTSWEAR_SUPPLIERS: Supplier[] = SPORTSWEAR_CATEGORIES.flatMap(
  (cat) =>
    cat.packages.map((pkg) => ({
      name: pkg.supplier,
      category: pkg.name,
      link: pkg.link,
      moq: pkg.sellType,
      quality: /A|Premium/.test(pkg.grade) ? 5 : 4,
      platform: pkg.supplier.includes("Fleek") ? "Fleek" : "Direct",
      searchKeyword: pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      route: "vintage" as const,
    })),
)
