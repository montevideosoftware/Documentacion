import Link from "@docusaurus/Link";
import { FieldType } from "../../../../../src/models/FieldColumn";
import TipoComprobanteLink, { FamilyLinkType } from "../TipoComprobanteLink";
import RequestFieldsTable, {
  FieldRequirement,
  requiredIf,
} from "./RequestFieldsTable";

export default function ReceptorFields() {
  return (
    <RequestFieldsTable
      fields={[
        {
          name: "TipoDocRecepId",
          type: FieldType.Integer,
          required: FieldRequirement.Conditional,
          description: "Tipo de documento del receptor.",
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_Y_NOTAS} />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_CTA_AJ_Y_NOTAS}
                />
                , <TipoComprobanteLink family={FamilyLinkType.EREMITO} /> o{" "}
                <TipoComprobanteLink family={FamilyLinkType.ERESGUARDO} />
              </>,
              <>
                Se informa <code>CodigoPais</code>
              </>,
              <>
                Se informa <code>NroDoc</code>
              </>,
              <>La sumatoria de los montos netos supera el tope establecido</>,
            ),
          ],
          values: [
            { value: 1, description: "NIE." },
            { value: 2, description: "RUC." },
            { value: 3, description: "CI." },
            { value: 4, description: "Otro." },
            { value: 5, description: "Pasaporte." },
            { value: 6, description: "DNI." },
            { value: 7, description: "NIFE." },
          ],
        },
        {
          name: "NroDoc",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: "Número de documento del receptor.",
          conditions: [
            requiredIf(
              <>
                Se informa <code>TipoDocRecepId</code>
              </>,
              <>
                Se informa <code>CodigoPais</code>
              </>,
              <>La sumatoria de los montos netos supera el tope establecido</>,
            ),
          ],
        },
        {
          name: "RznSocial",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: "Nombre o razón social del receptor.",
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_Y_NOTAS} />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_EXP_Y_NOTAS}
                />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_CTA_AJ_Y_NOTAS}
                />
                , <TipoComprobanteLink family={FamilyLinkType.EREMITO} />,{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO_EXP} /> o{" "}
                <TipoComprobanteLink family={FamilyLinkType.ERESGUARDO} />
              </>,
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EBOLETA_Y_NOTAS} />{" "}
                y <code>TipoDocRecep</code> es igual a 2
              </>,
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EBOLETA_Y_NOTAS} />{" "}
                y la sumatoria de los montos netos supera el tope establecido
              </>,
            ),
          ],
        },
        {
          name: "Direccion",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: "Dirección del receptor.",
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_Y_NOTAS} />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_EXP_Y_NOTAS}
                />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_CTA_AJ_Y_NOTAS}
                />
                , <TipoComprobanteLink family={FamilyLinkType.EREMITO} /> o{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO_EXP} />
              </>,
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EBOLETA_Y_NOTAS} />{" "}
                y <code>TipoDocRecep</code> es igual a 2
              </>,
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EBOLETA_Y_NOTAS} />{" "}
                y la sumatoria de los montos netos supera el tope establecido
              </>,
            ),
          ],
        },
        {
          name: "Ciudad",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: "Ciudad del receptor.",
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_Y_NOTAS} />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_EXP_Y_NOTAS}
                />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_CTA_AJ_Y_NOTAS}
                />
                , <TipoComprobanteLink family={FamilyLinkType.EREMITO} /> o{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO_EXP} />
              </>,
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EBOLETA_Y_NOTAS} />{" "}
                y <code>TipoDocRecep</code> es igual a 2
              </>,
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EBOLETA_Y_NOTAS} />{" "}
                y la sumatoria de los montos netos supera el tope establecido
              </>,
            ),
          ],
        },

        {
          name: "Depto",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: "Departamento del receptor.",
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_Y_NOTAS} />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_EXP_Y_NOTAS}
                />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_CTA_AJ_Y_NOTAS}
                />
                , <TipoComprobanteLink family={FamilyLinkType.EREMITO} /> o{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO_EXP} />
              </>,
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EBOLETA_Y_NOTAS} />{" "}
                y <code>TipoDocRecep</code> es igual a 2
              </>,
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EBOLETA_Y_NOTAS} />{" "}
                y la sumatoria de los montos netos supera el tope establecido
              </>,
            ),
          ],
        },
        {
          name: "CodigoPais",
          type: FieldType.Text,
          required: FieldRequirement.Conditional,
          description: (
            <>
              Código de país del receptor, expresado según el estándar{" "}
              <Link to="https://www.iso.org/glossary-for-iso-3166.html">
                ISO 3166-1 alfa-2
              </Link>
              , compuesto por dos letras (por ejemplo: UY, AR, BR).
            </>
          ),
          conditions: [
            requiredIf(
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EFACTURA_Y_NOTAS} />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_EXP_Y_NOTAS}
                />
                ,{" "}
                <TipoComprobanteLink
                  family={FamilyLinkType.EFACTURA_CTA_AJ_Y_NOTAS}
                />
                , <TipoComprobanteLink family={FamilyLinkType.EREMITO} /> o{" "}
                <TipoComprobanteLink family={FamilyLinkType.EREMITO_EXP} />
              </>,
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EBOLETA_Y_NOTAS} />{" "}
                y <code>TipoDocRecep</code> es igual a 2
              </>,
              <>
                El tipo de comprobante es{" "}
                <TipoComprobanteLink family={FamilyLinkType.EBOLETA_Y_NOTAS} />{" "}
                y la sumatoria de los montos netos supera el tope establecido
              </>,
            ),
          ],
        },
        {
          name: "LugarDestEnt",
          type: FieldType.Text,
          required: FieldRequirement.Optional,
          description:
            "Lugar de destino o entrega de la mercadería al receptor.",
        },
      ]}
    />
  );
}
