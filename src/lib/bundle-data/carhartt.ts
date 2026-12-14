import type { Supplier } from "@/lib/products"

export type CarharttPackage = {
  id: number
  name: string
  supplier: string
  sellType: string
  grade: string
  shipping: string
  link: string
}

export type CarharttCategory = {
  title: string
  description: string
  packages: CarharttPackage[]
}

/** 14 hand-picked Carhartt & Dickies workwear packages, grouped by garment type. Updated 29 Jun 2026. */
export const CARHARTT_CATEGORIES: CarharttCategory[] = [
  {
    title: "Jackets",
    description:
      "Detroit jackets, chore coats and hooded actives — the workwear pieces with the highest resale margin.",
    packages: [
      {
        id: 1,
        name: "Upcycled Carhartt Denim Contrast-Collar Zip Jackets (25 pcs, €15.66 / pc)",
        supplier: "Fleek · Creed Vintage (4.8★ · 1,122 reviews)",
        sellType: "25x pack",
        grade: "Upcycled",
        shipping: "Shipping included! · 20–27 days",
        link: "https://www.joinfleek.com/products/9469660823790",
      },
      {
        id: 2,
        name: "Upcycled Carhartt-Style Corduroy Collar Workwear Jackets (25 pcs, €19.77 / pc)",
        supplier: "Fleek · Creed Vintage (4.8★ · 1,122 reviews)",
        sellType: "25x pack",
        grade: "Upcycled",
        shipping: "Shipping included! · 20–27 days",
        link: "https://www.joinfleek.com/products/9650109317358",
      },
      {
        id: 3,
        name: "Dickies Jackets (10 pcs)",
        supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
        sellType: "10x pack",
        grade: "Grade A/B",
        shipping: "Europe-based supplier · shipping calculated at checkout",
        link: "https://vintagewholesaleeurope.com/products/10x-dickies-jackets",
      },
      {
        id: 4,
        name: "€3/kg Box + 3 Carhartt Jackets Grade B (25 kg)",
        supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
        sellType: "25 kg box",
        grade: "Mix / B",
        shipping: "Europe-based supplier · shipping calculated at checkout",
        link: "https://vintagewholesaleeurope.com/products/3-per-kilo-box-carhartt-jacket-b",
      },
      {
        id: 5,
        name: "Carhartt Collection (live listings)",
        supplier: "Fleek",
        sellType: "Collection",
        grade: "Mix",
        shipping: "Shipping included! · 20–27 days",
        link: "https://www.joinfleek.com/collections/carhartt",
      },
    ],
  },
  {
    title: "Hoodies & Sweatshirts",
    description:
      "Heavy-weight hoodies and crewnecks — the staple resale piece for the streetwear & skater audience.",
    packages: [
      {
        id: 6,
        name: "Carhartt Hoodies & Sweats",
        supplier: "Fox Vintage (4.0★ · 190 Trustpilot)",
        sellType: "50x bale",
        grade: "Grade A/B",
        shipping: "Ships from UK · watch EU customs & VAT",
        link: "https://www.foxvintagewholesale.co.uk/product-page/carhartt-hoodies-sweatshirts-full-bale-50-pcs",
      },
      {
        id: 7,
        name: "10x Carhartt Sweatshirts Grade B/C",
        supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
        sellType: "10x pack",
        grade: "Grade B/C",
        shipping: "Europe-based supplier · shipping calculated at checkout",
        link: "https://vintagesuppliers1989.com/products/10x-carhartt-sweatshirts-grade-b",
      },
    ],
  },
  {
    title: "T-Shirts & Button-Ups",
    description:
      "Pocket tees and Dickies graphics — fast-moving volume pieces.",
    packages: [
      {
        id: 8,
        name: "30x Carhartt Tees Grade B/C (~€5 / pc)",
        supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
        sellType: "30x pack",
        grade: "Grade B/C",
        shipping: "Europe-based supplier · shipping calculated at checkout",
        link: "https://vintagewholesaleeurope.com/products/carhartt-tees-grade-b-c",
      },
      {
        id: 9,
        name: "Carhartt Tees (A/B)",
        supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
        sellType: "30x pack",
        grade: "Grade A/B",
        shipping: "Europe-based supplier · shipping calculated at checkout",
        link: "https://vintagewholesaleeurope.com/products/carhartt-tees",
      },
      {
        id: 10,
        name: "30x Carhartt T-Shirts",
        supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
        sellType: "30x pack",
        grade: "Grade A/B",
        shipping: "Europe-based supplier · shipping calculated at checkout",
        link: "https://vintagesuppliers1989.com/products/30x-carhartt-t-shirts",
      },
    ],
  },
  {
    title: "Pants & Jeans",
    description:
      "Double-knee work pants, carpenter jeans and the Grade-B distressed lots that resell at premium prices.",
    packages: [
      {
        id: 11,
        name: "Carhartt Trousers (50 Pcs)",
        supplier: "Fox Vintage (4.0★ · 190 Trustpilot)",
        sellType: "50x bale",
        grade: "Grade A/B",
        shipping: "Ships from UK · watch EU customs & VAT",
        link: "https://www.foxvintagewholesale.co.uk/product-page/carhartt-trousers-full-bale-50-pcs",
      },
      {
        id: 12,
        name: "Carhartt Pants (100 Pcs)",
        supplier: "Fox Vintage (4.0★ · 190 Trustpilot)",
        sellType: "100x bale",
        grade: "Grade B/C",
        shipping: "Ships from UK · watch EU customs & VAT",
        link: "https://www.foxvintagewholesale.co.uk/product-page/carhartt-pants-grade-b-full-bale-100-pcs",
      },
      {
        id: 13,
        name: "Carhartt Workwear Pants Grade B/C (10 pcs, ~€14 / pc)",
        supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
        sellType: "10x pack",
        grade: "Grade B/C",
        shipping: "Europe-based supplier · shipping calculated at checkout",
        link: "https://vintagewholesaleeurope.com/products/carhartt-workwear-pants-grade-b-c",
      },
      {
        id: 14,
        name: "10x Carhartt Pants",
        supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
        sellType: "10x pack",
        grade: "Grade A/B",
        shipping: "Europe-based supplier · shipping calculated at checkout",
        link: "https://vintagesuppliers1989.com/products/10x-carhartt-pants",
      },
    ],
  },
  {
    title: "Mixes & Bundles",
    description:
      "Pre-mixed Carhartt & Dickies lots — variety boxes and by-the-kilo options for resellers chasing volume.",
    packages: [
      {
        id: 15,
        name: "Dickies Collection (live listings)",
        supplier: "Fleek",
        sellType: "Collection",
        grade: "Mix",
        shipping: "Shipping included! · 20–27 days",
        link: "https://www.joinfleek.com/collections/dickies",
      },
    ],
  },
]

