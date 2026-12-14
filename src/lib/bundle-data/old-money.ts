import type { Supplier } from "@/lib/products"

export type OldMoneyPackage = {
  id: number
  name: string
  supplier: string
  sellType: string
  grade: string
  shipping: string
  link: string
}

export type OldMoneyCategory = {
  title: string
  description: string
  packages: OldMoneyPackage[]
}

/** Hand-picked premium-brand packages (Ralph Lauren, Lacoste, Burberry), grouped by category. Links re-verified in stock 14 Dec 2026. TP = Trustpilot rating. */
export const OLD_MONEY_CATEGORIES: OldMoneyCategory[] = [
  {
    title: "Reseller Boxes",
    description:
      "Pre-mixed premium boxes — the best value/quality ratio, ready to flip straight out of the box.",
    packages: [
      { id: 1, name: "Ralph Lauren & Lacoste Reseller Box (15 kg)", supplier: "SP Vintage (3.9★ · 457 TP)", sellType: "15 KG", grade: "Mix Premium", shipping: "Ships from Spain · no EU customs", link: "https://spvintagewholesale.com/en/products/ralph-lauren-lacoste-reseller-box-15kg" },
      { id: 2, name: "Ralph Lauren Reseller Box (15 kg)", supplier: "SP Vintage (3.9★ · 457 TP)", sellType: "15 KG", grade: "Mix Premium", shipping: "Ships from Spain · no EU customs", link: "https://spvintagewholesale.com/en/products/ralph-lauren-reseller-box-15kg" },
      { id: 3, name: "Burberry & Lacoste Reseller Box (15 kg)", supplier: "SP Vintage (3.9★ · 457 TP)", sellType: "15 KG", grade: "Mix Premium", shipping: "Ships from Spain · no EU customs", link: "https://spvintagewholesale.com/en/products/burberry-lacoste-reseller-box-15kg" },
      { id: 4, name: "Burberry Vintage Reseller Box (15 kg)", supplier: "SP Vintage (3.9★ · 457 TP)", sellType: "15 KG", grade: "Mix Premium", shipping: "Ships from Spain · no EU customs", link: "https://spvintagewholesale.com/en/products/burberry-vintage-reseller-box-15kg" },
      { id: 5, name: "10x Ralph Lauren & Tommy Hilfiger Reseller Box", supplier: "Vintage Suppliers 1989 (3.7★ · 611 TP)", sellType: "10 pcs", grade: "Mix", shipping: "EU-based · shipping calculated at checkout", link: "https://vintagesuppliers1989.com/products/10x-ralph-lauren-tommy-hilfiger-vinted-reseller-box" },
    ],
  },
  {
    title: "Polos, T-Shirts & Knitwear",
    description:
      "Polo shirts and knitwear — the backbone of the Old Money look.",
    packages: [
      { id: 6, name: "Ralph Lauren Collection (live listings)", supplier: "Fleek", sellType: "Bale / pack", grade: "Mix", shipping: "Shipping included! · 20–27 days", link: "https://www.joinfleek.com/collections/ralph-lauren" },
      { id: 7, name: "RL Polo Shirts Lot (€8.84 / pc)", supplier: "Fleek · House of Wears (4.7★ · 91 reviews)", sellType: "20 pcs", grade: "Mix", shipping: "Shipping included! · 20–27 days", link: "https://www.joinfleek.com/products/9626211090670" },
      { id: 8, name: "Polos Ralph Lauren (Mix)", supplier: "SP Vintage (3.9★ · 457 TP)", sellType: "20+ pcs", grade: "Mix Premium", shipping: "Ships from Spain · no EU customs", link: "https://spvintagewholesale.com/en/products/polos-ralph-lauren" },
      { id: 9, name: "Polos Lacoste (Mix)", supplier: "SP Vintage (3.9★ · 457 TP)", sellType: "20+ pcs", grade: "Mix Premium", shipping: "Ships from Spain · no EU customs", link: "https://spvintagewholesale.com/en/products/polos-lacoste" },
      { id: 10, name: "30x Ralph Lauren Polos", supplier: "Vintage Suppliers 1989 (3.7★ · 611 TP)", sellType: "30 pcs", grade: "A / B", shipping: "EU-based · shipping calculated at checkout", link: "https://vintagesuppliers1989.com/products/30x-ralph-lauren-polo" },
      { id: 11, name: "Branded Polos (30 pcs, ~€5 / pc)", supplier: "Vintage Wholesale Europe (4.4★ · 467 TP)", sellType: "30 pcs", grade: "Mix", shipping: "Europe-based · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/branded-polos" },
      { id: 12, name: "Chaps & Nautica Polos", supplier: "Vintage Wholesale Europe (4.4★ · 467 TP)", sellType: "Pack", grade: "Mix", shipping: "Europe-based · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/chaps-nautica-polos" },
      { id: 13, name: "30x Branded Sweaters incl. Ralph Lauren (~€2.7 / pc)", supplier: "Vintage Wholesale Europe (4.4★ · 467 TP)", sellType: "30 pcs", grade: "Mix", shipping: "Europe-based · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/30x-branded-sweaters" },
      { id: 14, name: "Lauren Ralph Lauren Mix (10 pcs, ~€6 / pc)", supplier: "Vintage Wholesale Europe (4.4★ · 467 TP)", sellType: "10 pcs", grade: "Mix", shipping: "Europe-based · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/lauren-ralph-lauren-mix" },
      { id: 15, name: "Ralph Lauren Sweaters (Wool, shrunk) ", supplier: "Vintage Suppliers 1989 (3.7★ · 611 TP)", sellType: "10 pcs", grade: "Grade B", shipping: "EU-based · shipping calculated at checkout", link: "https://vintagesuppliers1989.com/products/10x-ralph-lauren-sweaters-shrunk-wool" },
      { id: 16, name: "Ralph Lauren Sweaters Lot", supplier: "Fleek · Reunion 31 (4.8★ · 75 reviews)", sellType: "Lot", grade: "Mix", shipping: "Shipping included! · 20–27 days", link: "https://www.joinfleek.com/products/9536253427950" },
    ],
  },
  {
    title: "Shirts & Trousers",
    description:
      "Small-logo Oxford shirts plus chinos to complete the Old Money fit.",
    packages: [
      { id: 17, name: "Premium Branded Shirts Mix", supplier: "SP Vintage (3.9★ · 457 TP)", sellType: "Pack", grade: "Mix Premium", shipping: "Ships from Spain · no EU customs", link: "https://spvintagewholesale.com/en/products/mix-camisas-de-marca-premium" },
      { id: 18, name: "Lauren Ralph Lauren Shirts", supplier: "Vintage Wholesale Europe (4.4★ · 467 TP)", sellType: "Pack", grade: "Mix", shipping: "Europe-based · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/lauren-ralph-lauren-shirts" },
      { id: 19, name: "RL Button-Up Shirts Lot (€12.37 / pc)", supplier: "Fleek · House of Wears (4.7★ · 91 reviews)", sellType: "Lot", grade: "Mix", shipping: "Shipping included! · 20–27 days", link: "https://www.joinfleek.com/products/9632685752558" },
      { id: 20, name: "Oversized Ralph Lauren Chinos", supplier: "Vintage Wholesale Europe (4.4★ · 467 TP)", sellType: "Pack", grade: "Mix", shipping: "Europe-based · shipping calculated at checkout", link: "https://vintagewholesaleeurope.com/products/oversized-ralph-lauren-chinos" },
    ],
  },
]

