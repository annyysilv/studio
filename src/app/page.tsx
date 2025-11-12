"use client";

import { useWattWise } from "@/hooks/use-watt-wise";
import { Header } from "@/components/watt-wise/Header";
import { Dashboard } from "@/components/watt-wise/Dashboard";
import { FloorPlan } from "@/components/watt-wise/FloorPlan";
import { Controls } from "@/components/watt-wise/Controls";
import { Toaster } from "@/components/ui/toaster";
import { Logo } from "@/components/icons";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Wallet, Zap } from "lucide-react";
import { EnergySavingTips } from "@/components/watt-wise/EnergySavingTips";

export default function Home() {
  const {
    loading,
    rooms,
    appliances,
    tariff,
    actions,
    calculations,
  } = useWattWise();

  if (loading) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-background gap-4">
        <Logo className="h-16 w-16 text-primary animate-pulse" />
        <p className="text-muted-foreground">Carregando seu perfil de energia...</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex min-h-screen w-full flex-col bg-background">
        <Header />
        <main className="flex-1 p-4 md:p-8">
          <div className="grid gap-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Controls
                tariff={tariff}
                setTariff={actions.setTariff}
                calculations={calculations}
                appliances={appliances}
              />
              <div className="grid grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Wallet className="h-6 w-6" />
                      Custo Mensal
                    </CardTitle>
                    <CardDescription>
                      Custo total estimado.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-center p-6">
                    <div className="text-5xl font-bold text-primary">
                      R$ {calculations.totalMonthlyCost.toFixed(2)}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Zap className="h-6 w-6" />
                      Consumo Total
                    </CardTitle>
                    <CardDescription>
                      Consumo total em kWh.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-center p-6">
                    <div className="text-5xl font-bold text-primary">
                      {calculations.totalMonthlyKwh.toFixed(1)}{" "}
                      <span className="text-2xl text-muted-foreground">kWh</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <Dashboard calculations={calculations} />

            <FloorPlan
              rooms={rooms}
              appliances={appliances}
              actions={actions}
              calculations={calculations}
            />

            <EnergySavingTips />
          </div>
        </main>
      </div>
      <Toaster />
    </>
  );
}
