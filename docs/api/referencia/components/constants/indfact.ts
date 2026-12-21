import { FieldValue } from "../comprobante/RequestFieldsTable";

export const IndFacts: FieldValue[] = [
  {
    value: 1,
    description: "Exento de IVA.",
  },
  {
    value: 2,
    description: "Gravado a tasa mínima.",
  },
  {
    value: 3,
    description: "Gravado a tasa básica.",
  },
  {
    value: 4,
    description: "Gravado a otra tasa / IVA sobre fictos.",
  },
  {
    value: 5,
    description: "Entrega gratuita.",
  },
  {
    value: 6,
    description: "Producto o servicio no facturable.",
  },
  {
    value: 7,
    description: "Producto o servicio no facturable negativo.",
  },
  {
    value: 8,
    description: "Ítem a rebajar en remitos.",
  },
  {
    value: 9,
    description: "Ítem a ajustar en resguardos.",
  },
  {
    value: 10,
    description: "Exportación y asimiladas.",
  },
  {
    value: 11,
    description: "Impuesto percibido.",
  },
  {
    value: 12,
    description: "IVA en suspenso.",
  },
  {
    value: 13,
    description: "Ítem vendido por un no contribuyente.",
  },
  {
    value: 14,
    description:
      "Ítem vendido por un contribuyente IVA Mínimo, Monotributo o Monotributo MIDES.",
  },
  {
    value: 15,
    description: "Ítem vendido por un contribuyente IMEBA.",
  },
  {
    value: 16,
    description:
      "Ítem vendido por contribuyentes con obligación IVA Mínimo, Monotributo o Monotributo MIDES.",
  },
  {
    value: 17,
    description:
      "Compra de moneda extranjera para su reventa y la contrapartida es en moneda local.",
  },
];
