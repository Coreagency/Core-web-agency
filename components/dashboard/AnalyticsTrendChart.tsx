"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const VIEWS_STROKE = "hsl(var(--primary))";
const CONVERSIONS_STROKE = "hsl(168, 52%, 42%)";

export function AnalyticsTrendChart({
  data,
  viewsLabel,
  conversionsLabel
}: {
  data: { date: string; views: number; conversions: number }[];
  viewsLabel: string;
  conversionsLabel: string;
}) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={(value) => (typeof value === "string" ? value.slice(5) : value)}
            tickLine={false}
            axisLine={false}
            minTickGap={16}
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
          />
          <YAxis
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "0.5rem",
              border: "1px solid hsl(var(--border))",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              fontSize: "12px"
            }}
            labelFormatter={(value) => String(value)}
          />
          <Line
            type="monotone"
            dataKey="views"
            name={viewsLabel}
            stroke={VIEWS_STROKE}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: VIEWS_STROKE }}
          />
          <Line
            type="monotone"
            dataKey="conversions"
            name={conversionsLabel}
            stroke={CONVERSIONS_STROKE}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: CONVERSIONS_STROKE }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
