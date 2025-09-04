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
} from "lucide-react";

import type { Room, Appliance, ApplianceIcon } from "@/types";
import type { WattWiseActions } from "@/hooks/use-watt-wise";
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
import { Input } from "@/components/ui/input";
import { ApplianceDialog } from "./ApplianceDialog";

interface FloorPlanProps {
  rooms: Room[];
  appliances: Appliance[];
  actions: WattWiseActions;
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
};

export function FloorPlan({ rooms, appliances, actions }: FloorPlanProps) {
  const [newRoomName, setNewRoomName] = useState("");
  const [applianceState, setApplianceState] = useState<ApplianceState>({
    isOpen: false,
    roomId: null,
  });

  const handleAddRoom = () => {
    if (newRoomName.trim()) {
      actions.addRoom(newRoomName);
      setNewRoomName("");
    }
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

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>My Home</CardTitle>
          <CardDescription>
            Manage your rooms and appliances. Add a room to get started.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => {
              const roomAppliances = appliances.filter(
                (app) => app.roomId === room.id
              );
              return (
                <Card key={room.id} className="flex flex-col">
                  <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-lg font-medium">
                      {room.name}
                    </CardTitle>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently delete the room "{room.name}" and all its appliances. This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => actions.deleteRoom(room.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-2">
                    {roomAppliances.length > 0 ? (
                      roomAppliances.map((app) => {
                        const Icon = applianceIcons[app.icon];
                        return (
                          <div
                            key={app.id}
                            className="flex items-center justify-between text-sm p-2 rounded-md bg-background"
                          >
                            <div className="flex items-center gap-2">
                              <Icon className="h-5 w-5 text-primary" />
                              <span>{app.name}</span>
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
                      <p className="text-sm text-muted-foreground p-2">
                        No appliances yet.
                      </p>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => openApplianceDialog(room.id)}
                    >
                      <Plus className="mr-2 h-4 w-4" /> Add Appliance
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
             {rooms.length === 0 && (
              <div className="sm:col-span-2 lg:col-span-3 text-center p-8 border-2 border-dashed rounded-lg flex flex-col items-center justify-center">
                <Home className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold">Your home is empty</h3>
                <p className="text-muted-foreground">Add a room to begin calculating your energy costs.</p>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <div className="flex w-full max-w-sm items-center space-x-2">
            <Input
              type="text"
              placeholder="New Room Name (e.g. Kitchen)"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddRoom()}
            />
            <Button onClick={handleAddRoom}>
              <PlusCircle className="mr-2 h-4 w-4"/> Add Room
            </Button>
          </div>
        </CardFooter>
      </Card>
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
