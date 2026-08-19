import Link from "@docusaurus/Link";
import FieldsTable from "@site/src/components/FieldsTable";
import {
  FieldColumn,
  FieldType,
} from "../../../../../../src/models/FieldColumn";

export default function RespuestaFields() {
  return (
    <FieldsTable<FieldColumn>
      fields={[
        {
          name: "id",
          type: FieldType.Integer,
          description: "Identificador interno del comprobante en el sistema.",
        },
        {
          name: "serie",
          type: FieldType.Text,
          description: "Serie asignada al comprobante.",
        },
        {
          name: "numero",
          type: FieldType.Integer,
          description: "Número correlativo del comprobante dentro de su serie.",
        },
        {
          name: "cfeId",
          type: FieldType.Integer,
          description: (
            <>
              Identifica el{" "}
              <Link to="../tipos-de-comprobantes">tipo de comprobante</Link>{" "}
              emitido.
            </>
          ),
        },
        {
          name: "cfeName",
          type: FieldType.Text,
          description: "Nombre descriptivo del tipo de comprobante.",
        },
        {
          name: "caeData.id",
          type: FieldType.Integer,
          description: "Identificador del CAE.",
        },
        {
          name: "caeData.dNro",
          type: FieldType.Integer,
          description: "Número desde el cual el CAE habilita numeración.",
        },
        {
          name: "caeData.hNro",
          type: FieldType.Integer,
          description: "Número hasta el cual el CAE habilita numeración.",
        },
        {
          name: "caeData.fecVenc",
          type: FieldType.Date,
          description: "Fecha de vencimiento del CAE.",
        },
        {
          name: "qrData.codigoSeguridad",
          type: FieldType.Text,
          description: "Código de seguridad del comprobante.",
        },
        {
          name: "qrData.urlConsulta",
          type: FieldType.Text,
          description: "URL de consulta pública del comprobante ante DGI.",
        },
        {
          name: "numeroResolucion",
          type: FieldType.Text,
          description: "Número de resolución de la empresa asignado por DGI.",
        },
        {
          name: "errors",
          type: FieldType.Object,
          description: (
            <>
              Errores detectados durante la emisión (
              <Link to="#errores-comunes">ver detalles</Link>)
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
