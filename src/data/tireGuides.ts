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
    slug: "how-to-read-tire-size",
    title: "How to Read Tire Size",
    excerpt:
      "Learn to decode tire size markings like P225/65R17 to find the right tires for your vehicle.",
    category: "Basics",
    readTime: "5 min",
    published: "January 10, 2026",
    content: `
Understanding tire size markings is essential when shopping for new tires. A typical tire size looks like this: **P225/65R17 95H**.

## Breaking It Down

- **P** — Passenger vehicle type (LT = Light Truck, no letter = European metric)
- **225** — Section width in millimeters
- **65** — Aspect ratio (sidewall height as a percentage of width)
- **R** — Radial construction
- **17** — Wheel diameter in inches
- **95** — Load index
- **H** — Speed rating

## How to Find Your Tire Size

Check the driver's side door jamb sticker, your owner's manual, or your current tire's sidewall. Never rely solely on what's currently mounted — the previous owner may have installed the wrong size.

## Why It Matters

Using the correct tire size ensures proper speedometer accuracy, handling, and load capacity. Incorrect sizing can lead to rubbing, poor performance, and even safety hazards.
    `.trim(),
  },
  {
    slug: "all-season-vs-winter-tires",
    title: "All-Season vs. Winter Tires",
    excerpt:
      "Understand the differences between all-season and winter tires to make an informed choice for your driving needs.",
    category: "Seasonal",
    readTime: "7 min",
    published: "January 15, 2026",
    content: `
Choosing between all-season and winter tires depends on your climate, driving habits, and safety priorities.

## All-Season Tires

All-season tires are designed to provide balanced performance in dry, wet, and light snow conditions. They feature:
- Moderate tread depth and rubber compound
- Suitable for year-round use in mild climates
- Longer tread life than winter tires

## Winter Tires

Winter tires (also called snow tires) are engineered for cold weather:
- Softer rubber compound that stays flexible below 45°F
- Deeper tread with aggressive siping for snow and ice traction
- Significantly shorter stopping distances on snow and ice

## Which Should You Choose?

If you live where temperatures regularly drop below 45°F and you see snow or ice, invest in a dedicated set of winter tires. The safety benefits are dramatic. In mild climates with occasional light snow, high-quality all-season tires may suffice.

## The Compromise

All-weather tires offer a middle ground with the severe snow service rating but year-round usability. Consider them if you want one set that handles light winter conditions.
    `.trim(),
  },
  {
    slug: "tire-pressure-guide",
    title: "Tire Pressure Guide",
    excerpt:
      "Proper tire pressure is critical for safety, fuel economy, and tire longevity. Learn how to check and maintain it.",
    category: "Maintenance",
    readTime: "4 min",
    published: "January 20, 2026",
    content: `
Maintaining correct tire pressure is one of the simplest yet most impactful things you can do for your vehicle.

## Why Tire Pressure Matters

Proper inflation affects:
- **Safety** — Underinflated tires overheat and can fail
- **Fuel economy** — Low pressure increases rolling resistance
- **Tread life** — Incorrect pressure causes uneven wear
- **Handling** — Proper pressure ensures responsive steering

## How to Check

1. Check pressure when tires are cold (driven less than a mile)
2. Remove the valve stem cap and press a tire gauge firmly
3. Compare the reading to the recommended pressure (listed on the driver's door jamb sticker, NOT the sidewall)
4. Inflate or deflate as needed
5. Repeat monthly and before long trips

## Common Mistakes

- Using the maximum pressure listed on the tire sidewall (that's the maximum, not the recommendation)
- Checking pressure after driving (readings will be falsely high)
- Ignoring the TPMS warning light

## Seasonal Adjustments

Tire pressure drops roughly 1 PSI for every 10°F drop in temperature. Check more frequently during seasonal transitions.
    `.trim(),
  },
  {
    slug: "when-to-replace-tires",
    title: "When to Replace Your Tires",
    excerpt:
      "Know the signs of tire wear and when it's time to invest in a new set of tires for your safety.",
    category: "Maintenance",
    readTime: "6 min",
    published: "February 1, 2026",
    content: `
Knowing when to replace your tires can keep you safe and prevent costly damage. Here are the key indicators.

## Tread Depth

The legal minimum tread depth in most states is 2/32 of an inch. Here's how to check:
- **Penny Test** — Insert a penny into the tread with Lincoln's head down. If you can see the top of his head, it's time to replace
- **Tread wear indicators** — Bars molded into the tread grooves become visible at 2/32"
- **Depth gauge** — The most accurate method

For winter performance, replace at 4/32" or 5/32".

## Age

Tires degrade over time regardless of tread depth. Replace tires that are 6+ years old, and never use tires older than 10 years. Check the DOT code on the sidewall — the last four digits indicate the week and year of manufacture.

## Visible Damage

Replace tires showing any of these signs:
- Bulges or blisters on the sidewall
- Cracks in the rubber
- Vibration while driving (could indicate internal separation)
- Uneven wear patterns (also check your alignment)

## Performance Decline

If you notice reduced traction in rain, longer stopping distances, or increased road noise, your tires may need replacement even if tread depth appears adequate.
    `.trim(),
  },
  {
    slug: "tire-rotation-guide",
    title: "Tire Rotation Guide",
    excerpt:
      "Regular tire rotation extends tread life and ensures even wear. Learn the right rotation pattern for your vehicle.",
    category: "Maintenance",
    readTime: "5 min",
    published: "February 10, 2026",
    content: `
Tire rotation is a simple maintenance task that pays dividends in extended tire life and improved performance.

## Why Rotate Tires?

Front and rear tires wear differently due to weight distribution, steering, and drivetrain forces. Regular rotation ensures all tires wear evenly, maximizing their lifespan.

## How Often?

Most manufacturers recommend rotating every 5,000 to 8,000 miles — typically at every oil change. Check your owner's manual for specific intervals.

## Rotation Patterns

The correct pattern depends on your vehicle's drivetrain:
- **Front-wheel drive** — Move front tires straight back, cross rear tires to front
- **Rear-wheel drive** — Move rear tires straight forward, cross front tires to back
- **All-wheel drive** — Cross all four tires (left front to right rear, etc.)
- **Directional tires** — Front-to-back only (same side)

## What to Look For

During rotation, inspect for uneven wear patterns that could indicate alignment or suspension issues. Check tire pressure and adjust as needed.
    `.trim(),
  },
  {
    slug: "understanding-speed-ratings",
    title: "Understanding Speed Ratings",
    excerpt:
      "Tire speed ratings indicate the maximum safe speed. Learn what they mean and how to choose the right rating for your vehicle.",
    category: "Basics",
    readTime: "4 min",
    published: "February 20, 2026",
    content: `
Speed ratings indicate the maximum speed a tire can safely maintain over time. They're part of the tire size code (e.g., the "H" in P225/65R17 95H).

## Common Speed Ratings

- **T** — 118 mph (190 km/h) — Touring tires
- **H** — 130 mph (210 km/h) — Performance sedans
- **V** — 149 mph (240 km/h) — High-performance
- **W** — 168 mph (270 km/h) — Ultra-high performance
- **Y** — 186 mph (300 km/h) — Exotic/supercar tires

## Can I Downrate?

You should never install tires with a lower speed rating than the vehicle manufacturer recommends. However, a higher-rated tire is always acceptable and can improve handling.

## Trade-offs

Higher speed-rated tires typically offer better handling but may sacrifice ride comfort and tread life. Choose the rating that matches your actual driving needs — not everyone needs Y-rated tires for highway commuting.
    `.trim(),
  },
]

export function getGuideBySlug(slug: string): TireGuide | undefined {
  return tireGuides.find((g) => g.slug === slug)
}
