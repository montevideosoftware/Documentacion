import Link from "@docusaurus/Link";
import FieldsTable from "@site/src/components/FieldsTable";
import { FieldColumn, FieldType } from "@site/src/models/FieldColumn";

export default function StatusResponseFields() {
  return (
    <FieldsTable<FieldColumn>
      fields={[
        {
          name: "id",
          type: FieldType.Integer,
          description: "Identificador interno del comprobante en el sistema.",
        },
        {
          name: "status",
          type: FieldType.Text,
          description: (
            <>
              Estado actual del comprobante (
              <Link to="#estados-del-comprobante">ver detalles</Link>
              ).
            </>
          ),
        },
        {
          name: "history",
          type: FieldType.Text,
          description: (
            <>
              Historial de estados del comprobante (
              <Link to="#campos-de-history">ver campos</Link>
              ).
            </>
          ),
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
