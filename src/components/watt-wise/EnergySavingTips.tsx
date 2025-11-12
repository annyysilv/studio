"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Lightbulb, Refrigerator, Wind, Tv } from "lucide-react";

const tips = [
  {
    category: "Iluminação",
    icon: Lightbulb,
    items: [
      "Troque lâmpadas incandescentes por LED. Elas consomem até 80% menos energia.",
      "Aproveite a luz natural. Abra cortinas e persianas durante o dia.",
      "Pinte paredes e tetos com cores claras para refletir melhor a luz.",
      "Apague as luzes ao sair de um cômodo, mesmo que por pouco tempo.",
    ],
  },
  {
    category: "Eletrodomésticos",
    icon: Tv,
    items: [
      "Desligue os aparelhos da tomada quando não estiverem em uso. O modo stand-by também consome energia.",
      "Procure por aparelhos com o Selo Procel de Eficiência Energética (Classe A).",
      "Use máquinas de lavar roupa e louça com a carga máxima para otimizar o uso de água e energia.",
      "Evite usar extensões e benjamins (adaptadores T). Eles podem causar perdas de energia.",
    ],
  },
  {
    category: "Refrigeração",
    icon: Refrigerator,
    items: [
      "Não guarde alimentos quentes na geladeira. Espere esfriarem.",
      "Verifique a vedação da porta da geladeira. Uma borracha gasta aumenta o consumo.",
      "Evite abrir a porta da geladeira desnecessariamente.",
      "Instale a geladeira em local ventilado, longe de fontes de calor como fogão e luz solar.",
    ],
  },
  {
    category: "Climatização",
    icon: Wind,
    items: [
      "Mantenha os filtros do ar condicionado limpos para garantir sua eficiência.",
      "No verão, ajuste a temperatura do ar condicionado para cerca de 23°C.",
      "Feche portas e janelas ao usar o ar condicionado ou aquecedor.",
      "Use ventiladores de teto. Eles podem reduzir a sensação térmica e diminuir a necessidade do ar condicionado.",
    ],
  },
];

export function EnergySavingTips() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-yellow-400" />
          Dicas para Economizar Energia
        </CardTitle>
        <CardDescription>
          Pequenas mudanças de hábito podem gerar uma grande economia na sua conta de luz.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {tips.map((tip, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                  <tip.icon className="h-5 w-5 text-primary" />
                  <span className="font-medium">{tip.category}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
                  {tip.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
