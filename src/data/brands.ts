export interface Brand {
  slug: string
  name: string
  tagline: string
  description: string
  tier: "premium" | "value"
  categories: string[]
}

export const brands: Brand[] = [
  {
    slug: "michelin",
    name: "Michelin",
    tagline: "Premium performance and longevity",
    description:
      "Michelin tires are engineered with advanced tread compounds and patterns to provide exceptional grip, safety, and long tread life. A top choice for drivers who demand the best.",
    tier: "premium",
    categories: ["all-season", "winter", "performance", "light-truck"],
  },
  {
    slug: "goodyear",
    name: "Goodyear",
    tagline: "Trusted innovation since 1898",
    description:
      "Goodyear delivers reliable, innovative tires across every category. From all-season touring to rugged off-road, Goodyear's lineup is backed by over a century of tire engineering expertise.",
    tier: "premium",
    categories: ["all-season", "winter", "performance", "light-truck"],
  },
  {
    slug: "hankook",
    name: "Hankook",
    tagline: "Quality and value you can count on",
    description:
      "Hankook has grown into one of the world's leading tire manufacturers by offering an excellent balance of performance, quality, and value across its full product range.",
    tier: "premium",
    categories: ["all-season", "winter", "performance", "light-truck"],
  },
  {
    slug: "kumho",
    name: "Kumho",
    tagline: "Reliable performance at a great price",
    description:
      "Kumho tires deliver dependable performance and handling for everyday driving. Known for solid value without compromising on safety or quality.",
    tier: "premium",
    categories: ["all-season", "winter", "performance", "light-truck"],
  },
  {
    slug: "centara",
    name: "Centara",
    tagline: "Smart value for budget-conscious buyers",
    description:
      "Centara tires offer dependable quality at an entry-level price point. Ideal for drivers seeking safe, reliable tires without the premium price tag.",
    tier: "value",
    categories: ["all-season", "winter"],
  },
  {
    slug: "haida",
    name: "Haida",
    tagline: "Affordable tires, solid performance",
    description:
      "Haida provides cost-effective tire solutions for budget-minded drivers and fleets. Solid all-season and winter options at competitive wholesale pricing.",
    tier: "value",
    categories: ["all-season", "winter"],
  },
  {
    slug: "tourador",
    name: "Tourador",
    tagline: "Exceptional value for everyday driving",
    description:
      "Tourador tires deliver reliable everyday performance at an outstanding price point. A popular choice among value-conscious dealers and their customers.",
    tier: "value",
    categories: ["all-season", "winter"],
  },
]

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug)
}

export function getPremiumBrands(): Brand[] {
  return brands.filter((b) => b.tier === "premium")
}

export function getValueBrands(): Brand[] {
  return brands.filter((b) => b.tier === "value")
}

export const categoryLabels: Record<string, string> = {
  "all-season": "All-Season",
  winter: "Winter",
  performance: "Performance",
  "light-truck": "Light Truck",
}
