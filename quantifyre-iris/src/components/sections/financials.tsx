"use client";

import { useState } from "react";
import { SectionWrapper, SectionItem } from "@/components/ui/section-wrapper";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Legend,
} from "recharts";

const data = [
  { year: "Year 1", revenue: 80, expenses: 75, netProfit: 5, ebitda: 6, clients: 50 },
  { year: "Year 2", revenue: 240, expenses: 120, netProfit: 120, ebitda: 50, clients: 150 },
  { year: "Year 3", revenue: 420, expenses: 200, netProfit: 220, ebitda: 52, clients: 300 },
];

export function Financials() {
  const [view, setView] = useState<"chart" | "table">("chart");

  return (
    <SectionWrapper id="financials" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionItem>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600 mb-3">
                Financials
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl md:text-5xl">
                3-year projection.
              </h2>
            </div>
            <div className="flex rounded-lg border border-stone-200 bg-white/80 p-1">
              <button
                onClick={() => setView("chart")}
                className={`rounded-md px-4 py-1.5 text-sm font-medium transition-all ${
                  view === "chart"
                    ? "bg-violet-600 text-white shadow-sm"
                    : "text-stone-500 hover:text-stone-700"
                }`}
              >
                Chart
              </button>
              <button
                onClick={() => setView("table")}
                className={`rounded-md px-4 py-1.5 text-sm font-medium transition-all ${
                  view === "table"
                    ? "bg-violet-600 text-white shadow-sm"
                    : "text-stone-500 hover:text-stone-700"
                }`}
              >
                Table
              </button>
            </div>
          </div>
        </SectionItem>

        <SectionItem className="mt-10">
          {view === "chart" ? (
            <div className="rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm">
              <ResponsiveContainer width="100%" height={360}>
                <ComposedChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                  <XAxis
                    dataKey="year"
                    tick={{ fontSize: 13, fill: "#78716c" }}
                    axisLine={{ stroke: "#d6d3d1" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#78716c" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `₹${v}L`}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e7e5e4",
                      boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                      fontSize: "13px",
                    }}
                    formatter={(value, name) => [
                      `₹${value}L`,
                      name === "revenue" ? "Revenue" : "Expenses",
                    ]}
                  />
                  <Legend
                    formatter={(value) => (
                      <span className="text-xs font-medium text-stone-500 capitalize">{value}</span>
                    )}
                  />
                  <Bar
                    dataKey="revenue"
                    fill="#7C3AED"
                    radius={[6, 6, 0, 0]}
                    animationDuration={1200}
                    animationEasing="ease-out"
                  />
                  <Bar
                    dataKey="expenses"
                    fill="#e7e5e4"
                    radius={[6, 6, 0, 0]}
                    animationDuration={1200}
                    animationEasing="ease-out"
                  />
                  <Line
                    type="monotone"
                    dataKey="netProfit"
                    stroke="#F97316"
                    strokeWidth={2.5}
                    dot={{ r: 5, fill: "#F97316", strokeWidth: 2, stroke: "#fff" }}
                    animationDuration={1400}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-stone-200/80 bg-white shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-stone-100 bg-stone-50/60">
                    <th className="px-5 py-3.5 text-left font-semibold text-stone-500 text-xs uppercase tracking-wider">
                      Metric
                    </th>
                    {data.map((d) => (
                      <th
                        key={d.year}
                        className="px-5 py-3.5 text-right font-semibold text-stone-500 text-xs uppercase tracking-wider"
                      >
                        {d.year}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "Clients", key: "clients", fmt: (v: number) => v.toString() },
                    { label: "Revenue", key: "revenue", fmt: (v: number) => (v >= 100 ? `₹${(v / 100).toFixed(1)}Cr` : `₹${v}L`) },
                    { label: "Expenses", key: "expenses", fmt: (v: number) => (v >= 100 ? `₹${(v / 100).toFixed(1)}Cr` : `₹${v}L`) },
                    { label: "Net Profit", key: "netProfit", fmt: (v: number) => (v >= 100 ? `₹${(v / 100).toFixed(1)}Cr` : `₹${v}L`) },
                    { label: "EBITDA Margin", key: "ebitda", fmt: (v: number) => `${v}%` },
                  ].map((row) => (
                    <tr key={row.label} className="border-b border-stone-50">
                      <td className="px-5 py-3 font-medium text-stone-700">{row.label}</td>
                      {data.map((d) => (
                        <td key={d.year} className="px-5 py-3 text-right text-stone-600 tabular-nums font-medium">
                          {row.fmt((d as unknown as Record<string, number>)[row.key])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="mt-4 text-center text-sm text-stone-400">
            Break-even Month 18–20 · LTV/CAC 5:1
          </p>
        </SectionItem>
      </div>
    </SectionWrapper>
  );
}
