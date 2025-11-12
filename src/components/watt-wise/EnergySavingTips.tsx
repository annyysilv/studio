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
import {
  Lightbulb,
  Refrigerator,
  Wind,
  Tv,
  CookingPot,
  Wrench,
} from "lucide-react";

const tips = [
  {
    category: "Iluminação",
    icon: Lightbulb,
    items: [
      "Troque lâmpadas incandescentes por LED. Elas consomem até 80% menos energia e duram muito mais.",
      "Aproveite ao máximo a luz natural. Abra cortinas e persianas durante o dia.",
      "Pinte paredes e tetos com cores claras para refletir melhor a luz e diminuir a necessidade de iluminação artificial.",
      "Apague as luzes ao sair de um cômodo, mesmo que seja por um curto período.",
      "Use sensores de presença em áreas de passagem, como corredores e garagens.",
    ],
  },
  {
    category: "Eletrodomésticos",
    icon: Tv,
    items: [
      "Desligue os aparelhos da tomada quando não estiverem em uso. O modo stand-by também consome energia.",
      "Ao comprar novos aparelhos, procure sempre pelo Selo Procel de Eficiência Energética (Classe A).",
      "Use máquinas de lavar roupa e louça com a carga máxima para otimizar o uso de água e energia.",
      "Evite o uso de extensões e benjamins (adaptadores T), pois podem causar perdas de energia e sobrecarga.",
      "Configure o modo 'economia de energia' em seus dispositivos eletrônicos, como TVs e computadores.",
    ],
  },
  {
    category: "Refrigeração",
    icon: Refrigerator,
    items: [
      "Não guarde alimentos quentes na geladeira. Deixe-os esfriar até a temperatura ambiente primeiro.",
      "Verifique regularmente a vedação da porta da geladeira. Uma borracha gasta aumenta significativamente o consumo.",
      "Evite abrir a porta da geladeira desnecessariamente e por tempo prolongado.",
      "Instale a geladeira em local bem ventilado, longe de fontes de calor como fogão, forno e luz solar direta.",
      "Limpe a parte traseira (condensador) da geladeira periodicamente para garantir seu bom funcionamento.",
    ],
  },
  {
    category: "Climatização",
    icon: Wind,
    items: [
      "Mantenha os filtros do ar-condicionado sempre limpos para garantir sua máxima eficiência.",
      "No verão, ajuste a temperatura do ar-condicionado para cerca de 23°C. Temperaturas muito baixas consomem muito mais.",
      "Mantenha portas e janelas bem fechadas ao usar o ar-condicionado ou aquecedor.",
      "Use ventiladores de teto. Eles podem reduzir a sensação térmica e diminuir a necessidade de usar o ar-condicionado.",
      "Considere instalar cortinas ou persianas térmicas para ajudar a isolar o ambiente.",
    ],
  },
  {
    category: "Cozinha",
    icon: CookingPot,
    items: [
      "Use o micro-ondas para reaquecer pequenas porções de comida; ele é mais eficiente que o forno.",
      "Ao cozinhar, tampe as panelas para acelerar o cozimento e economizar gás ou eletricidade.",
      "Otimize o uso do forno, assando vários pratos de uma só vez, se possível.",
      "Não abra o forno desnecessariamente enquanto ele estiver em uso para não perder calor.",
    ],
  },
  {
    category: "Dicas Gerais",
    icon: Wrench,
    items: [
      "No chuveiro elétrico, use a posição 'verão' nos dias mais quentes. Isso pode economizar até 30% da energia do banho.",
      "Evite banhos demorados. Quanto menos tempo o chuveiro ficar ligado, maior a economia.",
      "Verifique se há vazamentos de energia (fuga de corrente) em sua instalação elétrica. Contrate um eletricista qualificado para a inspeção.",
      "Acumule roupas para passar de uma só vez, pois o ferro de passar consome muita energia para aquecer.",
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
