import Link from "@docusaurus/Link";
import FieldsTable from "@site/src/components/FieldsTable";
import { FieldColumn, FieldType } from "@site/src/models/FieldColumn";

export default function CertificateRequestFields() {
  return (
    <FieldsTable<FieldColumn>
      fields={[
        {
          name: "validFrom",
          type: FieldType.DateTime,
          description:
            "Fecha desde la cual el certificado es válido (inclusive).",
        },
        {
          name: "validTo",
          type: FieldType.DateTime,
          description:
            "Fecha hasta la cual el certificado es válido (inclusive).",
        },

        {
          name: "code",
          type: FieldType.Text,
          description: (
            <>
              Código de estado del certificado (
              <Link to="#posibles-estados-del-certificado">
                ver detalles abajo
              </Link>
              ).
            </>
          ),
        },
        {
          name: "description",
          type: FieldType.Text,
          description:
            "Descripción correspondiente al código de estado del certificado.",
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
