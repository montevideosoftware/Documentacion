import Admonition from "@theme/Admonition";
import { ReactNode } from "react";

export default function Pendiente({ children }: { children: ReactNode }) {
  return (
    <Admonition type="info" title="Documentación en desarrollo">
      {children ?? (
        <>
          Esta sección todavía está en desarrollo y puede estar incompleta. Se
          irá ampliando en próximas actualizaciones.
        </>
      )}
    </Admonition>
  );
}
