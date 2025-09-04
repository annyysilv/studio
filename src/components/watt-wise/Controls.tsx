"use client";

import React, { useState } from "react";
import { BrainCircuit } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { TariffSuggestionDialog } from "@/components/watt-wise/TariffSuggestionDialog";
import type { WattWiseCalculations } from "@/hooks/use-watt-wise";
import type { Appliance } from "@/types";

interface ControlsProps {
  tariff: number;
  setTariff: (tariff: number) => void;
  calculations: WattWiseCalculations;
  appliances: Appliance[];
}

export function Controls({ tariff, setTariff, calculations, appliances }: ControlsProps) {
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);

  return (
    <>
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
            <CardDescription>Manage your energy cost settings.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="tariff">Energy Tariff ($ / kWh)</Label>
                <Input
                  id="tariff"
                  type="number"
                  value={tariff}
                  onChange={(e) => setTariff(parseFloat(e.target.value) || 0)}
                  step="0.01"
                  min="0"
                  placeholder="e.g. 0.13"
                />
                <p className="text-sm text-muted-foreground">
                  This is the price you pay per kilowatt-hour of electricity.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-primary/10 to-background">
          <CardHeader>
            <div className="flex items-center gap-3">
              <BrainCircuit className="h-6 w-6 text-primary" />
              <CardTitle>AI Tariff Advisor</CardTitle>
            </div>
            <CardDescription>
              Get an AI-powered recommendation for a better energy tariff based on your usage.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" onClick={() => setIsSuggestionOpen(true)}>
              Suggest Optimal Tariff
            </Button>
          </CardContent>
        </Card>
      </div>

      <TariffSuggestionDialog
        isOpen={isSuggestionOpen}
        setIsOpen={setIsSuggestionOpen}
        currentTariff={tariff}
        appliances={appliances}
      />
    </>
  );
}
