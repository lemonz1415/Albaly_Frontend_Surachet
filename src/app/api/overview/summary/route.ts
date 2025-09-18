import { NextResponse } from "next/server";

export async function GET() {
  const mockData = [
        { title: "Total Sales", value: 1245,  trend: "increase", percent: 12, icon: "ChartBarIcon" },
        { title: "Active Customers", value: 320,  trend: "increase", percent: 8, icon: "UsersIcon" },
        { title: "Inventory Status", value: 5600,  trend: "decrease", percent: 3, icon: "GiftIcon" },
  ];
  return NextResponse.json(mockData);
}