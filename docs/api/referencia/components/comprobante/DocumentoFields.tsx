import Link from "@docusaurus/Link";
import { FieldType } from "../../../../../src/models/FieldColumn";
import { IdMonedas } from "../constants/idmoneda";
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
          values: [
            { value: 1, description: "Contado." },
            { value: 2, description: "Crédito." },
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
          name: "MontoBruto",
          type: FieldType.Integer,
          description: (
            <>
              Indica cómo se expresan los importes de las líneas de detalle y
              qué conceptos se consideran incluidos en ellos. Si{" "}
              <Link to="#EsIVAIncluido">EsIVAIncluido</Link> es true, se asigna
              automáticamente y puede omitirse.
            </>
          ),
          values: [
            {
              value: 1,
              description:
                "Importes de las líneas de detalle expresados con IVA incluido.",
            },
            {
              value: 2,
              description:
                "Importes de las líneas de detalle expresados con IMEBA y adicionales incluidos.",
            },
            {
              value: 3,
              description:
                "Líneas de detalle correspondientes a ventas de contribuyentes con obligación de IVA mínimo, Monotributo o Monotributo Social MIDES.",
            },
          ],
        },
        {
          name: "ClausulaVenta",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: (
            <>
              Cláusula de venta (Incoterm, por ejemplo: FOB o CIF). Admite de 1
              a 3 letras o el valor literal <code>N/A</code>.
            </>
          ),
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_EXP} />,{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_EXP_NC} />{" "}
                o{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_EXP_ND} />
              </>,
            ),
          ],
        },
        {
          name: "ViaTransporte",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description:
            "Medio de transporte utilizado para trasladar la mercadería. Si no corresponde, informar el valor 8 (No aplica).",
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_EXP} />,{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_EXP_NC} />,{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_EXP_ND} />{" "}
                o <TipoComprobanteLink family={FamilyLinkType.EREMITO_EXP} />
              </>,
            ),
          ],
          values: [
            { value: 1, description: "Marítimo." },
            { value: 2, description: "Aéreo." },
            { value: 3, description: "Terrestre." },
            { value: 8, description: "No aplica." },
            { value: 9, description: "Otro." },
          ],
        },
        {
          name: "ModalidadVenta",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description:
            "Indica la modalidad de venta de la operación de exportación.",
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_EXP} /> o{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO_EXP} />
              </>,
            ),
          ],
          values: [
            {
              value: 1,
              description: "Régimen general - Exportación de bienes.",
            },
            { value: 2, description: "Consignación." },
            { value: 3, description: "Precio revisable." },
            { value: 4, description: "Bienes propios a exclaves aduaneros." },
            { value: 80, description: "Régimen TAX FREE - Dto. N° 378/2012." },
            {
              value: 90,
              description: "Régimen general - Exportación de servicios.",
            },
            { value: 91, description: "Exportación mandante." },
            { value: 99, description: "Otras transacciones." },
          ],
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
          values: [
            { value: 1, description: "Venta." },
            { value: 2, description: "Traslados internos." },
          ],
        },
        {
          name: "CompraId",
          type: FieldType.Text,
          description: "Identificador de la compra en el sistema de origen",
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
          values: IdMonedas,
        },
        {
          name: "EsIVAIncluido",
          type: FieldType.Boolean,
          description: (
            <>
              Indica si los importes de las líneas de detalle incluyen IVA. Si
              es true, el campo <Link to="#MontoBruto">MontoBruto</Link> se
              asigna automáticamente y no es necesario enviarlo.
            </>
          ),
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
        {
          name: "DscRcgGlobal",
          type: FieldType.Array,
          description: (
            <>
              Descuentos y recargos globales del comprobante (
              <Link to="#campos-de-documentodscrcgglobal">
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
