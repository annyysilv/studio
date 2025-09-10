"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Pie,
  PieChart,
  Cell,
  Label,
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
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import type { WattWiseCalculations } from "@/hooks/use-watt-wise";
import { useMemo } from "react";
import { BarChart as BarChartIcon, PieChart as PieChartIcon } from "lucide-react";

interface ConsumptionChartsProps {
  calculations: WattWiseCalculations;
}

export function ConsumptionCharts({ calculations }: ConsumptionChartsProps) {
  const roomCostData = useMemo(() => {
    return calculations.costByRoom
      .map((item) => ({
        name: item.name,
        cost: item.cost,
      }))
      .sort((a, b) => b.cost - a.cost);
  }, [calculations.costByRoom]);
  
  const applianceCostData = useMemo(() => {
    return calculations.costByAppliance
      .filter((app) => app.cost > 0)
      .map((item) => ({
        name: item.name,
        value: item.cost,
      }))
      .sort((a, b) => b.value - a.value);
  }, [calculations.costByAppliance]);

  const roomChartConfig = {
    cost: {
      label: "Custo",
      color: "hsl(var(--chart-1))",
    },
  };
  
   const applianceChartConfig = useMemo(() => {
    const config: any = {};
    if (applianceCostData.length > 0) {
      applianceCostData.forEach((app) => {
        config[app.name] = {
          label: app.name,
        };
      });
    }
    return {
        ...config,
        value: {
            label: 'Custo',
        }
    };
  }, [applianceCostData]);

  const formatCurrency = (value: number) => `R$${value.toFixed(2)}`;
  
  const totalCost = useMemo(() => {
    return applianceCostData.reduce((acc, curr) => acc + curr.value, 0);
  }, [applianceCostData]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChartIcon className="h-6 w-6" />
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
              <XAxis type="number" dataKey="cost" tickFormatter={formatCurrency} />
              <Tooltip
                cursor={{ fill: "hsl(var(--muted))" }}
                content={<ChartTooltipContent formatter={formatCurrency} />}
              />
              <Bar dataKey="cost" layout="vertical" radius={4}>
                {roomCostData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={`hsl(var(--chart-${(index % 5) + 1}))`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      
      {applianceCostData.length > 0 ? (
        <ChartContainer
          config={applianceChartConfig}
          className="w-full h-full"
        >
          <Card className="flex flex-col h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChartIcon className="h-6 w-6" />
                Consumo por Eletrodoméstico
              </CardTitle>
              <CardDescription>
                Custo percentual de cada eletrodoméstico.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center pb-0">
              <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                <Tooltip
                  content={<ChartTooltipContent nameKey="name" formatter={(value) => `${formatCurrency(value)} (${((value / totalCost) * 100).toFixed(0)}%)`} />}
                />
                <Pie
                  data={applianceCostData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  strokeWidth={5}
                  label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {applianceCostData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={`hsl(var(--chart-${(index % 5) + 1}))`}
                    />
                  ))}
                  <Label
                    content={({ viewBox }) => {
                      if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                        return (
                          <text
                            x={viewBox.cx}
                            y={viewBox.cy}
                            textAnchor="middle"
                            dominantBaseline="middle"
                          >
                            <tspan
                              x={viewBox.cx}
                              y={viewBox.cy}
                              className="fill-foreground text-3xl font-bold"
                            >
                              {formatCurrency(totalCost)}
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy || 0) + 24}
                              className="fill-muted-foreground"
                            >
                              Total
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </Pie>
              </PieChart>
            </CardContent>
            <CardFooter className="flex-col gap-2 text-sm pt-4">
              <ChartLegend
                content={<ChartLegendContent nameKey="name" />}
                className="flex items-center justify-center"
              />
            </CardFooter>
          </Card>
        </ChartContainer>
      ) : (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <PieChartIcon className="h-6 w-6"/>
                    Consumo por Eletrodoméstico
                </CardTitle>
                <CardDescription>
                    Custo percentual de cada eletrodoméstico.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center">
                <div className="h-full min-h-[250px] flex items-center justify-center text-muted-foreground text-center">
                    <p>Adicione um eletrodoméstico para ver o gráfico.</p>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
