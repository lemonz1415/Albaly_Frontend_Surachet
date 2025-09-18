import { NextResponse } from "next/server";

export async function GET() {
  const mockData = [
    {
      title: "Monthly Performance",
      months: [
        { name: "Jan", revenue: 4000 },
        { name: "Feb", revenue: 3000 },
        { name: "Mar", revenue: 2000 },
        { name: "Apr", revenue: 2700 },
        { name: "May", revenue: 1890 },
        { name: "Jun", revenue: 2390 },
        { name: "July", revenue: 4390 },
      ],
      totalRevenue: 20450,
      trend: "increase",
      percent: "83.68% vs last period",
    },
  ];
  return NextResponse.json(mockData);
}