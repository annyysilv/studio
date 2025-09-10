"use client";

import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell, Legend } from "recharts";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { WattWiseCalculations } from "@/hooks/use-watt-wise";
import { useMemo } from "react";
import { PieChart as PieChartIcon, BarChart as BarChartIcon } from "lucide-react";

interface ConsumptionChartsProps {
  calculations: WattWiseCalculations;
}

export function ConsumptionCharts({ calculations }: ConsumptionChartsProps) {
  const chartData = useMemo(() => {
    return calculations.costByAppliance.map((item, index) => ({
      name: item.name,
      value: item.cost,
      fill: `hsl(var(--chart-${(index % 5) + 1}))`,
    }));
  }, [calculations.costByAppliance]);

  const formatCurrency = (value: number) => `R$${value.toFixed(2)}`;

  const pieData = calculations.costByAppliance.filter(app => app.cost > 0).map((item, index) => ({
    name: item.name,
    cost: item.cost,
    fill: `hsl(var(--chart-${(index % 5) + 1}))`,
  }));

  const chartConfig = {
    cost: {
      label: "Custo (R$)",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PieChartIcon className="h-6 w-6"/>
            Consumo por Eletrodoméstico
          </CardTitle>
          <CardDescription>
            Detalhamento do custo mensal para cada aparelho.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col items-center justify-center p-4">
          {pieData.length > 0 ? (
            <ChartContainer
              config={chartConfig}
              className="mx-auto aspect-square h-full max-h-[280px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip
                    cursor={{ fill: "hsl(var(--muted))" }}
                    content={<ChartTooltipContent 
                      formatter={(value) => formatCurrency(value as number)}
                    />}
                  />
                  <Pie
                    data={pieData}
                    dataKey="cost"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    labelLine={false}
                    label={({
                      cx,
                      cy,
                      midAngle,
                      innerRadius,
                      outerRadius,
                      percent,
                    }) => {
                      const RADIAN = Math.PI / 180;
                      const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                      const x = cx + radius * Math.cos(-midAngle * RADIAN);
                      const y = cy + radius * Math.sin(-midAngle * RADIAN);

                      return (
                        <text
                          x={x}
                          y={y}
                          fill="white"
                          textAnchor={x > cx ? "start" : "end"}
                          dominantBaseline="central"
                          className="text-xs font-bold"
                        >
                          {`${(percent * 100).toFixed(0)}%`}
                        </text>
                      );
                    }}
                  >
                    {pieData.map((entry) => (
                      <Cell
                        key={`cell-${entry.name}`}
                        fill={entry.fill}
                      />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          ) : (
             <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
              <PieChartIcon className="h-12 w-12 opacity-50 mb-2" />
              <p>Adicione eletrodomésticos para ver o gráfico de consumo.</p>
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
           <CardTitle className="flex items-center gap-2">
            <BarChartIcon className="h-6 w-6"/>
            Consumo por Cômodo
          </CardTitle>
          <CardDescription>
            Detalhamento do custo mensal para cada cômodo.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={calculations.costByRoom}
                margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
                accessibilityLayer
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis 
                  dataKey="name"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis tickFormatter={formatCurrency} />
                <Tooltip
                  cursor={{ fill: "hsl(var(--muted))" }}
                  content={<ChartTooltipContent formatter={formatCurrency} />}
                />
                <Bar dataKey="cost" fill="var(--color-cost)" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}