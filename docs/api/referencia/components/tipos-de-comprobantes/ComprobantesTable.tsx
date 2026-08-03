import DataTable, { Column } from "@site/src/components/DataTable";

type ComprobanteColumn = {
  name: string;
  code: number;
  ccode: number; // Contingencia
};

export default function ComprobantesTable({
  rows,
}: {
  rows: ComprobanteColumn[];
}) {
  const columns: Column<ComprobanteColumn>[] = [
    {
      key: "name",
      header: "Descripción",
    },
    {
      key: "code",
      header: "Código",
      align: "right",
    },
    {
      key: "ccode",
      header: "Código (Contingencia)",
      align: "right",
    },
  ];

  return <DataTable columns={columns} data={rows} />;
}
