export interface Rebate {
  id: string
  title: string
  description: string
  brand: string
  amount: string
  expiry: string
  details: string
  link: string
}

export const rebates: Rebate[] = [
  {
    id: "goodyear-80",
    title: "Goodyear $80 Rebate",
    description: "Save $80 on select Goodyear tires.",
    brand: "Goodyear",
    amount: "$80",
    expiry: "[Expiry date placeholder]",
    details:
      "Purchase a set of 4 eligible Goodyear tires and receive an $80 prepaid card rebate. Valid on select passenger and light truck tires. See dealer for details.",
    link: "https://www.goodyear.com/rebates",
  },
  {
    id: "hankook-100",
    title: "Hankook $100 Rebate",
    description: "Save $100 on select Hankook tires.",
    brand: "Hankook",
    amount: "$100",
    expiry: "[Expiry date placeholder]",
    details:
      "Receive a $100 prepaid card rebate when you buy 4 eligible Hankook tires. Offer valid on select passenger and performance models.",
    link: "https://www.hankooktire.com/rebates",
  },
  {
    id: "kumho-60",
    title: "Kumho $60 Rebate",
    description: "Save $60 on select Kumho tires.",
    brand: "Kumho",
    amount: "$60",
    expiry: "[Expiry date placeholder]",
    details:
      "Get a $60 prepaid card rebate on a set of 4 eligible Kumho tires. Valid at participating dealers across the GTA.",
    link: "https://www.kumhotire.com/rebates",
  },
  {
    id: "michelin-100",
    title: "Michelin $100 Rebate",
    description: "Save up to $100 on select Michelin tires.",
    brand: "Michelin",
    amount: "$100",
    expiry: "[Expiry date placeholder]",
    details:
      "Purchase 4 eligible Michelin tires and receive up to $100 back via prepaid card. Offer applies to select passenger and light truck tires.",
    link: "https://www.michelin.com/rebates",
  },
]
