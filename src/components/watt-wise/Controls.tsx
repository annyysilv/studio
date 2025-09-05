"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TariffSuggestionDialog } from "./TariffSuggestionDialog";
import type { WattWiseCalculations } from "@/hooks/use-watt-wise";
import type { Appliance } from "@/types";

interface ControlsProps {
  tariff: number;
  setTariff: (tariff: number) => void;
  calculations: WattWiseCalculations;
  appliances: Appliance[];
}

export function Controls({ tariff, setTariff, appliances }: ControlsProps) {
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);

  return (
    <>
      <Card className="h-full">
        <CardHeader>
          <CardTitle>Configurações</CardTitle>
          <CardDescription>Gerencie suas configurações de custo de energia.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="tariff">Tarifa de Energia (R$ / kWh)</Label>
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
             <Button onClick={() => setIsSuggestionOpen(true)} className="w-full">
                <Sparkles className="mr-2 h-4 w-4" />
                Obter Sugestão de Tarifa com IA
            </Button>
          </div>
        </CardContent>
      </Card>
       <TariffSuggestionDialog 
        isOpen={isSuggestionOpen}
        setIsOpen={setIsSuggestionOpen}
        currentTariff={tariff}
        appliances={appliances}
      />
    </>
  );
}
