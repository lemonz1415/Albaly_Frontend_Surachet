import { NextResponse } from "next/server";

export async function GET() {
  const mockData = [
    {
      title: "Regional Performance",
      content: "APAC region showing strongest growth this quarter.",
      regions: [
        { name: "North America", growth: 245000 },
        { name: "Europe", growth: 190000 },
        { name: "APAC", growth: 340000 },
      ],
      trend: "increase",
      percent: 8,
    },
  ];
  return NextResponse.json(mockData);
}
