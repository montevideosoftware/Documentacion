export enum FieldType {
  Text = "Texto",
  Integer = "Número entero",
  Decimal = "Número decimal",
  Boolean = "Booleano",
  Date = "Fecha",
  DateTime = "Fecha y hora",
  Object = "Objeto",
  Array = "Lista de objetos",
}

export type FieldColumn = {
  key?: string;
  name: string;
  type: FieldType;
  nullable?: boolean;
  description: React.ReactNode;
};
