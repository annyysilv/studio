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
      return "Nenhum eletrodoméstico adicionado.";
    }
    const summary = appliances
      .map(
        (app) =>
          `${app.name} (${app.power}W) usado por ${app.dailyHours} horas/dia`
      )
      .join(", ");
    return `Os eletrodomésticos incluem: ${summary}.`;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      if (!location) {
        throw new Error("A localização é obrigatória.");
      }
      const applianceUsage = generateApplianceUsageSummary();
      const response = await suggestOptimalTariff({
        applianceUsage,
        location,
        currentTariff,
      });
      setResult(response);
    } catch (e: any) {
      setError(e.message || "Ocorreu um erro inesperado.");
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
          <DialogTitle>Consultor de Tarifas IA</DialogTitle>
          <DialogDescription>
            Deixe nossa IA encontrar uma tarifa de energia melhor para você. Por favor, informe sua localização.
          </DialogDescription>
        </DialogHeader>

        {!result && (
          <div className="space-y-4 py-4">
            <div className="grid items-center gap-1.5">
              <Label htmlFor="location">Cidade, Estado (Ex: São Paulo, SP)</Label>
              <Input
                id="location"
                placeholder="Digite sua localização"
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
            <AlertTitle>Erro</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {result && (
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle>Recomendação</AlertTitle>
            <AlertDescription>
              <div className="space-y-2">
                <p>
                  Tarifa Sugerida:{" "}
                  <strong className="text-primary">
                    R$ {result.suggestedTariff.toFixed(4)} / kWh
                  </strong>
                </p>
                <p>
                  <strong>Justificativa:</strong> {result.reasoning}
                </p>
              </div>
            </AlertDescription>
          </Alert>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={handleClose}>
            {result ? 'Fechar' : 'Cancelar'}
          </Button>
          {!result && (
            <Button onClick={handleSubmit} disabled={loading || !location}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Obter Sugestão
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
