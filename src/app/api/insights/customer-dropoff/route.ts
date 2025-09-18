import { NextResponse } from "next/server";

export async function GET() {
  const mockData = [
    {
      title: "Customer Drop-Off",
      content: "Week 3 saw a 17% increase in user churn.",
      weeks: [
        { name: "Week 1", value: 3 },
        { name: "Week 2", value: 5 },
        { name: "Week 3", value: 17 },
        { name: "Week 4", value: 8 },
      ],
      trend: "increase",
      percent: 17,
    },
  ];
  return NextResponse.json(mockData);
}