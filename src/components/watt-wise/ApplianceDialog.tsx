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
  ShowerHead,
  Microwave,
  Gamepad2,
  Laptop,
} from "lucide-react";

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
  { value: "plug", label: "Geral", icon: Plug },
  { value: "lightbulb", label: "Lâmpada", icon: Lightbulb },
  { value: "tv", label: "TV", icon: Tv },
  { value: "refrigerator", label: "Geladeira", icon: Refrigerator },
  { value: "wind", label: "Ventilador / Ar Cond.", icon: Wind },
  { value: "thermometer", label: "Aquecedor", icon: Thermometer },
  { value: "shower", label: "Chuveiro", icon: ShowerHead },
  { value: "microwave", label: "Micro-ondas", icon: Microwave },
  { value: "gamepad", label: "Videogame", icon: Gamepad2 },
  { value: "computer", label: "Computador", icon: Laptop },
];

const formSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  power: z.coerce
    .number()
    .min(1, "A potência deve ser maior que 0.")
    .int("A potência deve ser um número inteiro."),
  dailyHours: z.coerce
    .number()
    .min(0, "As horas devem ser um número positivo.")
    .max(24, "Não pode exceder 24 horas."),
  icon: z.enum([
    "lightbulb",
    "tv",
    "refrigerator",
    "wind",
    "thermometer",
    "plug",
    "shower",
    "microwave",
    "gamepad",
    "computer",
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
            {appliance ? "Editar Eletrodoméstico" : "Adicionar Eletrodoméstico"}
          </DialogTitle>
          <DialogDescription>
            Insira os detalhes do eletrodoméstico. Clique em salvar quando terminar.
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
                  <FormLabel>Nome do Eletrodoméstico</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: TV da Sala" {...field} />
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
                    <FormLabel>Potência (Watts)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Ex: 150" {...field} />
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
                    <FormLabel>Uso (Horas/Dia)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="Ex: 4" {...field} />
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
                  <FormLabel>Ícone</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um ícone" />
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
                {appliance ? "Salvar Alterações" : "Adicionar"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
