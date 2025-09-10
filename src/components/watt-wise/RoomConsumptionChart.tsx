"use client";

import { Pie, PieChart, Tooltip, ResponsiveContainer, Cell } from "recharts";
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

  return (
    <ChartContainer config={chartConfig} className="h-[80px] w-full p-0">
      <ResponsiveContainer>
        <PieChart>
          <Tooltip
            cursor={{ fill: "hsl(var(--muted))" }}
            content={<ChartTooltipContent nameKey="name" formatter={(value, name) => `${name}: ${formatCurrency(value as number)}`} />}
          />
          <Pie
            data={data}
            dataKey="cost"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={40}
            innerRadius={25}
            paddingAngle={2}
            labelLine={false}
            label={({
              cx,
              cy,
              midAngle,
              innerRadius,
              outerRadius,
              percent,
            }) => {
              if (percent < 0.1) return null; // Don't render small labels
              const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
              const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
              const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
              return (
                <text
                  x={x}
                  y={y}
                  fill="white"
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="text-[10px] font-bold"
                >
                  {`${(percent * 100).toFixed(0)}%`}
                </text>
              );
            }}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={`hsl(var(--chart-${(index % 5) + 1}))`} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
