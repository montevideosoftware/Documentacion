import Link from "@docusaurus/Link";
import { ReactNode } from "react";

export default function APIKeyNote({ children }: { children?: ReactNode }) {
  return (
    <blockquote>
      {children ?? (
        <p>
          Todos los endpoints requieren el encabezado <code>X-API-Key</code>.
          Para configurar la autenticación, consultar la guía de{" "}
          <Link to="../primeros-pasos/autenticacion">Autenticación</Link>.
        </p>
      )}
    </blockquote>
  );
}
