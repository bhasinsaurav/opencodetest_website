export interface Rebate {
  id: string
  title: string
  description: string
  brand: string
  amount: string
  expiry: string
  details: string
  image?: string
}

export const rebates: Rebate[] = [
  {
    id: "michelin-summer-2026",
    title: "Michelin Summer Savings",
    description: "Get up to $100 back on a set of 4 Michelin tires.",
    brand: "Michelin",
    amount: "Up to $100",
    expiry: "August 31, 2026",
    details:
      "Purchase any set of 4 eligible Michelin passenger or light truck tires and receive a prepaid Mastercard rebate of up to $100. Offer valid at participating dealers.",
  },
  {
    id: "bridgestone-spring-2026",
    title: "Bridgestone Spring Drive",
    description: "Save up to $80 on select Bridgestone tires.",
    brand: "Bridgestone",
    amount: "Up to $80",
    expiry: "July 15, 2026",
    details:
      "Get a prepaid card rebate of up to $80 when you buy 4 eligible Bridgestone tires. Valid on Turanza, Potenza, and Dueler series tires.",
  },
  {
    id: "goodyear-promo-2026",
    title: "Goodyear Assurance Offer",
    description: "Receive a $60 rebate on select Goodyear tires.",
    brand: "Goodyear",
    amount: "$60",
    expiry: "September 30, 2026",
    details:
      "Buy 4 eligible Goodyear Assurance or Wrangler tires and receive a $60 prepaid card rebate. Limit one per household.",
  },
  {
    id: "continental-all-season-2026",
    title: "Continental All-Season Rebate",
    description: "Save $70 on a set of Continental tires.",
    brand: "Continental",
    amount: "$70",
    expiry: "October 15, 2026",
    details:
      "Purchase 4 eligible Continental tires including TrueContact, ExtremeContact, or PureContact series and receive a $70 prepaid card rebate.",
  },
  {
    id: "pirelli-performance-2026",
    title: "Pirelli Performance Rebate",
    description: "Get $50 back on select Pirelli tires.",
    brand: "Pirelli",
    amount: "$50",
    expiry: "August 1, 2026",
    details:
      "Buy 4 eligible Pirelli Cinturato or Scorpion tires and receive a $50 prepaid card rebate. Offer available while supplies last.",
  },
  {
    id: "hankook-value-2026",
    title: "Hankook Value Rebate",
    description: "Save $40 when you buy 4 Hankook tires.",
    brand: "Hankook",
    amount: "$40",
    expiry: "November 30, 2026",
    details:
      "Receive a $40 prepaid card rebate when purchasing 4 eligible Hankook Kinergy or Ventus tires. A great value on quality tires.",
  },
]
