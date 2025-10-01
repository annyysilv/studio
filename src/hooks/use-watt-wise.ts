"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import type { Room, Appliance } from "@/types";
import { useToast } from "@/hooks/use-toast";

const LOCAL_STORAGE_KEY = "wattwise-state";

// Helper to generate a simple ID on the client-side
const generateId = () => {
    if (typeof window !== 'undefined') {
        // Use a more robust way to generate a unique enough ID for client-side state
        return `${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 9)}`;
    }
    return '';
}

const getDefaultRooms = (): Room[] => [
    { id: generateId(), name: "Quarto 1" },
    { id: generateId(), name: "Quarto 2" },
    { id: generateId(), name: "Quarto 3" },
    { id: generateId(), name: "Banheiro" },
    { id: generateId(), name: "Sala" },
    { id: generateId(), name: "Cozinha Interna" },
    { id: generateId(), name: "Área de Lazer" },
    { id: generateId(), name: "Quintal" },
];


export interface WattWiseActions {
  addRoom: (name: string) => void;
  deleteRoom: (id: string) => void;
  addAppliance: (
    roomId: string,
    appliance: Omit<Appliance, "id" | "roomId">
  ) => void;
  updateAppliance: (
    id: string,
    updates: Partial<Omit<Appliance, "id" | "roomId">>
  ) => void;
  deleteAppliance: (id: string) => void;
  setTariff: (newTariff: number) => void;
}

export interface WattWiseCalculations {
  totalMonthlyCost: number;
  totalMonthlyKwh: number;
  costByRoom: { id: string; name: string; cost: number }[];
  costByAppliance: { id:string; name: string; cost: number }[];
  consumptionByRoom: {
    roomId: string;
    appliances: { id: string; name: string; cost: number }[];
  }[];
}

export function useWattWise() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [appliances, setAppliances] = useState<Appliance[]>([]);
  const [tariff, setTariff] = useState<number>(0.75); // Default tariff for Brazil

  useEffect(() => {
    try {
      // Only run on client
      if (typeof window !== 'undefined') {
        const storedState = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (storedState) {
          const {
            rooms: loadedRooms,
            appliances: loadedAppliances,
            tariff: loadedTariff,
          } = JSON.parse(storedState);
          setRooms(loadedRooms || []);
          setAppliances(loadedAppliances || []);
          setTariff(loadedTariff || 0.75);
        } else {
            // If no stored state, set up the default professional floor plan
            setRooms(getDefaultRooms());
        }
      }
    } catch (error) {
      console.error("Falha ao carregar o estado do localStorage", error);
      toast({
        title: "Não foi possível carregar os dados",
        description: "Houve um problema ao carregar seus dados salvos.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    // Only run on client and after initial loading
    if (!loading && typeof window !== 'undefined') {
      try {
        const stateToSave = JSON.stringify({ rooms, appliances, tariff });
        localStorage.setItem(LOCAL_STORAGE_KEY, stateToSave);
      } catch (error)        {
        console.error("Falha ao salvar o estado no localStorage", error);
        toast({
          title: "Não foi possível salvar os dados",
          description: "Houve um problema ao salvar seus dados.",
          variant: "destructive",
        });
      }
    }
  }, [rooms, appliances, tariff, loading, toast]);

  const addRoom = useCallback((name: string) => {
    if (typeof window !== "undefined") {
      const newRoom: Room = { id: generateId(), name };
      setRooms((prev) => [...prev, newRoom]);
      toast({ title: "Cômodo adicionado", description: `"${name}" foi criado.` });
    }
  }, [toast]);

  const deleteRoom = useCallback((id: string) => {
    const roomName = rooms.find(r => r.id === id)?.name;
    setRooms((prev) => prev.filter((room) => room.id !== id));
    setAppliances((prev) => prev.filter((app) => app.roomId !== id));
     toast({ title: "Cômodo excluído", description: `"${roomName}" e seus eletrodomésticos foram removidos.`, variant: 'destructive'});
  }, [rooms, toast]);

  const addAppliance = useCallback(
    (roomId: string, appliance: Omit<Appliance, "id" | "roomId">) => {
      if (typeof window !== "undefined") {
        const newAppliance: Appliance = {
          ...appliance,
          id: generateId(),
          roomId,
        };
        setAppliances((prev) => [...prev, newAppliance]);
         toast({ title: "Eletrodoméstico adicionado", description: `"${appliance.name}" foi adicionado.` });
      }
    },
    [toast]
  );

  const updateAppliance = useCallback(
    (id: string, updates: Partial<Omit<Appliance, "id" | "roomId">>) => {
      setAppliances((prev) =>
        prev.map((app) => (app.id === id ? { ...app, ...updates } : app))
      );
      toast({ title: "Eletrodoméstico atualizado", description: `"${updates.name}" foi atualizado.` });
    },
    [toast]
  );

  const deleteAppliance = useCallback((id: string) => {
    const appName = appliances.find(a => a.id === id)?.name;
    setAppliances((prev) => prev.filter((app) => app.id !== id));
    toast({ title: "Eletrodoméstico removido", description: `"${appName}" foi removido.`, variant: 'destructive' });
  }, [appliances, toast]);

  const calculations = useMemo<WattWiseCalculations>(() => {
    const applianceKwh = appliances.map((app) => {
        const monthlyKwh = (app.power * app.dailyHours * 30) / 1000;
        return { id: app.id, name: app.name, monthlyKwh, roomId: app.roomId };
    });

    const costByAppliance = applianceKwh.map(app => ({
      id: app.id,
      name: app.name,
      cost: app.monthlyKwh * tariff
    }));

    const totalMonthlyKwh = applianceKwh.reduce(
      (sum, app) => sum + app.monthlyKwh,
      0
    );

    const totalMonthlyCost = totalMonthlyKwh * tariff;

    const costByRoom = rooms.map((room) => {
      const roomCost = appliances
        .filter((app) => app.roomId === room.id)
        .reduce((sum, app) => {
          const monthlyKwh = (app.power * app.dailyHours * 30) / 1000;
          return sum + monthlyKwh * tariff;
        }, 0);
      return { id: room.id, name: room.name, cost: roomCost };
    });
    
    const consumptionByRoom = rooms.map(room => {
      const roomAppliances = costByAppliance
        .filter(applianceCost => {
          const originalAppliance = appliances.find(a => a.id === applianceCost.id);
          return originalAppliance?.roomId === room.id;
        })
        .sort((a, b) => b.cost - a.cost);

      return {
        roomId: room.id,
        appliances: roomAppliances
      };
    });

    return { totalMonthlyCost, totalMonthlyKwh, costByRoom, costByAppliance, consumptionByRoom };
  }, [appliances, rooms, tariff]);

  const actions: WattWiseActions = useMemo(() => ({
    addRoom,
    deleteRoom,
    addAppliance,
    updateAppliance,
    deleteAppliance,
    setTariff,
  }), [addRoom, deleteRoom, addAppliance, updateAppliance, deleteAppliance]);

  return {
    loading,
    rooms,
    appliances,
    tariff,
    actions,
    calculations,
  };
}
