import type { Supplier } from "@/lib/products"

export type WindbreakerPackage = {
  id: number
  name: string
  supplier: string
  moq: string
  link: string
  grade: string
  brands: string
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
  contactLink?: string
}

export const VINTAGE_WINDBREAKERS_PACKAGES: WindbreakerPackage[] = [
  {
    id: 1,
    name: "15x Authentic 80s/90s Crazy-Print Windbreakers (€13.42 / pc)",
    supplier: "Fleek · Vintage Silver (4.9★ · 189 reviews)",
    moq: "15 pcs",
    link: "https://www.joinfleek.com/products/9380428579054",
    grade: "See lot page",
    brands: "80s/90s colour-block & printed windbreakers",
    sizes: "Mixed",
    notes: "Via Fleek · very deep stock (thousands of lots)",
  },
  {
    id: 2,
    name: "5x Vintage 80s/90s Windbreakers (€16.39 / pc)",
    supplier: "Fleek · drip.uz (4.7★ · 79 reviews)",
    moq: "5 pcs",
    link: "https://www.joinfleek.com/products/9648801677550",
    grade: "See lot page",
    brands: "Mixed vintage brands",
    sizes: "Mixed",
    notes: "Via Fleek · 165 lots in stock",
  },
  {
    id: 3,
    name: "10x Adidas Jackets / Track Jackets / Nylon Jackets (€10.05 / pc)",
    supplier: "Fleek · Authentic Vintage (4.8★ · 263 reviews)",
    moq: "10 pcs",
    link: "https://www.joinfleek.com/products/9646911815918",
    grade: "See lot page",
    brands: "Adidas",
    sizes: "Mixed",
    notes: "Via Fleek",
  },
  {
    id: 4,
    name: "10x Nike, Adidas, Puma, Lotto & Fila Track Jackets (€8.98 / pc)",
    supplier: "Fleek · AW Trading (4.7★ · 79 reviews)",
    moq: "10 pcs",
    link: "https://www.joinfleek.com/products/9669541134574",
    grade: "Grade A/B",
    brands: "Nike, Adidas, Puma, Lotto, Fila",
    sizes: "Mixed",
    notes: "Via Fleek",
  },
  {
    id: 5,
    name: "Windbreakers Collection (live listings)",
    supplier: "Fleek",
    moq: "Varies by lot",
    link: "https://www.joinfleek.com/collections/windbreakers",
    grade: "Mix",
    brands: "Nike, Adidas, Reebok, Columbia, TNF and more",
    sizes: "Mixed",
    notes: "Lots rotate daily — open the collection when a single lot sells out",
  },
  {
    id: 6,
    name: "30x Branded Track Jackets Grade B (~€7 / pc)",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    moq: "30 pcs",
    link: "https://vintagewholesaleeurope.com/products/branded-track-jackets-grade-b",
    grade: "Grade B",
    brands: "Mixed sport & fashion brands",
    sizes: "Mixed",
    notes: "Lightweight nylon zip jackets · bundles of 30/50 pcs",
  },
  {
    id: 7,
    name: "Branded Track Jackets with Writings / Embroideries",
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    moq: "10+ pcs",
    link: "https://vintagewholesaleeurope.com/products/branded-track-jackets-with-embroideries",
    grade: "Grade A/B",
    brands: "Mixed sport brands",
    sizes: "Mixed",
    notes: "Bigger logos = faster sale on Vinted/Depop",
  },
  {
    id: 8,
    name: "10x Branded Track Jackets Grade B",
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    moq: "10 pcs",
    link: "https://vintagesuppliers1989.com/products/10x-branded-track-jackets-grade-b",
    grade: "Grade B",
    brands: "Mixed branded",
    sizes: "Mixed",
    notes: "Lightweight zip-up, various colours/prints/sizes",
  },
]

export const VINTAGE_WINDBREAKERS_CONTACTS: SupplierContact[] = [
  {
    supplier: "Vintage Wholesale Europe",
    platform: "Own site (Shopify) · 4.4★ · 467 Trustpilot",
    contact: "Contact page on site",
    contactLink: "https://vintagewholesaleeurope.com",
  },
  {
    supplier: "Vintage Suppliers 1989",
    platform: "Own site (Shopify) · 3.7★ · 611 Trustpilot",
    contact: "Via product pages on site",
    contactLink: "https://vintagesuppliers1989.com",
  },
  {
    supplier: "Vintage Silver",
    platform: "Fleek Marketplace",
    contact: "Via Fleek · Rating 4.9 (189 reviews)",
    contactLink: "https://www.joinfleek.com",
  },
  {
    supplier: "Authentic Vintage",
    platform: "Fleek Marketplace",
    contact: "Via Fleek · Rating 4.8 (263 reviews)",
    contactLink: "https://www.joinfleek.com",
  },
  {
    supplier: "AW Trading",
    platform: "Fleek Marketplace",
    contact: "Via Fleek · Rating 4.7 (79 reviews)",
    contactLink: "https://www.joinfleek.com",
  },
  {
    supplier: "drip.uz",
    platform: "Fleek Marketplace",
    contact: "Via Fleek · Rating 4.7 (79 reviews)",
    contactLink: "https://www.joinfleek.com/vendor/dripuz",
  },
]

function gradeToQuality(grade: string): number {
  const g = grade.toLowerCase()
  if (g.includes("100%") || g === "grade a" || g.includes("90%")) return 5
  if (g.includes("ab")) return 4
  if (g.includes("bc")) return 3
  if (g.includes("grade c") || g === "c") return 2
  return 4
}

function platformForLink(link: string): string {
  if (link.includes("joinfleek.com")) return "Fleek"
  if (link.includes("shopify") || link.includes(".com")) return "Shopify"
  return "Direct"
}

export const VINTAGE_WINDBREAKERS_SUPPLIERS: Supplier[] =
  VINTAGE_WINDBREAKERS_PACKAGES.map((pkg) => ({
    name: pkg.supplier,
    category: pkg.name,
    link: pkg.link,
    moq: pkg.moq,
    quality: gradeToQuality(pkg.grade),
    platform: platformForLink(pkg.link),
    searchKeyword: `windbreakers-${pkg.id}`,
    route: "vintage" as const,
  }))
