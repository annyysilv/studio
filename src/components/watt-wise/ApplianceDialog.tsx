"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Lightbulb,
  Tv,
  Refrigerator,
  Wind,
  Thermometer,
  Plug,
} from "lucide-react";
import type { UseFormReturn } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Appliance, ApplianceIcon } from "@/types";

const applianceIcons: {
  value: ApplianceIcon;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { value: "plug", label: "General", icon: Plug },
  { value: "lightbulb", label: "Lightbulb", icon: Lightbulb },
  { value: "tv", label: "TV", icon: Tv },
  { value: "refrigerator", label: "Refrigerator", icon: Refrigerator },
  { value: "wind", label: "Fan / AC", icon: Wind },
  { value: "thermometer", label: "Heater", icon: Thermometer },
];

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  power: z.coerce
    .number()
    .min(1, "Power must be greater than 0.")
    .int("Power must be a whole number."),
  dailyHours: z.coerce
    .number()
    .min(0, "Hours must be positive.")
    .max(24, "Cannot exceed 24 hours."),
  icon: z.enum([
    "lightbulb",
    "tv",
    "refrigerator",
    "wind",
    "thermometer",
    "plug",
  ]),
});

type ApplianceFormValues = z.infer<typeof formSchema>;

interface ApplianceDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSubmit: (values: ApplianceFormValues) => void;
  appliance?: Appliance;
  roomId: string;
}

export function ApplianceDialog({
  isOpen,
  setIsOpen,
  onSubmit,
  appliance,
  roomId,
}: ApplianceDialogProps) {
  const form = useForm<ApplianceFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: appliance
      ? {
          name: appliance.name,
          power: appliance.power,
          dailyHours: appliance.dailyHours,
          icon: appliance.icon,
        }
      : {
          name: "",
          power: 100,
          dailyHours: 1,
          icon: "plug",
        },
  });

  const handleFormSubmit = (values: ApplianceFormValues) => {
    onSubmit(values);
    form.reset();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {appliance ? "Edit Appliance" : "Add Appliance"}
          </DialogTitle>
          <DialogDescription>
            Enter the details of the appliance. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleFormSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Appliance Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Living Room TV" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="power"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Power (Watts)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g. 150" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="dailyHours"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Usage (Hours/Day)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g. 4" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="icon"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Icon</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an icon" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {applianceIcons.map(({ value, label, icon: Icon }) => (
                        <SelectItem key={value} value={value}>
                          <div className="flex items-center gap-2">
                            <Icon className="h-4 w-4" />
                            <span>{label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">
                {appliance ? "Save Changes" : "Add Appliance"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
