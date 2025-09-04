"use client";

import { ConsumptionCharts } from "./ConsumptionCharts";
import type { WattWiseCalculations } from "@/hooks/use-watt-wise";

interface DashboardProps {
  calculations: WattWiseCalculations;
}

export function Dashboard({ calculations }: DashboardProps) {
  return (
    <div>
      <ConsumptionCharts calculations={calculations} />
    </div>
  );
}
