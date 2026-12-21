import { FieldColumn } from "../../../../../src/models/FieldColumn";
import "./css/request-fields-table.css";

export enum FieldRequirement {
  Required,
  Optional,
  Conditional,
}

export type ConditionGroup = {
  label: string; // "Obligatorio si", "Opcional si", etc.
  items: React.ReactNode[];
};

export type FieldValue = {
  value: string | number | boolean;
  description: React.ReactNode;
};

export type RequestField = {
  required?: FieldRequirement;
  conditions?: ConditionGroup[];
  values?: FieldValue[];
} & FieldColumn;

export function requiredIf(...items: React.ReactNode[]): ConditionGroup {
  return { label: "Obligatorio si", items };
}

export function conditionalIf(...items: React.ReactNode[]): ConditionGroup {
  return { label: "Condicional si", items };
}

export function optionalIf(...items: React.ReactNode[]): ConditionGroup {
  return { label: "Opcional si", items };
}

export function conditionGroup(
  label: string,
  ...items: React.ReactNode[]
): ConditionGroup {
  return { label, items };
}

function RequirementBadge({ value }: { value?: FieldRequirement }) {
  switch (value) {
    case FieldRequirement.Required:
      return <span className="badge badge--primary">Requerido</span>;
    case FieldRequirement.Conditional:
      return <span className="badge badge--warning">Condicional</span>;
    case FieldRequirement.Optional:
    case undefined:
      return <span className="badge badge--secondary">Opcional</span>;
  }
}

function ConditionsBlock({ groups }: { groups: ConditionGroup[] }) {
  return (
    <div className="field-conditions">
      {groups.map((group, i) => (
        <div
          key={i}
          className="field-conditions-group"
          style={{ marginTop: i === 0 ? 0 : 8 }}
        >
          <span className="condition-label">{group.label}</span>
          <ul className="condition-list">
            {group.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function AllowedValues({ values }: { values: FieldValue[] }) {
  if (!values.length) return null;

  return (
    <details className="field-values">
      <summary>Ver valores permitidos</summary>

      <ul className="field-values-list">
        {values.map((item) => (
          <li key={String(item.value)}>
            <code>{String(item.value)}</code>
            <span>{item.description}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function RequestFieldsTable({
  fields,
}: {
  fields: RequestField[];
}) {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", gap: 8 }}
      className="request-fields-table"
    >
      {fields.map((field) => (
        <div
          key={field.key ?? field.name}
          id={field.key ?? field.name}
          className="field-row"
        >
          <div className="field-row-header">
            <div className="field-row-title">
              <code>{field.name}</code>
              <span className="field-type">{field.type}</span>
            </div>
            <RequirementBadge value={field.required} />
          </div>
          <div className="field-row-content">
            <p className="field-description">{field.description}</p>
            {field.conditions && <ConditionsBlock groups={field.conditions} />}
            {field.values && <AllowedValues values={field.values} />}
          </div>
        </div>
      ))}
    </div>
  );
}
