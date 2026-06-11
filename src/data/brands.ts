export interface Brand {
  slug: string
  name: string
  description: string
  longDescription: string
  logo: string
  website: string
  featured?: boolean
}

export const brands: Brand[] = [
  {
    slug: "michelin",
    name: "Michelin",
    description: "Premium tires known for safety, longevity, and performance.",
    longDescription:
      "Michelin has been a leader in tire technology for over a century, consistently delivering innovative products that prioritize safety, fuel efficiency, and longevity. Their tires are engineered with advanced tread compounds and patterns to provide exceptional grip in all weather conditions.",
    logo: "/brands/michelin.svg",
    website: "https://www.michelin.com",
    featured: true,
  },
  {
    slug: "bridgestone",
    name: "Bridgestone",
    description: "Innovative tires delivering superior performance and reliability.",
    longDescription:
      "Bridgestone is the world's largest tire manufacturer, known for cutting-edge technology and a commitment to quality. Their tires offer outstanding handling, braking, and durability across a wide range of vehicles and driving conditions.",
    logo: "/brands/bridgestone.svg",
    website: "https://www.bridgestone.com",
    featured: true,
  },
  {
    slug: "goodyear",
    name: "Goodyear",
    description: "Trusted tires engineered for confidence on every journey.",
    longDescription:
      "Goodyear has been a household name in tires for over 120 years, renowned for their innovation and reliability. From all-season touring tires to high-performance summer tires, Goodyear offers a comprehensive lineup backed by extensive research and development.",
    logo: "/brands/goodyear.svg",
    website: "https://www.goodyear.com",
    featured: true,
  },
  {
    slug: "continental",
    name: "Continental",
    description: "German-engineered tires with precision handling and safety.",
    longDescription:
      "Continental combines German engineering with advanced tire technology to deliver superior performance, safety, and comfort. Their tires feature innovative noise-reduction technologies and exceptional wet-braking capabilities.",
    logo: "/brands/continental.svg",
    website: "https://www.continental.com",
    featured: true,
  },
  {
    slug: "pirelli",
    name: "Pirelli",
    description: "High-performance tires for the discerning driver.",
    longDescription:
      "Pirelli is synonymous with high-performance tires, serving as the exclusive tire supplier for numerous premium automotive brands. Their tires are designed for those who demand the best in handling, speed, and style.",
    logo: "/brands/pirelli.svg",
    website: "https://www.pirelli.com",
  },
  {
    slug: "toyo",
    name: "Toyo Tires",
    description: "Performance and off-road tires built for adventure.",
    longDescription:
      "Toyo Tires is renowned for their high-performance and off-road tire offerings. Combining advanced Japanese engineering with rigorous testing, Toyo delivers tires that excel in both everyday driving and extreme conditions.",
    logo: "/brands/toyo.svg",
    website: "https://www.toyotires.com",
  },
  {
    slug: "hankook",
    name: "Hankook",
    description: "Value-driven tires with impressive quality and performance.",
    longDescription:
      "Hankook has quickly risen to become one of the world's leading tire manufacturers, offering an excellent balance of performance, quality, and value. Their tires feature innovative silica compounds and advanced tread designs.",
    logo: "/brands/hankook.svg",
    website: "https://www.hankooktire.com",
  },
  {
    slug: "falken",
    name: "Falken",
    description: "Adventure-ready tires for trucks, SUVs, and performance cars.",
    longDescription:
      "Falken Tires has built a reputation for producing rugged, reliable tires for trucks, SUVs, and performance vehicles. Their innovative technologies deliver exceptional traction in both on-road and off-road conditions.",
    logo: "/brands/falken.svg",
    website: "https://www.falkentire.com",
  },
]

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug)
}

export function getFeaturedBrands(): Brand[] {
  return brands.filter((b) => b.featured)
}
