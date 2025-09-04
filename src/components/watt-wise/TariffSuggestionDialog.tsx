"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Lightbulb, AlertTriangle } from "lucide-react";
import {
  suggestOptimalTariff,
  type SuggestOptimalTariffOutput,
} from "@/ai/flows/suggest-optimal-tariff";
import type { Appliance } from "@/types";

interface TariffSuggestionDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  currentTariff: number;
  appliances: Appliance[];
}

export function TariffSuggestionDialog({
  isOpen,
  setIsOpen,
  currentTariff,
  appliances,
}: TariffSuggestionDialogProps) {
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SuggestOptimalTariffOutput | null>(null);

  const generateApplianceUsageSummary = (): string => {
    if (appliances.length === 0) {
      return "No appliances added.";
    }
    const summary = appliances
      .map(
        (app) =>
          `${app.name} (${app.power}W) used for ${app.dailyHours} hours/day`
      )
      .join(", ");
    return `Appliances include: ${summary}.`;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      if (!location) {
        throw new Error("Location is required.");
      }
      const applianceUsage = generateApplianceUsageSummary();
      const response = await suggestOptimalTariff({
        applianceUsage,
        location,
        currentTariff,
      });
      setResult(response);
    } catch (e: any) {
      setError(e.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
    // Reset state after a short delay to allow dialog to close smoothly
    setTimeout(() => {
        setResult(null);
        setError(null);
        setLocation("");
    }, 300);
  };


  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>AI Tariff Advisor</DialogTitle>
          <DialogDescription>
            Let our AI find a better energy tariff for you. Please provide your
            location.
          </DialogDescription>
        </DialogHeader>

        {!result && (
          <div className="space-y-4 py-4">
            <div className="grid items-center gap-1.5">
              <Label htmlFor="location">City, State (e.g., Austin, TX)</Label>
              <Input
                id="location"
                placeholder="Enter your location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                disabled={loading}
              />
            </div>
          </div>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {result && (
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle>Recommendation</AlertTitle>
            <AlertDescription>
              <div className="space-y-2">
                <p>
                  Suggested Tariff:{" "}
                  <strong className="text-primary">
                    ${result.suggestedTariff.toFixed(4)} / kWh
                  </strong>
                </p>
                <p>
                  <strong>Reasoning:</strong> {result.reasoning}
                </p>
              </div>
            </AlertDescription>
          </Alert>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            {result ? 'Close' : 'Cancel'}
          </Button>
          {!result && (
            <Button onClick={handleSubmit} disabled={loading || !location}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get Suggestion
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
