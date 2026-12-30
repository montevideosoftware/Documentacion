import Link from "@docusaurus/Link";
import { FieldType } from "../../../../../src/models/FieldColumn";
import { IndFacts } from "../constants/indfact";
import TipoComprobanteLink, { FamilyLinkType } from "../TipoComprobanteLink";
import RequestFieldsTable, {
  FieldRequirement,
  optionalIf,
} from "./RequestFieldsTable";

export default function DetallesFields() {
  return (
    <RequestFieldsTable
      fields={[
        {
          name: "NroLin",
          type: FieldType.Integer,
          required: FieldRequirement.Required,
          description: "Número de línea, comenzando en 1.",
        },
        {
          name: "Codigo",
          type: FieldType.Text,
          description: "Código del ítem en el catálogo de origen.",
        },
        {
          name: "TipoCodigo",
          type: FieldType.Text,
          description: (
            <>
              Tipo de codificación utilizada en <code>Codigo</code>.
            </>
          ),
        },
        {
          name: "Codigo2",
          type: FieldType.Text,
          description: "Código adicional del ítem en tu propio catálogo.",
        },
        {
          name: "TipoCodigo2",
          type: FieldType.Text,
          description: (
            <>
              Tipo de codificación utilizada en <code>Codigo2</code>.
            </>
          ),
        },
        {
          name: "IndFactId",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description: "Indicador de facturación del ítem.",
          conditions: [
            optionalIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO} /> o{" "}
                <TipoComprobanteLink family={FamilyLinkType.ERESGUARDO} />
              </>,
            ),
          ],
          values: IndFacts,
        },
        {
          name: "Nombre",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: "Nombre del ítem.",
          conditions: [
            optionalIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.ERESGUARDO} />
              </>,
            ),
          ],
        },
        {
          name: "Cant",
          type: FieldType.Decimal,
          required: FieldRequirement.Conditional,
          description: "Cantidad del ítem.",
          conditions: [
            optionalIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.ERESGUARDO} />
              </>,
            ),
          ],
        },
        {
          name: "UnidadMedida",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: "Unidad de medida del ítem.",
          conditions: [
            optionalIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.ERESGUARDO} />
              </>,
            ),
          ],
        },
        {
          name: "PreUni",
          type: FieldType.Decimal,
          required: FieldRequirement.Conditional,
          description: "Precio unitario del ítem.",
          conditions: [
            optionalIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO} /> o{" "}
                <TipoComprobanteLink family={FamilyLinkType.ERESGUARDO} />
              </>,
            ),
          ],
        },
        {
          name: "DescuentoMonto",
          type: FieldType.Decimal,
          description: "Descuento aplicado, expresado en monto.",
        },
        {
          name: "DescuentoPorcentaje",
          type: FieldType.Decimal,
          description: "Descuento aplicado, expresado en porcentaje.",
        },
        {
          name: "MontoItem",
          type: FieldType.Decimal,
          required: FieldRequirement.Optional,
          description: "Monto total del ítem.",
        },
        {
          name: "RetencPercep",
          type: FieldType.Array,
          description: (
            <>
              Retenciones o percepciones del ítem (
              <Link to="#campos-de-detallesretencpercep">
                ver detalles abajo
              </Link>
              ).
            </>
          ),
        },
      ]}
    />
  );
}
