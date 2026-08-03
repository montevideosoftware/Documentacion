import { FieldType } from "../../../../../src/models/FieldColumn";
import RequestFieldsTable, {
  FieldRequirement,
  requiredIf,
} from "./RequestFieldsTable";

export default function ReferenciasFields() {
  return (
    <RequestFieldsTable
      fields={[
        {
          name: "Id",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description: "Identificador del comprobante a referenciar.",
          conditions: [
            requiredIf(
              <>
                No se informa <code>Razon</code>
              </>,
            ),
          ],
        },
        {
          name: "Razon",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: "Razón de la referencia.",
          conditions: [
            requiredIf(
              <>
                No se informa <code>Id</code>
              </>,
            ),
          ],
        },
      ]}
    />
  );
}
