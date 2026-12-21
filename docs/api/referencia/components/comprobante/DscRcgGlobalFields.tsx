import { FieldType } from "../../../../../src/models/FieldColumn";
import RequestFieldsTable, { FieldRequirement } from "./RequestFieldsTable";

export default function DscRcgGlobalFields() {
  return (
    <RequestFieldsTable
      fields={[
        {
          name: "TipoMovimiento",
          type: FieldType.Text,
          required: FieldRequirement.Required,
          description:
            "Indica si el concepto corresponde a un descuento (D) o un recargo (R).",
        },
        {
          name: "Tipo",
          type: FieldType.Integer,
          required: FieldRequirement.Required,
          description:
            "Indica si el valor del descuento o recargo se expresa como un importe fijo ($) o como un porcentaje (%).",
        },
        {
          name: "Codigo",
          type: FieldType.Integer,
          required: FieldRequirement.Optional,
          description:
            "Código que identifica el concepto de descuento o recargo.",
        },
        {
          name: "Glosa",
          type: FieldType.Text,
          required: FieldRequirement.Required,
          description: "Descripción del concepto de descuento o recargo.",
        },
        {
          name: "Valor",
          type: FieldType.Decimal,
          required: FieldRequirement.Required,
          description:
            "Valor del descuento o recargo. Si el tipo es porcentaje (%), se debe indicar el porcentaje y el sistema calcula el importe correspondiente. Si es un importe fijo ($), se debe indicar directamente el monto.",
        },
        {
          name: "IndFactId",
          type: FieldType.Integer,
          required: FieldRequirement.Required,
          description:
            "Indicador de facturación al que se aplica el descuento o recargo.",
        },
      ]}
    />
  );
}
