export interface TireGuide {
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  readTime: string
  published: string
}

export const tireGuides: TireGuide[] = [
  {
    slug: "winter-tires-ontario",
    title: "Winter Tires in Ontario: What Drivers Need to Know",
    excerpt:
      "Ontario winters demand proper tires. Learn about winter tire requirements, benefits, and when to switch for maximum safety.",
    category: "Seasonal",
    readTime: "6 min",
    published: "October 15, 2025",
    content: `
## Ontario Winter Tire Requirements

Ontario law requires winter tires or all-weather tires with the three-peak mountain snowflake symbol on certain highways from December 1 to March 31. While not mandatory across the entire province, winter tires are strongly recommended for safe driving in Brampton, Mississauga, Toronto, and across the GTA during winter months.

## Why Winter Tires Matter

Winter tires are made from a softer rubber compound that stays flexible in cold temperatures — below 7°C. This flexibility allows the tire to grip the road better than all-season tires, which harden and lose traction in the cold.

## Key Benefits

- **Shorter stopping distances** — Up to 25% shorter on snow and ice
- **Better traction** — Deep tread and siping grip slippery surfaces
- **Improved handling** — Stay in control during sudden maneuvers
- **Insurance savings** — Some Ontario insurers offer discounts for winter tire use

## When to Install

Plan to install winter tires when temperatures consistently stay below 7°C — typically late October to early November in the GTA. Remove them once spring temperatures are reliably above 7°C, usually by mid-April.

## Winter Tire Maintenance

Check pressure monthly (it drops in cold weather). Rotate at mid-season. Inspect tread depth — replace when below 4/32" for safe winter performance.
    `.trim(),
  },
  {
    slug: "how-to-read-tire-size",
    title: "How to Read Your Tire Size",
    excerpt:
      "Decode the numbers and letters on your tire sidewall to find the right fit for your vehicle.",
    category: "Basics",
    readTime: "5 min",
    published: "November 1, 2025",
    content: `
Reading a tire size might look complicated, but it's straightforward once you know what each number and letter means.

## Example: P225/65R17 95H

Let's break it down:

- **P** — Tire type: P = Passenger, LT = Light Truck
- **225** — Section width in millimeters (tread width)
- **65** — Aspect ratio (sidewall height as a percentage of width)
- **R** — Construction type: R = Radial
- **17** — Wheel diameter in inches
- **95** — Load index (how much weight the tire can carry)
- **H** — Speed rating (maximum safe speed)

## Where to Find Your Tire Size

Check these locations:
- Driver's side door jamb sticker
- Owner's manual
- Sidewall of your current tires

## Matching Your Vehicle

Always use the size recommended by your vehicle manufacturer. Installing the wrong size can affect speedometer accuracy, handling, and safety. If you're considering a different size, consult a tire professional.

## Tire Size for GTA Drivers

Brampton and Mississauga drivers should keep seasonal needs in mind when selecting tire sizes — some vehicles may benefit from a slightly narrower winter tire for better snow traction.
    `.trim(),
  },
  {
    slug: "all-season-vs-all-weather-tires",
    title: "All-Season vs. All-Weather Tires in Canada",
    excerpt:
      "Understand the key differences between all-season and all-weather tires and which is right for Canadian driving conditions.",
    category: "Seasonal",
    readTime: "7 min",
    published: "November 15, 2025",
    content: `
Canadian drivers face unique challenges, from GTA highway slush to Ontario country-road ice. Choosing between all-season and all-weather tires is a common dilemma.

## All-Season Tires

All-season tires are designed for three-season use: spring, summer, and fall. They offer:
- Balanced dry and wet performance
- Moderate tread life
- Light snow capability
- NOT recommended for sustained winter conditions

## All-Weather Tires

All-weather tires carry the three-peak mountain snowflake symbol, meaning they meet winter traction standards. Benefits include:
- True year-round capability
- Winter-rated tread compounds
- Deep siping for snow and ice grip
- No seasonal swap required

## The Canada Reality

For drivers in Brampton, Mississauga, and Toronto who face mixed winter conditions, all-weather tires offer a compelling middle ground if you prefer one set of tires year-round. However, dedicated winter tires still provide the best cold-weather performance.

## Which Should GTA Drivers Choose?

- **All-season + winter set** — Best safety, recommended for frequent highway driving
- **All-weather** — Good compromise if storage is limited or winters are milder
- **All-season only** — Only suitable if you can avoid driving in snow and ice

## The Cost Perspective

While two sets costs more upfront, you extend the life of each set by alternating, making total cost of ownership comparable over time.
    `.trim(),
  },
]

export function getGuideBySlug(slug: string): TireGuide | undefined {
  return tireGuides.find((g) => g.slug === slug)
}
