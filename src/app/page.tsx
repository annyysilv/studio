"use client";

import { useWattWise } from "@/hooks/use-watt-wise";
import { Header } from "@/components/watt-wise/Header";
import { Dashboard } from "@/components/watt-wise/Dashboard";
import { FloorPlan } from "@/components/watt-wise/FloorPlan";
import { Controls } from "@/components/watt-wise/Controls";
import { Toaster } from "@/components/ui/toaster";
import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/icons";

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
        <p className="text-muted-foreground">Loading your energy profile...</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex min-h-screen w-full flex-col bg-background">
        <Header totalMonthlyCost={calculations.totalMonthlyCost} />
        <main className="flex-1 p-4 md:p-8">
          <div className="grid gap-8">
            <Dashboard calculations={calculations} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <FloorPlan
                  rooms={rooms}
                  appliances={appliances}
                  actions={actions}
                />
              </div>
              <div>
                <Controls
                  tariff={tariff}
                  setTariff={actions.setTariff}
                  calculations={calculations}
                  appliances={appliances}
                />
              </div>
            </div>
          </div>
        </main>
      </div>
      <Toaster />
    </>
  );
}