export const OLD_MONEY_TIPS: string[] = [
  "Presentation matters: iron every piece and shoot in bright (ideally styled / on-model) light to sell Ralph Lauren or Burberry at a high margin.",
  "Never machine-wash knitwear hot — RL wool/cashmere sweaters shrink. Always hand-wash or use a wool cycle.",
  "Authenticity: check labels, stitching and the RN number on every Ralph Lauren piece before listing — there are many 2000s fakes in mixed lots. Fleek lots are one-off, so if a link shows sold, open the Ralph Lauren collection.",
]

export type OldMoneyNote = {
  supplier: string
  region: string
  bestFor: string
  shipping: string
  contact: string
}

export const OLD_MONEY_NOTES: OldMoneyNote[] = [
  { supplier: "SP Vintage (3.9★ · 457 Trustpilot)", region: "Spain (EU)", bestFor: "Premium mixes & ready-made reseller boxes", shipping: "No EU customs", contact: "spvintagewholesale.com/en/pages/contact" },
  { supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)", region: "Europe", bestFor: "Ralph Lauren mixes, knitwear, polos & chinos by the piece", shipping: "Calculated at checkout", contact: "vintagewholesaleeurope.com" },
  { supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)", region: "Europe", bestFor: "RL polos, sweaters and reseller boxes", shipping: "Calculated at checkout", contact: "vintagesuppliers1989.com" },
  { supplier: "Fleek", region: "Global platform", bestFor: "Brand lots from rated sellers", shipping: "Included in price (20–27 days)", contact: "Via Fleek platform chat" },
]

const ALL_PACKAGES = OLD_MONEY_CATEGORIES.flatMap((c) => c.packages)

/** Maps every package onto the generic Supplier shape for catalog use. */
export const OLD_MONEY_SUPPLIERS: Supplier[] = ALL_PACKAGES.map((pkg) => ({
  name: pkg.supplier,
  category: pkg.name,
  link: pkg.link,
  moq: pkg.sellType,
  quality: pkg.grade.includes("A") ? 5 : 4,
  platform: pkg.supplier.includes("Fleek") ? "Fleek" : "Direct",
  searchKeyword: pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  route: "vintage",
}))
