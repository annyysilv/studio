"use client";

import React from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import type { WattWiseCalculations } from "@/hooks/use-watt-wise";
import type { Appliance } from "@/types";
import { Settings, DollarSign } from "lucide-react";

interface ControlsProps {
  tariff: number;
  setTariff: (tariff: number) => void;
  calculations: WattWiseCalculations;
  appliances: Appliance[];
}

export function Controls({ tariff, setTariff }: ControlsProps) {
  return (
    <>
      <Card className="h-full">
        <CardHeader>
           <CardTitle className="flex items-center gap-2">
            <Settings className="h-6 w-6" />
            Configurações
          </CardTitle>
          <CardDescription>
            Gerencie suas configurações de custo de energia.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="tariff" className="flex items-center gap-2">
                <DollarSign className="h-4 w-4" />
                Tarifa de Energia (R$ / kWh)
                </Label>
              <Input
                id="tariff"
                type="number"
                value={tariff}
                onChange={(e) => setTariff(parseFloat(e.target.value) || 0)}
                step="0.01"
                min="0"
                placeholder="Ex: 0.75"
              />
              <p className="text-sm text-muted-foreground">
                Este é o preço que você paga por kilowatt-hora de eletricidade.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
