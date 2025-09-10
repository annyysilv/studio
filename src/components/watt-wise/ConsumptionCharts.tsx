"use client";

import { Pie, PieChart, Cell } from "recharts";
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
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import type { WattWiseCalculations } from "@/hooks/use-watt-wise";
import { useMemo } from "react";
import { PieChart as PieChartIcon, BarChart as BarChartIcon } from "lucide-react";

interface ConsumptionChartsProps {
  calculations: WattWiseCalculations;
}

export function ConsumptionCharts({ calculations }: ConsumptionChartsProps) {
    const chartData = useMemo(() => {
    return calculations.costByAppliance.map((item) => ({
      name: item.name,
      cost: item.cost,
    }));
  }, [calculations.costByAppliance]);


  const chartConfig = useMemo(() => {
    const config: any = {};
    chartData.forEach((item, index) => {
        config[item.name] = {
            label: item.name,
            color: `hsl(var(--chart-${(index % 5) + 1}))`,
        };
    });
    config.cost = {
      label: "Custo (R$)",
      color: "hsl(var(--primary))",
    }
    return config;
  }, [chartData]);
  
  const formatCurrency = (value: number) => `R$${value.toFixed(2)}`;
  
  const pieData = chartData.filter(app => app.cost > 0);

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
              className="mx-auto aspect-square h-full max-h-[300px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel formatter={formatCurrency} />}
                />
                <Pie
                  data={pieData}
                  dataKey="cost"
                  nameKey="name"
                  innerRadius={60}
                  strokeWidth={5}
                >
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={chartConfig[entry.name]?.color} />
                    ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          ) : (
             <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
              <PieChartIcon className="h-12 w-12 opacity-50 mb-2" />
              <p>Adicione eletrodomésticos para ver o gráfico de consumo.</p>
            </div>
          )}
        </CardContent>
         {pieData.length > 0 && (
          <CardFooter className="flex-col gap-2 text-sm">
            <ChartLegend
              content={<ChartLegendContent nameKey="name" />}
              className="-translate-y-4"
            />
          </CardFooter>
        )}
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
           <ChartContainer config={chartConfig} className="h-[300px] w-full">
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
                <ChartTooltip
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
