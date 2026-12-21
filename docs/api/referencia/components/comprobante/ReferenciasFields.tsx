import Link from "@docusaurus/Link";
import { FieldType } from "../../../../../src/models/FieldColumn";
import { IdMonedas } from "../constants/idmoneda";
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
          required: FieldRequirement.Optional,
          description: "Identificador del comprobante a referenciar.",
        },
        {
          name: "CfeId",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description: (
            <>
              Identifica el{" "}
              <Link to="../../referencia/tipos-de-comprobantes">
                tipo de comprobante
              </Link>{" "}
              a referenciar.
            </>
          ),
          conditions: [
            requiredIf(
              <>
                No se informa <code>Id</code> ni <code>Razon</code>
              </>,
              <>
                Se informa <code>Serie</code>, <code>Numero</code>,{" "}
                <code>FechaEmision</code>, <code>IdMoneda</code> o{" "}
                <code>Monto</code>
              </>,
            ),
          ],
        },
        {
          name: "Serie",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: "Serie del comprobante a referenciar.",
          conditions: [
            requiredIf(
              <>
                No se informa <code>Id</code> ni <code>Razon</code>
              </>,
              <>
                Se informa <code>CfeId</code>, <code>Numero</code>,{" "}
                <code>FechaEmision</code>, <code>IdMoneda</code> o{" "}
                <code>Monto</code>
              </>,
            ),
          ],
        },
        {
          name: "Numero",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description: "Número del comprobante a referenciar.",
          conditions: [
            requiredIf(
              <>
                No se informa <code>Id</code> ni <code>Razon</code>
              </>,
              <>
                Se informa <code>CfeId</code>, <code>Serie</code>,{" "}
                <code>FechaEmision</code>, <code>IdMoneda</code> o{" "}
                <code>Monto</code>
              </>,
            ),
          ],
        },
        {
          name: "FechaEmision",
          type: FieldType.Date,
          required: FieldRequirement.Conditional,
          description: "Fecha de emisión del comprobante a referenciar.",
          conditions: [
            requiredIf(
              <>
                No se informa <code>Id</code> ni <code>Razon</code>
              </>,
              <>
                Se informa <code>CfeId</code>, <code>Serie</code>,{" "}
                <code>Numero</code>, <code>IdMoneda</code> o <code>Monto</code>
              </>,
            ),
          ],
        },
        {
          name: "IdMoneda",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description:
            "Moneda en la que se expresa el comprobante a referenciar.",
          conditions: [
            requiredIf(
              <>
                No se informa <code>Id</code> ni <code>Razon</code>
              </>,
              <>
                Se informa <code>TipoCambio</code> o <code>Monto</code>
              </>,
            ),
          ],
          values: IdMonedas,
        },
        {
          name: "TipoCambio",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description:
            "Cotización de la moneda en la que se expresa el comprobante a referenciar.",
          conditions: [
            requiredIf(
              <>
                No se informa <code>Id</code> ni <code>Razon</code>
              </>,
              <>
                <code>IdMoneda</code> es distinto de 1 (UYU)
              </>,
            ),
          ],
        },
        {
          name: "Monto",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description: "Monto del comprobante a referenciar.",
          conditions: [
            requiredIf(
              <>
                No se informa <code>Id</code> ni <code>Razon</code>
              </>,
              <>
                Se informa <code>IdMoneda</code> o <code>TipoCambio</code>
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
            requiredIf("No se informa ninguno de los campos anteriores"),
          ],
        },
      ]}
    />
  );
}
