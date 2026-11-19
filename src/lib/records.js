export function normalizeValue(field, value) {
  if (field.type === "checkbox") return Boolean(value);
  if (field.type === "number") return Number(value) || 0;
  return value ?? "";
}

export function emptyDraft(fields, order = 1) {
  return Object.fromEntries(
    fields.map((field) => {
      if (field.type === "checkbox") return [field.key, false];
      if (field.type === "number") return [field.key, order];
      if (field.type === "select") return [field.key, field.options[0] || ""];
      return [field.key, ""];
    })
  );
}

export function payloadFrom(record, fields) {
  return Object.fromEntries(fields.map((field) => [field.key, normalizeValue(field, record[field.key])]));
}

export function isRecordDirty(record, baseline, fields) {
  if (!baseline) return false;
  return fields.some(
    (field) => String(normalizeValue(field, record[field.key])) !== String(normalizeValue(field, baseline[field.key]))
  );
}

export function countDirtySettings(settings, baseline, keys) {
  return keys.filter((key) => String(settings?.[key] ?? "") !== String(baseline?.[key] ?? "")).length;
}

export function cloneContent(content) {
  return structuredClone(content);
}
