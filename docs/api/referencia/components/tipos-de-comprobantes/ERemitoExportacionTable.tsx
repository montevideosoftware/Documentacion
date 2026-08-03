import ComprobantesTable from "./ComprobantesTable";

export default function ERemitoExportacionTable() {
  return (
    <ComprobantesTable
      rows={[{ name: "e-Remito de Exportación", code: 124, ccode: 224 }]}
    />
  );
}
