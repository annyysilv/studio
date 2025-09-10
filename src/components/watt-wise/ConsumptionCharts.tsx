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
  CardFooter,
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
  const roomCostData = useMemo(() => {
    return calculations.costByRoom.map((item) => ({
      name: item.name,
      cost: item.cost,
    }));
  }, [calculations.costByRoom]);

  const applianceCostData = useMemo(() => {
    return calculations.costByAppliance.map((item) => ({
      name: item.name,
      cost: item.cost,
    }));
  }, [calculations.costByAppliance]);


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

  const applianceChartConfig = useMemo(() => {
     const config: any = {};
    applianceCostData.forEach((item, index) => {
        config[item.name] = {
            label: item.name,
            color: `hsl(var(--chart-${(index % 5) + 1}))`,
        };
    });
    return config;
  }, [applianceCostData]);
  
  const formatCurrency = (value: number) => `R$${value.toFixed(2)}`;
  
  const pieData = useMemo(() => applianceCostData.filter(appliance => appliance.cost > 0), [applianceCostData]);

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
              config={applianceChartConfig}
              className="mx-auto aspect-square h-full max-h-[300px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel formatter={(value, name) => `${name}: ${formatCurrency(value as number)}`} />}
                />
                <Pie
                  data={pieData}
                  dataKey="cost"
                  nameKey="name"
                  innerRadius={60}
                  strokeWidth={5}
                >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={applianceChartConfig[entry.name]?.color} />
                    ))}
                </Pie>
              </PieChart>
            </ChartContainer>
          ) : (
             <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
              <PieChartIcon className="h-12 w-12 opacity-50 mb-2" />
              <p>Adicione eletrodomésticos para ver o gráfico.</p>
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
                  width={80}
                />
                <XAxis type="number" tickFormatter={formatCurrency} />
                <ChartTooltip
                  cursor={{ fill: "hsl(var(--muted))" }}
                  content={<ChartTooltipContent formatter={formatCurrency} />}
                />
                <Bar dataKey="cost" layout="vertical" radius={4}>
                   {roomCostData.map((entry) => (
                      <Cell key={`cell-${entry.name}`} fill={roomChartConfig[entry.name]?.color} />
                    ))}
                </Bar>
              </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
