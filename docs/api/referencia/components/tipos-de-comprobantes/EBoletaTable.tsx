import ComprobantesTable from "./ComprobantesTable";

export default function EBoletaTable() {
  return (
    <ComprobantesTable
      rows={[
        { name: "e-Boleta de entrada", code: 151, ccode: 251 },
        {
          name: "Nota de Crédito de e-Boleta de entrada",
          code: 152,
          ccode: 252,
        },
        {
          name: "Nota de Débito de e-Boleta de entrada",
          code: 153,
          ccode: 253,
        },
      ]}
    />
  );
}
