"use client";

import { Logo } from "@/components/icons";

interface HeaderProps {
  totalMonthlyCost: number;
}

export function Header({ totalMonthlyCost }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="flex items-center gap-2">
        <Logo className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold tracking-tight">WattWise</h1>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <div className="text-right">
          <div className="text-xs text-muted-foreground">Total Monthly Cost</div>
          <div className="text-2xl font-bold text-primary">
            ${totalMonthlyCost.toFixed(2)}
          </div>
        </div>
      </div>
    </header>
  );
}
