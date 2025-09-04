"use client";

import React, { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import type { WattWiseCalculations } from "@/hooks/use-watt-wise";
import type { Appliance } from "@/types";

interface ControlsProps {
  tariff: number;
  setTariff: (tariff: number) => void;
  calculations: WattWiseCalculations;
  appliances: Appliance[];
}

export function Controls({ tariff, setTariff }: ControlsProps) {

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
      </div>
    </>
  );
}
