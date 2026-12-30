import Admonition from "@theme/Admonition";
import { ReactNode } from "react";

export default function Pendiente({ children }: { children: ReactNode }) {
  return (
    <Admonition type="info" title="Documentación en desarrollo">
      {children ?? (
        <>
          Esta sección puede estar incompleta y se ampliará en próximas
          actualizaciones.
        </>
      )}
    </Admonition>
  );
}