export const CARHARTT_TIPS: string[] = [
  "Grade B = goldmine: the Fox Vintage 100-pc pants bale is sold clearly as Grade B (paint stains, distress, heavy wear). The distressed / paint-splatter look is currently in huge demand — stained Carhartt pants often resell higher than clean ones.",
  "Creed Vintage's Carhartt lots on Fleek are upcycled/reworked jackets — list them as 'upcycled' and never as original. Detroit jackets are the money-makers. If you pull short Detroit jackets with a corduroy collar from a mix, authentic ones resell for €100–150+ each.",
  "US-sourced Carhartt comes in oversized cuts (L/XL/XXL relaxed/baggy). Describe these as 'Oversized Fit' for the skater & streetwear audience.",
  "UK shipping = add ~20%. Fox Vintage ships from the UK. Romanian couriers will charge 19% VAT + customs on arrival — factor this into your landed cost.",
]

export type CarharttNote = {
  supplier: string
  region: string
  bestFor: string
  shipping: string
  contact: string
}

export const CARHARTT_NOTES: CarharttNote[] = [
  {
    supplier: "Fox Vintage (4.0★ · 190 Trustpilot)",
    region: "UK",
    bestFor: "Carhartt hoodies, trousers & Grade B/C pants by the bale",
    shipping: "Watch EU customs + UK VAT (~20%)",
    contact: "foxvintagewholesale.co.uk/contact-us",
  },
  {
    supplier: "Vintage Wholesale Europe (4.4★ · 467 Trustpilot)",
    region: "Europe",
    bestFor: "Carhartt tees, workwear pants and Dickies jackets by the piece",
    shipping: "Calculated at checkout",
    contact: "vintagewholesaleeurope.com",
  },
  {
    supplier: "Vintage Suppliers 1989 (3.7★ · 611 Trustpilot)",
    region: "Europe",
    bestFor: "Carhartt sweatshirts, pants and t-shirts in 10–30 pc packs",
    shipping: "Calculated at checkout",
    contact: "vintagesuppliers1989.com",
  },
  {
    supplier: "Fleek · Creed Vintage (4.8★ · 1,122 reviews)",
    region: "Global platform",
    bestFor: "Upcycled Carhartt jackets · shipping included",
    shipping: "Included in price (20–27 days)",
    contact: "Via Fleek platform chat (fleek vendor: creed-vintage)",
  },
]

const ALL_PACKAGES = CARHARTT_CATEGORIES.flatMap((c) => c.packages)

/** Maps every package onto the generic Supplier shape for catalog use. */
export const CARHARTT_SUPPLIERS: Supplier[] = ALL_PACKAGES.map((pkg) => ({
  name: pkg.supplier,
  category: pkg.name,
  link: pkg.link,
  moq: pkg.sellType,
  quality: pkg.grade.includes("A") ? 5 : 4,
  platform: pkg.supplier.includes("Fleek") ? "Fleek" : "Direct",
  searchKeyword: pkg.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  route: "vintage",
}))
