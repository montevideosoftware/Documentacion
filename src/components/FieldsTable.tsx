import { ReactNode } from "react";
import "../css/fields-table.css";
import { FieldColumn } from "../models/FieldColumn";

export enum FieldRequirement {
  Required,
  Optional,
  Conditional,
}

export default function FieldsTable<T extends FieldColumn>({
  fields,
  renderHeader,
  renderFooter,
}: {
  fields: T[];
  renderHeader?: (field: T) => React.ReactNode;
  renderFooter?: (field: T) => React.ReactNode;
}) {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", gap: 8 }}
      className="fields-table"
    >
      {fields.map((field) => (
        <div
          key={field.key ?? field.name}
          id={field.key ?? field.name}
          className="field-row"
        >
          <FieldsTable.Header field={field}>
            {renderHeader?.(field)}
          </FieldsTable.Header>

          <FieldsTable.Footer field={field}>
            {renderFooter?.(field)}
          </FieldsTable.Footer>
        </div>
      ))}
    </div>
  );
}

FieldsTable.Header = ({
  field,
  children,
}: {
  field: FieldColumn;
  children?: ReactNode;
}) => (
  <>
    <div className="field-row-header">
      <div className="field-row-title">
        <code>{field.name}</code>
        <span className="field-type">{field.type}</span>
      </div>
    </div>
    {children}
  </>
);

FieldsTable.Footer = ({
  field,
  children,
}: {
  field: FieldColumn;
  children?: ReactNode;
}) => (
  <>
    <p className="field-description">{field.description}</p>
    {children}
  </>
);
