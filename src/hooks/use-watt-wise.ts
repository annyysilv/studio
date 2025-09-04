"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import type { Room, Appliance, ApplianceIcon } from "@/types";
import { useToast } from "@/hooks/use-toast";

const LOCAL_STORAGE_KEY = "wattwise-state";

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
  costByRoom: { id: string; name: string; cost: number }[];
  costByAppliance: { id:string; name: string; cost: number }[];
}

export function useWattWise() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [appliances, setAppliances] = useState<Appliance[]>([]);
  const [tariff, setTariff] = useState<number>(0.13); // Default tariff

  useEffect(() => {
    try {
      const storedState = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedState) {
        const {
          rooms: loadedRooms,
          appliances: loadedAppliances,
          tariff: loadedTariff,
        } = JSON.parse(storedState);
        setRooms(loadedRooms || []);
        setAppliances(loadedAppliances || []);
        setTariff(loadedTariff || 0.13);
      }
    } catch (error) {
      console.error("Failed to load state from localStorage", error);
      toast({
        title: "Could not load data",
        description: "There was an issue loading your saved data.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (!loading) {
      try {
        const stateToSave = JSON.stringify({ rooms, appliances, tariff });
        localStorage.setItem(LOCAL_STORAGE_KEY, stateToSave);
      } catch (error) {
        console.error("Failed to save state to localStorage", error);
        toast({
          title: "Could not save data",
          description: "There was an issue saving your data.",
          variant: "destructive",
        });
      }
    }
  }, [rooms, appliances, tariff, loading, toast]);

  const addRoom = useCallback((name: string) => {
    const newRoom: Room = { id: crypto.randomUUID(), name };
    setRooms((prev) => [...prev, newRoom]);
    toast({ title: "Room added", description: `"${name}" has been created.` });
  }, [toast]);

  const deleteRoom = useCallback((id: string) => {
    const roomName = rooms.find(r => r.id === id)?.name;
    setRooms((prev) => prev.filter((room) => room.id !== id));
    setAppliances((prev) => prev.filter((app) => app.roomId !== id));
     toast({ title: "Room deleted", description: `"${roomName}" and its appliances have been removed.`, variant: 'destructive'});
  }, [rooms, toast]);

  const addAppliance = useCallback(
    (roomId: string, appliance: Omit<Appliance, "id" | "roomId">) => {
      const newAppliance: Appliance = {
        ...appliance,
        id: crypto.randomUUID(),
        roomId,
      };
      setAppliances((prev) => [...prev, newAppliance]);
       toast({ title: "Appliance added", description: `"${appliance.name}" has been added.` });
    },
    [toast]
  );

  const updateAppliance = useCallback(
    (id: string, updates: Partial<Omit<Appliance, "id" | "roomId">>) => {
      setAppliances((prev) =>
        prev.map((app) => (app.id === id ? { ...app, ...updates } : app))
      );
      toast({ title: "Appliance updated", description: `"${updates.name}" has been updated.` });
    },
    [toast]
  );

  const deleteAppliance = useCallback((id: string) => {
    const appName = appliances.find(a => a.id === id)?.name;
    setAppliances((prev) => prev.filter((app) => app.id !== id));
    toast({ title: "Appliance removed", description: `"${appName}" has been removed.`, variant: 'destructive' });
  }, [appliances, toast]);

  const calculations = useMemo<WattWiseCalculations>(() => {
    const costByAppliance = appliances.map((app) => {
      const monthlyKwh = (app.power * app.dailyHours * 30) / 1000;
      const cost = monthlyKwh * tariff;
      return { id: app.id, name: app.name, cost };
    });

    const totalMonthlyCost = costByAppliance.reduce(
      (sum, app) => sum + app.cost,
      0
    );

    const costByRoom = rooms.map((room) => {
      const roomCost = appliances
        .filter((app) => app.roomId === room.id)
        .reduce((sum, app) => {
          const monthlyKwh = (app.power * app.dailyHours * 30) / 1000;
          return sum + monthlyKwh * tariff;
        }, 0);
      return { id: room.id, name: room.name, cost: roomCost };
    });

    return { totalMonthlyCost, costByRoom, costByAppliance };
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
