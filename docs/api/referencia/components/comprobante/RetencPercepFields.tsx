import { FieldType } from "../../../../../src/models/FieldColumn";
import TipoComprobanteLink, { FamilyLinkType } from "../TipoComprobanteLink";
import RequestFieldsTable, {
  FieldRequirement,
  optionalIf,
  requiredIf,
} from "./RequestFieldsTable";

export default function RetencPercepFields() {
  return (
    <RequestFieldsTable
      fields={[
        {
          name: "Codigo",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: "Código de la retención o percepción.",
          conditions: [
            optionalIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO} />,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_CTA_AJ_Y_NOTAS}
                />{" "}
                o <TipoComprobanteLink family={FamilyLinkType.EREMITO_EXP} />
              </>,
            ),
          ],
        },
        {
          name: "Tasa",
          type: FieldType.Decimal,
          description: "Tasa de la retención o percepción.",
        },
        {
          name: "Monto",
          type: FieldType.Decimal,
          required: FieldRequirement.Conditional,
          description: "Monto de la retención o percepción.",
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.ERESGUARDO} />
              </>,
            ),
          ],
        },
        {
          name: "Valor",
          type: FieldType.Decimal,
          required: FieldRequirement.Conditional,
          description: "Valor de la retención o percepción.",
          conditions: [
            requiredIf(
              <>
                No se informan ambos campos <code>Tasa</code> y{" "}
                <code>Monto</code>
              </>,
            ),
          ],
        },
        {
          name: "InfoAdicional",
          type: FieldType.Text,
          description: "Otra información relativa a la retención o percepción.",
        },
      ]}
    />
  );
}
