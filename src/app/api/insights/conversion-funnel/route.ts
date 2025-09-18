import { NextResponse } from "next/server";

export async function GET() {
  const mockData = [
    {
      title: "Conversion Funnel",
      content: "Checkout to purchase conversion decreased by 5%.",
      conversions: [
        { name: "VISITORS", value: 12000 },
        { name: "PRODUCT VIEW", value: 8400 },
        { name: "ADD TO CART", value: 3600 },
        { name: "PURCHASE", value: 1440 },
      ],
      trend: "decrease",
      percent: 5,
    },
  ];
  return NextResponse.json(mockData);
}