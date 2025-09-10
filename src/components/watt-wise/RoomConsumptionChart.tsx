"use client";

import { Bar, BarChart, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";

interface RoomConsumptionChartProps {
  data: { name: string; cost: number }[];
}

export function RoomConsumptionChart({ data }: RoomConsumptionChartProps) {
  const chartConfig = {
    cost: {
      label: "Custo",
    },
  };

  const formatCurrency = (value: number) => `R$${value.toFixed(2)}`;
  const formatLabel = (value: string) => {
    // Truncate long labels for better display in a small chart
    return value.length > 10 ? `${value.substring(0, 8)}...` : value;
  }

  return (
    <ChartContainer config={chartConfig} className="h-[60px] w-full p-0">
      <ResponsiveContainer>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 0, left: 0, bottom: 0 }}
          accessibilityLayer
        >
          <XAxis type="number" hide />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            axisLine={false}
            tickFormatter={formatLabel}
            width={60}
            tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
          />
          <Tooltip
            cursor={{ fill: "hsl(var(--muted))" }}
            content={<ChartTooltipContent indicator="line" formatter={formatCurrency} />}
          />
          <Bar
            dataKey="cost"
            fill="hsl(var(--primary))"
            radius={2}
            barSize={12}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
