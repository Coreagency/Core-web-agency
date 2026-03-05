"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { LeadSourceRow } from "@/lib/data";

export function LeadSourcesChart({ data }: { data: LeadSourceRow[] }) {
  if (data.length === 0 || data.every((d) => d.count === 0)) {
    return (
      <p className="flex h-64 items-center justify-center text-sm text-muted-foreground">
        No lead source data yet.
      </p>
    );
  }

  const chartData = data.map((d) => ({ name: d.source, count: d.count }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 24, top: 4, bottom: 4 }}>
          <XAxis
            type="number"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={100}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "hsl(var(--foreground))" }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "0.5rem",
              border: "1px solid hsl(var(--border))",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              fontSize: "12px"
            }}
            formatter={(value: number) => [value, "Leads"]}
          />
          <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 6, 6, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
