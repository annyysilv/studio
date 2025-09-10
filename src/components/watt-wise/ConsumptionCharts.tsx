"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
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
import { BarChart as BarChartIcon } from "lucide-react";

interface ConsumptionChartsProps {
  calculations: WattWiseCalculations;
}

export function ConsumptionCharts({ calculations }: ConsumptionChartsProps) {
  const roomCostData = useMemo(() => {
    return calculations.costByRoom.map((item) => ({
      name: item.name,
      cost: item.cost,
    }));
  }, [calculations.costByRoom]);

  const roomChartConfig = useMemo(() => {
    const config: any = {};
    roomCostData.forEach((item, index) => {
        config[item.name] = {
            label: item.name,
            color: `hsl(var(--chart-${(index % 5) + 1}))`,
        };
    });
    return config;
  }, [roomCostData]);
  
  const formatCurrency = (value: number) => `R$${value.toFixed(2)}`;
  
  return (
    <div className="grid grid-cols-1 gap-8">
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
           <ChartContainer config={roomChartConfig} className="h-[300px] w-full">
              <BarChart
                data={roomCostData}
                layout="vertical"
                margin={{ top: 5, right: 10, left: -10, bottom: 5 }}
                accessibilityLayer
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <YAxis
                  dataKey="name"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <XAxis type="number" tickFormatter={formatCurrency} />
                <Tooltip
                  cursor={{ fill: "hsl(var(--muted))" }}
                  content={<ChartTooltipContent formatter={formatCurrency} />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="cost" layout="vertical" radius={4}>
                   {roomCostData.map((entry, index) => (
                      <cell key={`cell-${index}`} fill={roomChartConfig[entry.name]?.color} />
                    ))}
                </Bar>
              </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
