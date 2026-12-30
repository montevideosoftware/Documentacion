import FieldsTable from "@site/src/components/FieldsTable";
import { FieldColumn, FieldType } from "@site/src/models/FieldColumn";

export default function StatusHistoryResponseFields() {
  return (
    <FieldsTable<FieldColumn>
      fields={[
        {
          name: "status",
          type: FieldType.Text,
          description: "Estado del comprobante en ese momento.",
        },
        {
          name: "code",
          type: FieldType.Text,
          description: "Código del rechazo informado por DGI, si corresponde.",
        },
        {
          name: "reason",
          type: FieldType.Text,
          description: "Motivo del rechazo informado por DGI, si corresponde.",
        },
        {
          name: "detail",
          type: FieldType.Text,
          description: "Detalle del rechazo informado por DGI, si corresponde.",
        },
        {
          name: "createdAt",
          type: FieldType.DateTime,
          description: "Fecha y hora en que se registró el cambio de estado.",
        },
      ]}
    />
  );
}
