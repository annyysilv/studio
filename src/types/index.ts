export type ApplianceIcon =
  | "lightbulb"
  | "tv"
  | "refrigerator"
  | "wind"
  | "thermometer"
  | "plug"
  | "shower"
  | "microwave"
  | "gamepad"
  | "computer";

export interface Appliance {
  id: string;
  name: string;
  roomId: string;
  power: number; // in watts
  dailyHours: number;
  icon: ApplianceIcon;
}

export interface Room {
  id: string;
  name: string;
}
