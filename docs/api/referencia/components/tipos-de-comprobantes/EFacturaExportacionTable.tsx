import ComprobantesTable from "./ComprobantesTable";

export default function EFacturaExportacionTable() {
  return (
    <ComprobantesTable
      rows={[
        { name: "e-Factura Exportación", code: 121, ccode: 221 },
        {
          name: "Nota de Crédito de e-Factura Exportación",
          code: 122,
          ccode: 222,
        },
        {
          name: "Nota de Débito de e-Factura Exportación",
          code: 123,
          ccode: 223,
        },
      ]}
    />
  );
}
