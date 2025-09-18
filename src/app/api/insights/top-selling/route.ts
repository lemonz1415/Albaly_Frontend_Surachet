import { NextResponse } from "next/server";

export async function GET() {
  const mockData = [
    {
      title: "Top-Selling Product",
      content: "Product A outperformed by 23%.",
      products: [
        { name: "Product A", value: 45230 },
        { name: "Product B", value: 32180 },
      ],
      trend: "increase",
      percent: 23,
    },
  ];
  return NextResponse.json(mockData);
}
