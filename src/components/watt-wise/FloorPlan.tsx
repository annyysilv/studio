"use client";

import React, { useState } from "react";
import {
  Plus,
  Trash2,
  Edit,
  Lightbulb,
  Tv,
  Refrigerator,
  Wind,
  Thermometer,
  Plug,
  Home,
  PlusCircle,
  ShowerHead,
  Microwave,
  Gamepad2,
  Laptop,
  DoorOpen,
} from "lucide-react";

import type { Room, Appliance, ApplianceIcon } from "@/types";
import type { WattWiseActions, WattWiseCalculations } from "@/hooks/use-watt-wise";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ApplianceDialog } from "./ApplianceDialog";
import { RoomDialog } from "./RoomDialog";
import { RoomConsumptionChart } from "./RoomConsumptionChart";

interface FloorPlanProps {
  rooms: Room[];
  appliances: Appliance[];
  actions: WattWiseActions;
  calculations: WattWiseCalculations;
}

interface ApplianceState {
  isOpen: boolean;
  roomId: string | null;
  appliance?: Appliance;
}

const applianceIcons: Record<
  ApplianceIcon,
  React.ComponentType<{ className?: string }>
> = {
  lightbulb: Lightbulb,
  tv: Tv,
  refrigerator: Refrigerator,
  wind: Wind,
  thermometer: Thermometer,
  plug: Plug,
  shower: ShowerHead,
  microwave: Microwave,
  gamepad: Gamepad2,
  computer: Laptop,
};

export function FloorPlan({ rooms, appliances, actions, calculations }: FloorPlanProps) {
  const [isRoomDialogOpen, setIsRoomDialogOpen] = useState(false);
  const [applianceState, setApplianceState] = useState<ApplianceState>({
    isOpen: false,
    roomId: null,
  });

  const handleAddRoom = (name: string) => {
    actions.addRoom(name);
    setIsRoomDialogOpen(false);
  };

  const openApplianceDialog = (roomId: string, appliance?: Appliance) => {
    setApplianceState({ isOpen: true, roomId, appliance });
  };

  const closeApplianceDialog = () => {
    setApplianceState({ isOpen: false, roomId: null });
  };

  const handleApplianceSubmit = (values: any) => {
    if (applianceState.appliance) {
      actions.updateAppliance(applianceState.appliance.id, values);
    } else if (applianceState.roomId) {
      actions.addAppliance(applianceState.roomId, values);
    }
    closeApplianceDialog();
  };

  const getApplianceCost = (applianceId: string) => {
    const applianceCost = calculations.costByAppliance.find(
      (app) => app.id === applianceId
    );
    return applianceCost ? applianceCost.cost : 0;
  }

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Home className="h-6 w-6"/>
            Minha Casa
          </CardTitle>
          <CardDescription>
            Gerencie seus cômodos e eletrodomésticos. Adicione um cômodo para começar.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => {
              const roomAppliances = appliances.filter(
                (app) => app.roomId === room.id
              );
              const roomCost = calculations.costByRoom.find(r => r.id === room.id)?.cost ?? 0;
              const roomConsumptionData = calculations.consumptionByRoom.find(c => c.roomId === room.id)?.appliances ?? [];

              return (
                <Card key={room.id} className="flex flex-col bg-card/50 hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="flex-row items-start justify-between space-y-0 pb-4">
                    <div className="space-y-2 flex-1 pr-4">
                      <CardTitle className="text-lg font-medium flex items-center gap-2">
                        <DoorOpen className="h-5 w-5" />
                        {room.name}
                      </CardTitle>
                       <CardDescription>
                        Custo: R$ {roomCost.toFixed(2)}
                      </CardDescription>
                      <div className="pt-2">
                        {roomConsumptionData.length > 0 ? (
                           <RoomConsumptionChart data={roomConsumptionData} />
                        ): (
                          <div className="h-[60px] flex items-center justify-center text-xs text-muted-foreground">Adicione um aparelho</div>
                        )}
                      </div>
                    </div>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 -mt-2 -mr-2 text-muted-foreground hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Isso excluirá permanentemente o cômodo "{room.name}" e todos os seus eletrodomésticos. Esta ação não pode ser desfeita.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => actions.deleteRoom(room.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Excluir
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-2">
                    {roomAppliances.length > 0 ? (
                      roomAppliances.map((app) => {
                        const Icon = applianceIcons[app.icon];
                        const cost = getApplianceCost(app.id);
                        return (
                          <div
                            key={app.id}
                            className="flex items-center justify-between text-sm p-2 rounded-md bg-background/70"
                          >
                            <div className="flex items-center gap-3">
                              <Icon className="h-5 w-5 text-primary" />
                              <div className="flex-1">
                                <span className="font-medium">{app.name}</span>
                                <div className="text-xs text-muted-foreground flex flex-wrap gap-x-2">
                                  <span>{app.power}W</span>
                                  <span>&middot;</span>
                                  <span>{app.dailyHours}h/dia</span>
                                  <span className="font-semibold text-primary/90">R$ {cost.toFixed(2)}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => openApplianceDialog(room.id, app)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => actions.deleteAppliance(app.id)}
                              >
                                <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                              </Button>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-sm text-muted-foreground p-4 text-center">
                        Nenhum eletrodoméstico aqui.
                      </p>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => openApplianceDialog(room.id)}
                    >
                      <Plus className="mr-2 h-4 w-4" /> Adicionar Eletrodoméstico
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
             {rooms.length === 0 && (
              <div className="sm:col-span-2 lg:col-span-3 text-center p-8 border-2 border-dashed rounded-lg flex flex-col items-center justify-center">
                <Home className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
                <h3 className="text-xl font-semibold">Sua casa está vazia</h3>
                <p className="text-muted-foreground">Adicione um cômodo para começar a calcular seus custos de energia.</p>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter>
           <Button onClick={() => setIsRoomDialogOpen(true)}>
              <PlusCircle className="mr-2 h-4 w-4"/> Adicionar Cômodo
            </Button>
        </CardFooter>
      </Card>

      <RoomDialog 
        isOpen={isRoomDialogOpen}
        setIsOpen={setIsRoomDialogOpen}
        onSubmit={handleAddRoom}
      />

      {applianceState.roomId && (
        <ApplianceDialog
          isOpen={applianceState.isOpen}
          setIsOpen={closeApplianceDialog}
          onSubmit={handleApplianceSubmit}
          appliance={applianceState.appliance}
          roomId={applianceState.roomId}
        />
      )}
    </>
  );
}
