import { FieldType } from "../../../../../src/models/FieldColumn";
import TipoComprobanteLink, { FamilyLinkType } from "../TipoComprobanteLink";
import RequestFieldsTable, {
  FieldRequirement,
  optionalIf,
  requiredIf,
} from "./RequestFieldsTable";

export default function TotalFields() {
  return (
    <RequestFieldsTable
      fields={[
        {
          name: "TpoCambio",
          type: FieldType.Decimal,
          description: "Tipo de cambio.",
        },
        {
          name: "TotMntNoGrv",
          type: FieldType.Decimal,
          description: "Monto no gravado.",
        },
        {
          name: "MntExpoyAsim",
          type: FieldType.Decimal,
          required: FieldRequirement.Conditional,
          description: "Monto de exportación y asimiladas.",
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_EXP_Y_NOTAS}
                />{" "}
                o <TipoComprobanteLink family={FamilyLinkType.EREMITO_EXP} />
              </>,
            ),
          ],
        },
        {
          name: "MntImpuestoPerc",
          type: FieldType.Decimal,
          description: "Monto de impuesto percibido.",
        },
        {
          name: "MntIVaenSusp",
          type: FieldType.Decimal,
          description: "Monto de IVA en suspenso.",
        },
        {
          name: "TotMntNetoIvaTasaMin",
          type: FieldType.Decimal,
          description: "Monto neto gravado a tasa mínima de IVA.",
        },
        {
          name: "TotMntNetoIVATasaBasica",
          type: FieldType.Decimal,
          description: "Monto neto gravado a tasa básica de IVA.",
        },
        {
          name: "MntNetoIVAOtra",
          type: FieldType.Decimal,
          description: "Monto neto otra tasa de IVA.",
        },
        {
          name: "TotMntIVATasaMin",
          type: FieldType.Decimal,
          description: "Monto de IVA a tasa mínima.",
        },
        {
          name: "TotMntIVATasaBasica",
          type: FieldType.Decimal,
          description: "Monto de IVA a tasa básica.",
        },
        {
          name: "MntIVAOtra",
          type: FieldType.Decimal,
          description: "Monto otra tasa de IVA.",
        },
        {
          name: "TotMntTotal",
          type: FieldType.Decimal,
          required: FieldRequirement.Conditional,
          description: "Monto total del comprobante.",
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
          name: "MntTotRetenido",
          type: FieldType.Decimal,
          description: "Monto total retenido del comprobante.",
        },
        {
          name: "MntTotCredFisc",
          type: FieldType.Decimal,
          description: "Monto total de créditos fiscales del comprobante.",
        },
        {
          name: "TotCantLinDet",
          type: FieldType.Integer,
          required: FieldRequirement.Required,
          description: "Cantidad de líneas de detalle incluidas.",
        },
        {
          name: "MontoNF",
          type: FieldType.Decimal,
          description: "Monto no facturable.",
        },
        {
          name: "TotMntPagar",
          type: FieldType.Decimal,
          required: FieldRequirement.Conditional,
          description: "Monto total a pagar.",
          conditions: [
            optionalIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO} />,{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO_EXP} /> o{" "}
                <TipoComprobanteLink family={FamilyLinkType.ERESGUARDO} />
              </>,
            ),
          ],
        },
      ]}
    />
  );
}
