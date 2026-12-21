import Link from "@docusaurus/Link";
import FieldsTable from "@site/src/components/FieldsTable";
import { FieldColumn, FieldType } from "@site/src/models/FieldColumn";

export default function CAERequestFields() {
  return (
    <FieldsTable<FieldColumn>
      fields={[
        {
          name: "id",
          type: FieldType.Integer,
          description: "Identificador interno del CAE en el sistema,",
        },
        {
          name: "tcfe",
          type: FieldType.Integer,
          description: (
            <>
              Identifica el{" "}
              <Link to="../tipos-de-comprobantes">tipo de comprobante</Link>{" "}
              donde puede utilizarse el CAE.
            </>
          ),
        },
        {
          name: "tcfeName",
          type: FieldType.Text,
          description: (
            <>
              Nombre descriptivo del tipo de comprobante donde puede utilizarse
              el CAE.
            </>
          ),
        },
        {
          name: "serie",
          type: FieldType.Text,
          description: "Serie donde puede utilizarse el CAE.",
        },
        {
          name: "dNro",
          type: FieldType.Text,
          description: "Número inicial del rango del CAE (inclusive).",
        },
        {
          name: "hNro",
          type: FieldType.Text,
          description: "Número final del rango del CAE (inclusive).",
        },
        {
          name: "fa",
          type: FieldType.Text,
          description: "Fecha de autorización del CAE.",
        },
        {
          name: "fvd",
          type: FieldType.Text,
          description: "Fecha de vencimiento del CAE.",
        },
        {
          name: "caeEspecial",
          type: FieldType.Integer,
          description:
            "Identifica el tipo de CAE especial asociado al contribuyente.",
        },
        {
          name: "uNro",
          type: FieldType.Text,
          description: "Último número utilizado del CAE.",
        },
        {
          name: "idSucursal",
          type: FieldType.Text,
          description:
            "Identificador de la sucursal donde puede utilizarse el CAE, si aplica.",
        },
        {
          name: "nombreSucursal",
          type: FieldType.Text,
          description:
            "Nombre de la sucursal donde puede utilizarse el CAE, si aplica.",
        },
        {
          name: "code",
          type: FieldType.Text,
          description: (
            <>
              Código de estado del CAE (
              <Link to="#posibles-estados-del-cae">ver detalles abajo</Link>
              ).
            </>
          ),
        },
        {
          name: "description",
          type: FieldType.Text,
          description:
            "Descripción correspondiente al código de estado del CAE.",
        },
        {
          name: "errors",
          type: FieldType.Array,
          description: (
            <>
              Errores detectados durante la consulta (
              <Link to="#">ver errores más comunes</Link>)
            </>
          ),
        },
        {
          name: "traceId",
          type: FieldType.Text,
          description: "Identificador para rastrear la petición.",
        },
      ]}
    />
  );
}
