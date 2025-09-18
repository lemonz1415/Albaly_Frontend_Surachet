"use client";

import {
  ChartBarIcon,
  UsersIcon,
  GiftIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { useState, useEffect } from "react";
import axios from "axios";

interface Summary {
  title: string;
  value: number;
  trend: "increase" | "decrease" ;
  percent: number;
  icon: string;
}

interface Month {
  name: string;
  revenue: number;
}

interface MonthlyPerformance {
  title: string;
  months: Month[];
  totalRevenue: number;
  trend: string;
  percent: string;
}

interface Activity {
  name: string;
  detail: string;
  time: string;
  icon: string;
}

interface RecentActivities {
  title: string;
  activities: Activity[];
}

  const iconMap_Summary: Record<string, React.ElementType> = {
  ChartBarIcon,
  UsersIcon,
  GiftIcon,
};

const iconMap_RecentActivities: Record<string, React.ElementType> = {
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
};
export default function OverviewPage() {
  const [summary, setSummary] = useState<Summary[]>([]);
  const [monthlyPerformance, setMonthlyPerformance] = useState<MonthlyPerformance[]>([]);
  const [recentActivities, setRecentActivities] = useState<RecentActivities[]>([]);

    useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/overview/summary");
        setSummary(res.data);
      } catch (err) {
        console.error("Error fetching insights:", err);
      }
    };
    fetchData();
  }, []);

    useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/overview/monthly-performance");
        setMonthlyPerformance(res.data);
      } catch (err) {
        console.error("Error fetching insights:", err);
      }
    };
    fetchData();
  }, []);

    useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/overview/recent-activities");
        setRecentActivities(res.data);
      } catch (err) {
        console.error("Error fetching insights:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex flex-col gap-6 ">
      <div className="text-black text-2xl font-bold">Overview</div>

    <div className="flex xl:flex-row flex-col gap-4">
      {summary.map((item, idx) => {
        const IconComponent = iconMap_Summary[item.icon] || ChartBarIcon;
        return (
          <div
            key={idx}
            className="flex flex-row flex-1 justify-between p-6 bg-white shadow-[0_0_5px_0_rgba(0,0,0,0.2)] rounded-lg"
          >
            <div className="flex flex-col gap-2">
              <span className="text-gray-400 font-semibold">{item.title}</span>
              <div className="flex flex-row gap-2">
                <span className="text-black text-3xl font-semibold">
                  {item.value.toLocaleString()}
                </span>
                <div
                  className={`px-3 rounded-2xl flex items-center justify-start ${
                    item.trend === "increase"
                      ? "bg-green-100"
                      : "bg-amber-100"
                  }`}
                >
                  <div
                    className={`flex flex-row items-center justify-start font-semibold ${
                      item.trend === "increase"
                        ? "text-green-500"
                        : "text-amber-500"
                    }`}
                  >
                    <span>
                      {item.trend === "increase" ? (
                        <ArrowUpIcon className="size-4" />
                      ) : (
                        <ArrowDownIcon className="size-4" />
                      )}
                    </span>
                    <span>{item.percent}%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className={`px-5 rounded-lg flex items-center justify-center ${item.icon === "ChartBarIcon" ? "bg-blue-100" : item.icon === "UsersIcon" ? "bg-purple-100" : "bg-green-100"}`}>
              <IconComponent className={`size-8 ${item.icon === "ChartBarIcon" ? "text-blue-500" : item.icon === "UsersIcon" ? "text-purple-500" : "text-green-500"}`} />
            </div>
          </div>
        );
      })}
      </div>
      
      <div className="flex xl:flex-row flex-col gap-4">
        {recentActivities.map((item, idx) => (
        <div key={idx} className="flex flex-col flex-1 gap-4 p-6 bg-white shadow-[0_0_5px_0_rgba(0,0,0,0.2)] rounded-lg">
          <div className="text-black text-lg font-bold">{item.title}</div>

            {item.activities.map((act, i) => {
            const IconComponent = iconMap_RecentActivities[act.icon] || ClockIcon;
            return (
              <div
                key={i}
                className="flex flex-row gap-4 justify-start items-start"
              >
                <div className={`rounded-full p-2 ${act.icon === "ClockIcon" ? "bg-blue-100" : act.icon === "CheckCircleIcon" ? "bg-green-100" : "bg-amber-100"}`}>
                  <IconComponent className={`size-6 ${act.icon === "ClockIcon" ? "text-blue-500" : act.icon === "CheckCircleIcon" ? "text-green-500" : "text-amber-500"}`} />
                </div>
                <div className="flex flex-col">
                  <span className="text-base font-semibold text-black">
                    {act.name}
                  </span>
                  <span className="text-base font-medium text-gray-500">
                    {act.detail}
                  </span>
                  <span className="text-sm font-medium text-gray-400">
                    {act.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
  ))}

  {monthlyPerformance.map((item, idx) => (
        <div key={idx} className="flex flex-col flex-1 gap-4 p-6 bg-white shadow-[0_0_5px_0_rgba(0,0,0,0.2)] rounded-lg">
        
          <div className="text-black text-lg font-bold">
            {item.title}
          </div>
          
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              width={500}
              height={300}
              data={item.months}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend wrapperStyle={{ display: "none" }}/>
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#8884d8"
                strokeWidth={3}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex flex-row justify-between items-center text-sm">
            <span className="text-gray-500 font-medium">Total Revenue: ${item.totalRevenue.toLocaleString()}</span>
                 <div
                    className={`flex flex-row items-center justify-start font-semibold ${
                      item.trend === "increase"
                        ? "text-green-500"
                        : "text-amber-500"
                    }`}
                  >
                    <span>
                      {item.trend === "increase" ? (
                        <ArrowUpIcon className="size-4" />
                      ) : (
                        <ArrowDownIcon className="size-4" />
                      )}
                    </span>
                    <span>{item.percent}</span>
                  </div>
          </div>    
           
        </div>
         ))} 
      </div>
    </div>
  );
}
