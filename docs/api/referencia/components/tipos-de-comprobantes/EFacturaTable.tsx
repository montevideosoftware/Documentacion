import ComprobantesTable from "./ComprobantesTable";

export default function EFacturaTable() {
  return (
    <ComprobantesTable
      rows={[
        { name: "e-Factura", code: 111, ccode: 211 },
        { name: "Nota de Crédito de e-Factura", code: 112, ccode: 212 },
        { name: "Nota de Débito de e-Factura", code: 113, ccode: 213 },
        { name: "e-Factura Venta por Cuenta Ajena", code: 141, ccode: 241 },
        {
          name: "Nota de Crédito de e-Factura Venta por Cuenta Ajena",
          code: 142,
          ccode: 242,
        },
        {
          name: "Nota de Débito de e-Factura Venta por Cuenta Ajena",
          code: 143,
          ccode: 243,
        },
      ]}
    />
  );
}
