import { NextResponse } from "next/server";

export async function GET() {
  const mockData = [
    {
      title: "Recent Activity",
      activities: [
        { name: "New Customer sign-up", detail: "Enterprise client from Germany", time: "2 hours ago", icon:"ClockIcon" },
        { name: "Order #38492 completed", detail: "$4,320.00 - 8 items", time: "5 hours ago", icon:"CheckCircleIcon" },
        { name: "Low inventory alert", detail: "Product SKU-8829 below threshold", time: "1 day ago", icon:"ExclamationTriangleIcon" },
      ],
    },
  ];
  return NextResponse.json(mockData);
}