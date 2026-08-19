import Link from "@docusaurus/Link";
import { FieldType } from "../../../../../src/models/FieldColumn";
import TipoComprobanteLink, { FamilyLinkType } from "../TipoComprobanteLink";
import RequestFieldsTable, {
  FieldRequirement,
  optionalIf,
  requiredIf,
} from "./RequestFieldsTable";

export default function DocumentoFields() {
  return (
    <RequestFieldsTable
      fields={[
        {
          name: "CfeId",
          type: FieldType.Integer,
          required: FieldRequirement.Required,
          description: (
            <>
              Identifica el{" "}
              <Link to="../../referencia/tipos-de-comprobantes">
                tipo de comprobante
              </Link>{" "}
              a emitir.
            </>
          ),
        },
        {
          name: "FmaPagoId",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description: "Forma de pago del comprobante (contado, crédito).",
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
          name: "FechaEmision",
          type: FieldType.Date,
          required: FieldRequirement.Required,
          description: (
            <>
              Fecha de emisión, formato <code>YYYY-MM-DD</code>.
            </>
          ),
        },
        {
          name: "FechaVencimiento",
          type: FieldType.Date,
          description:
            "Fecha de vencimiento, si aplica (por ejemplo, ventas a crédito).",
        },
        {
          name: "TipoTraslado",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description: "Tipo de traslado.",
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO} />
              </>,
            ),
          ],
        },
        {
          name: "CompraId",
          type: FieldType.Text,
          description: "Identificador de la compra en tu propio sistema.",
        },
        {
          name: "InfoAdic",
          type: FieldType.Text,
          description: "Información adicional libre.",
        },
        {
          name: "IdMoneda",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description: "Moneda en la que se expresa el comprobante.",
          conditions: [
            optionalIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO} />
              </>,
            ),
          ],
        },
        {
          name: "EsIvaIncluido",
          type: FieldType.Boolean,
          description: "Indica si los montos de los ítems ya incluyen IVA.",
        },
        {
          name: "EsCobranza",
          type: FieldType.Boolean,
          description:
            "Indica si los montos de los ítems reflejan una cobranza propia o adelanto de precios.",
        },
        {
          name: "GuardarReceptor",
          type: FieldType.Boolean,
          description:
            "Indica si los datos del receptor deben guardarse para futuros comprobantes. En caso de existir, la información se reemplaza.",
        },
        {
          name: "Adenda",
          type: FieldType.Text,
          description: "Texto libre adicional a incluir en el comprobante.",
        },
        {
          name: "Total",
          type: FieldType.Object,
          required: FieldRequirement.Required,
          description: (
            <>
              Totales del comprobante (
              <Link to="#campos-de-documentototal">ver detalles abajo</Link>
              ).
            </>
          ),
        },
        {
          name: "Detalles",
          type: FieldType.Array,
          required: FieldRequirement.Required,
          description: (
            <>
              Líneas de detalle del comprobante (
              <Link to="#campos-de-documentodetalles">ver detalles abajo</Link>
              ).
            </>
          ),
        },
        {
          name: "Referencias",
          type: FieldType.Array,
          description: (
            <>
              Referencias del comprobante (
              <Link to="#campos-de-documentoreferencias">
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
