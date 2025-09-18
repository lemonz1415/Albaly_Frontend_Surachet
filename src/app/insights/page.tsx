"use client";

import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/solid";
import { useState, useEffect } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LabelList,
  Cell,
} from "recharts";

import axios from "axios";

interface Products {
  name: string;
  value: number;
}

interface Weeks {
  name: string;
  value: number;
}

interface Regions {
  name: string;
  growth: number;
}

interface Conversions {
  name: string;
  value: number;
}

interface TopSellingInsights {
  title: string;
  content: string;
  products: Products[];
  trend: "increase" | "decrease";
  percent: number;
}

interface CustomerDropOffInsights {
  title: string;
  content: string;
  weeks: Weeks[];
  trend: "increase" | "decrease";
  percent: number;
}

interface RegionalPerformanceInsights {
  title: string;
  content: string;
  regions: Regions[];
  trend: "increase" | "decrease";
  percent: number;
}

interface ConversionFunnelInsights {
  title: string;
  content: string;
  conversions: Conversions[];
  trend: "increase" | "decrease";
  percent: number;
}

export default function InsightsPage() {
  const [topSelling, setTopSelling] = useState<TopSellingInsights[]>([]);
  const [customerDropOff, setCustomerDropOff] = useState<
    CustomerDropOffInsights[]
  >([]);
  const [regionalPerformance, setRegionalPerformance] = useState<
    RegionalPerformanceInsights[]
  >([]);
  const [conversionFunnel, setConversionFunnel] = useState<
    ConversionFunnelInsights[]
  >([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/insights/top-selling");
        setTopSelling(res.data);
      } catch (err) {
        console.error("Error fetching insights:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/insights/customer-dropoff");
        setCustomerDropOff(res.data);
      } catch (err) {
        console.error("Error fetching top-selling:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/insights/regional-performance");
        setRegionalPerformance(res.data);
      } catch (err) {
        console.error("Error fetching top-selling:", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/api/insights/conversion-funnel");
        setConversionFunnel(res.data);
      } catch (err) {
        console.error("Error fetching top-selling:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="text-black text-2xl font-bold">Insights</div>

      <div className="flex lg:flex-row flex-col gap-4">
        {topSelling.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col flex-1 gap-4 p-6 bg-white shadow-[0_0_5px_0_rgba(0,0,0,0.2)] rounded-lg"
          >
            <div className="flex flex-row justify-between">
              <div className="text-black text-lg font-bold">{item.title}</div>

              <div
                className={`px-3 rounded-2xl flex items-center justify-start ${
                  item.trend === "increase" ? "bg-green-100" : "bg-amber-100"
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

            <div className="text-base text-gray-600">{item.content}</div>

            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={item.products.map((p) => ({
                  product: p.name,
                  sales: p.value,
                }))}
                layout="vertical"
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

                <YAxis
                  dataKey="product"
                  type="category"
                  tick={{ fill: "#000", fontWeight: 600 }}
                />
                <XAxis type="number" hide />
                <Bar
                  dataKey="sales"
                  fill="#3b82f6"
                  radius={8}
                  barSize={10}
                  background={{ fill: "#ddd" }}
                >
                  <LabelList
                    dataKey="sales"
                    position="top"
                    style={{ fill: "#000", fontWeight: "600" }}
                    formatter={(val: any) => `$${val.toLocaleString()}`}
                    offset={10}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ))}

        {customerDropOff.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col flex-1 gap-4 p-6 bg-white shadow-[0_0_5px_0_rgba(0,0,0,0.2)] rounded-lg"
          >
            <div className="flex flex-row justify-between">
              <div className="text-black text-lg font-bold">{item.title}</div>
              <div
                className={`px-3 rounded-2xl flex items-center justify-start ${
                  item.trend === "increase" ? "bg-red-100" : "bg-amber-100"
                }`}
              >
                <div
                  className={`flex flex-row items-center justify-start font-semibold ${
                    item.trend === "increase"
                      ? "text-red-500"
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

            <div className="text-base text-gray-600">{item.content}</div>

            <div className="flex flex-col gap-4 text-base text-black">
              {(() => {
                const maxValue = Math.max(...item.weeks.map((w) => w.value));

                return item.weeks.map((w, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span
                      className={`w-3 h-3 rounded-full ${
                        w.value === maxValue ? "bg-red-500" : "bg-blue-500"
                      }`}
                    ></span>
                    <span className="font-medium">{w.name}</span>:{" "}
                    <span>{w.value}% churn rate</span>
                  </div>
                ));
              })()}
            </div>
          </div>
        ))}
      </div>

      <div className="flex lg:flex-row flex-col gap-4">
        {regionalPerformance.map((item, idx) => {
            const maxValue = Math.max(...item.regions.map((r) => r.growth));
            return (
          <div
            key={idx}
            className="flex flex-col flex-1 gap-4 p-6 bg-white shadow-[0_0_5px_0_rgba(0,0,0,0.2)] rounded-lg"
          >
            <div className="flex flex-row justify-between">
              <div className="text-black text-lg font-bold">{item.title}</div>

              <div
                className={`px-3 rounded-2xl flex items-center justify-start ${
                  item.trend === "increase" ? "bg-green-100" : "bg-amber-100"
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

            <div className="text-base text-gray-600">{item.content}</div>

            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={item.regions.map((r) => ({
                  region: r.name,
                  growth: r.growth,
                }))}
                layout="vertical"
                margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
              >
                <YAxis
                  dataKey="region"
                  type="category"
                  tick={{ fill: "#000", fontWeight: 600 }}
                />
                <XAxis type="number" hide />
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <Bar
                  dataKey="growth"
                  radius={8}
                  barSize={10}
                  background={{ fill: "#ddd" }}
                >
                {item.regions.map((r, i) => (
                      <Cell
                        key={i}
                        fill={r.growth === maxValue ? "#4CAF50" : "#3b82f6"}
                      />
                    ))}
                  <LabelList
                    dataKey="growth"
                    position="top"
                    style={{ fill: "#000", fontWeight: "600" }}
                    formatter={(val: any) => `$${val.toLocaleString()}`}
                    offset={10}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          )
})}

        {conversionFunnel.map((item, idx) => {
          const minValue = Math.min(...item.conversions.map((c) => c.value));
          return (
            <div
              key={idx}
              className="flex flex-col flex-1 gap-4 p-6 bg-white shadow-[0_0_5px_0_rgba(0,0,0,0.2)] rounded-lg"
            >
              <div className="flex flex-row justify-between">
                <div className="text-black text-lg font-bold">{item.title}</div>

                <div
                  className={`px-3 rounded-2xl flex items-center justify-start ${
                    item.trend === "increase" ? "bg-green-100" : "bg-amber-100"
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

              <div className="text-base text-gray-600">{item.content}</div>

              <ResponsiveContainer width="100%" height={200}>
                <BarChart
                  data={item.conversions.map((c) => ({
                    name: c.name,
                    value: c.value,
                  }))}
                  layout="vertical"
                  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                  <YAxis
                    dataKey="name"
                    type="category"
                    tick={{ fill: "#000", fontWeight: 600 }}
                  />
                  <XAxis type="number" hide />
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <Bar
                    dataKey="value"
                    radius={8}
                    barSize={10}
                    background={{ fill: "#ddd" }}
                  >
                    {item.conversions.map((c, i) => (
                      <Cell
                        key={i}
                        fill={c.value === minValue ? "#f59e0b" : "#3b82f6"}
                      />
                    ))}
                    <LabelList
                      dataKey="value"
                      position="top"
                      style={{ fill: "#000", fontWeight: "600" }}
                      formatter={(val: any) => `$${val.toLocaleString()}`}
                      offset={10}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          );
        })}
      </div>
    </div>
  );
}
