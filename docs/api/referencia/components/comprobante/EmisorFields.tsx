import { FieldType } from "../../../../../src/models/FieldColumn";
import RequestFieldsTable, { FieldRequirement } from "./RequestFieldsTable";

export default function EmisorFields() {
  return (
    <RequestFieldsTable
      fields={[
        {
          name: "SucursalCodigo",
          type: FieldType.Integer,
          required: FieldRequirement.Required,
          description: "Código de la sucursal.",
        },
        {
          name: "Nombre",
          type: FieldType.Text,
          description: "Nombre de la sucursal.",
        },
        {
          name: "Domicilio",
          type: FieldType.Text,
          required: FieldRequirement.Required,
          description: "Domicilio fiscal de la sucursal.",
        },
        {
          name: "Ciudad",
          type: FieldType.Text,
          required: FieldRequirement.Required,
          description: "Ciudad del domicilio fiscal de la sucursal.",
        },
        {
          name: "Departamento",
          type: FieldType.Text,
          required: FieldRequirement.Required,
          description: "Departamento de la sucursal.",
        },
      ]}
    />
  );
}
