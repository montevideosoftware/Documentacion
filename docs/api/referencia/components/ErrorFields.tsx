import FieldsTable from "@site/src/components/FieldsTable";
import { FieldColumn, FieldType } from "@site/src/models/FieldColumn";

export default function ErrorFields() {
  return (
    <FieldsTable<FieldColumn>
      fields={[
        {
          name: "code",
          type: FieldType.DateTime,
          description: "Código del tipo de error.",
        },
        {
          name: "messages",
          type: FieldType.Array,
          description: "Detalles del error.",
        },
        {
          name: "field",
          type: FieldType.Text,
          description: "Nombre del campo que presenta el error, si aplica.",
        },
        {
          name: "metadata",
          type: FieldType.Object,
          description: "Información extra, si aplica.",
        },
      ]}
    />
  );
}
