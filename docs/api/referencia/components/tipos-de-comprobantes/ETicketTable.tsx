import ComprobantesTable from "./ComprobantesTable";

export default function ETicketTable() {
  return (
    <ComprobantesTable
      rows={[
        { name: "e-Ticket", code: 101, ccode: 201 },
        { name: "Nota de Crédito de e-Ticket", code: 102, ccode: 202 },
        { name: "Nota de Débito de e-Ticket", code: 103, ccode: 203 },
        { name: "e-Ticket Venta por Cuenta Ajena", code: 131, ccode: 232 },
        {
          name: "Nota de Crédito de e-Ticket Venta por Cuenta Ajena",
          code: 132,
          ccode: 232,
        },
        {
          name: "Nota de Débito de e-Ticket Venta por Cuenta Ajena",
          code: 133,
          ccode: 233,
        },
      ]}
    />
  );
}
