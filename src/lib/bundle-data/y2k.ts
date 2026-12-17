import type { Supplier } from "@/lib/products"

export type Y2kPackage = {
  id: number
  name: string
  supplier: string
  moq: string
  link: string
  grade: string
  sizes: string
  notes?: string
}

export type ImageSearchPlatform = {
  name: string
  link: string
  note: string
}

export type SupplierContact = {
  supplier: string
  platform: string
  contact: string
}

/** 11 Y2K wholesale packages — links re-verified in stock on 17 Dec 2026; ratings from Trustpilot / Fleek. */
export const Y2K_PACKAGES: Y2kPackage[] = [
  {
    id: 1,
    name: "10x Y2K Flared Jeans (€9.61 / pc)",
    supplier: "Fleek · 5th Era Thrift (4.9★ · 182 reviews)",
    moq: "10 pcs",
    link: "https://www.joinfleek.com/products/8973972898030",
    grade: "See lot page",
    sizes: "Mixed",
    notes: "Via Fleek · shipping included · 20–27 days",
  },
  {
    id: 2,
    name: "Y2K Baby Tees (€4.96 / pc)",
    supplier: "Fleek · Retro Signal (5.0★ · 23 reviews)",
    moq: "See lot page",
    link: "https://www.joinfleek.com/products/9653464072430",
    grade: "See lot page",
    sizes: "XS — L",
    notes: "Via Fleek · shipping included · 20–27 days",
  },
  {
    id: 3,
    name: "Y2K Flare Jeans + Tops (€12.41 / pc)",
    supplier: "Fleek · Thriftory (4.7★ · 30 reviews)",
    moq: "See lot page",
    link: "https://www.joinfleek.com/products/9540388421870",
    grade: "See lot page",
    sizes: "Mixed",
    notes: "Via Fleek · shipping included · 20–27 days",
  },
  {
    id: 4,
    name: "10 kg Y2K Mix Box (~€131)",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    moq: "10 kg",
    link: "https://vintagewholesaleeurope.com/products/10kg-y2k-mix",
    grade: "Mix",
    sizes: "Mixed",
    notes: "Europe-based supplier · shipping calculated at checkout",
  },
  {
    id: 5,
    name: "Miss Me Jeans — €3/kg Box",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    moq: "Box",
    link: "https://vintagewholesaleeurope.com/products/3-per-kilo-box-miss-me-jeans",
    grade: "Mix",
    sizes: "Mixed",
    notes: "Y2K rhinestone / embroidered pocket denim",
  },
  {
    id: 6,
    name: "True Religion Jeans — €3/kg Box (~€145)",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    moq: "Box",
    link: "https://vintagewholesaleeurope.com/products/3-per-kilo-box-true-religion-jeans",
    grade: "Mix",
    sizes: "Mixed",
    notes: "Brand-name denim, high resale on Depop",
  },
  {
    id: 7,
    name: "30x Y2K Jeans / Pants",
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    moq: "30 pcs",
    link: "https://vintagesuppliers1989.com/products/30x-y2k-jeans-pants",
    grade: "Mix",
    sizes: "Mixed",
    notes: "EU-based, shipping calculated at checkout",
  },
  {
    id: 8,
    name: "30x Y2K Jackets",
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    moq: "30 pcs",
    link: "https://vintagesuppliers1989.com/products/30x-y2k-jackets",
    grade: "Mix",
    sizes: "Mixed",
    notes: "EU-based, shipping calculated at checkout",
  },
  {
    id: 9,
    name: "10kg Y2K Mix Box",
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    moq: "10 kg",
    link: "https://vintagesuppliers1989.com/products/y2k-mix",
    grade: "Mix",
    sizes: "Mixed",
    notes: "EU-based, shipping calculated at checkout",
  },
  {
    id: 10,
    name: "30x Printed T-Shirts Grade B",
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    moq: "30 pcs",
    link: "https://vintagesuppliers1989.com/products/30x-printed-t-shirts-grade-b",
    grade: "Grade B",
    sizes: "Mixed",
    notes: "Printed graphic tees, minor defects possible",
  },
  {
    id: 11,
    name: "Y2K Branded Starter Box (7kg)",
    supplier: "SP Vintage Wholesale (3.9★ · 457 Trustpilot)",
    moq: "7 kg",
    link: "https://spvintagewholesale.com/en/products/branded-y2k-reseller-box",
    grade: "Mix",
    sizes: "Mixed",
    notes: "Ships from Spain · in stock",
  },
]

export const Y2K_CONTACTS: SupplierContact[] = [
  {
    supplier: "Vintage Wholesale Europe",
    platform: "Own site (Shopify) · 4.4★ · 467 Trustpilot",
    contact: "vintagewholesaleeurope.com",
  },
  {
    supplier: "Vintage Suppliers 1989",
    platform: "Own site (Shopify) · 3.7★ · 611 Trustpilot",
    contact: "Wholesale contact form on site",
  },
  {
    supplier: "SP Vintage Wholesale",
    platform: "Own site (Shopify) · 3.9★ · 457 Trustpilot",
    contact: "spvintagewholesale.com/en/pages/contact",
  },
  {
    supplier: "5th Era Thrift / Retro Signal / Thriftory",
    platform: "Fleek Marketplace",
    contact: "Via Fleek platform messaging",
  },
]

/** Maps the Y2K packages onto the generic Supplier shape for catalog use. */
export const Y2K_SUPPLIERS: Supplier[] = Y2K_PACKAGES.map((pkg) => ({
  name: pkg.supplier,
  category: pkg.name,
  link: pkg.link,
  moq: pkg.moq,
  quality: pkg.grade.includes("A") ? 5 : 4,
  platform: pkg.supplier.includes("Fleek") ? "Fleek" : "Direct",
  searchKeyword: pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  route: "vintage",
}))
