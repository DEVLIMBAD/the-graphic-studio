"use client";

import { Plus, Trash2, GripVertical } from "lucide-react";
import type { PersonalizationField } from "@/types";

const PRESETS: PersonalizationField[] = [
  { label: "Bride Name", fieldType: "text", required: true, maxLength: 40 },
  { label: "Groom Name", fieldType: "text", required: true, maxLength: 40 },
  { label: "Wedding Date", fieldType: "date", required: true },
  { label: "Venue", fieldType: "textarea", required: true, maxLength: 200 },
];

export default function PersonalizationFieldsEditor({
  fields,
  onChange,
}: {
  fields: PersonalizationField[];
  onChange: (fields: PersonalizationField[]) => void;
}) {
  function addField() {
    onChange([
      ...fields,
      { label: "", fieldType: "text", required: true, maxLength: 60 },
    ]);
  }

  function addPreset() {
    const existingLabels = new Set(fields.map((f) => f.label));
    const newOnes = PRESETS.filter((p) => !existingLabels.has(p.label));
    onChange([...fields, ...newOnes]);
  }

  function updateField(index: number, updates: Partial<PersonalizationField>) {
    onChange(fields.map((f, i) => (i === index ? { ...f, ...updates } : f)));
  }

  function removeField(index: number) {
    onChange(fields.filter((_, i) => i !== index));
  }

  return (
    <div>
      {fields.length === 0 && (
        <p className="text-sm text-[var(--color-bronze)] mb-4">
          No personalization fields yet — customers will be able to add this
          to cart without entering any details.
        </p>
      )}

      <div className="space-y-3">
        {fields.map((field, i) => (
          <div
            key={i}
            className="flex items-start gap-3 border border-[var(--color-hairline)] bg-[var(--color-ink)] p-3"
          >
            <GripVertical size={15} className="text-[var(--color-bronze-dim)] mt-2.5 flex-shrink-0" />

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-[2fr_1fr_auto] gap-2">
              <input
                type="text"
                placeholder="Field label (e.g. Bride Name)"
                value={field.label}
                onChange={(e) => updateField(i, { label: e.target.value })}
                className="bg-[var(--color-surface)] border border-[var(--color-hairline)] px-2.5 py-2 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none"
              />
              <select
                value={field.fieldType}
                onChange={(e) =>
                  updateField(i, {
                    fieldType: e.target.value as PersonalizationField["fieldType"],
                  })
                }
                className="bg-[var(--color-surface)] border border-[var(--color-hairline)] px-2.5 py-2 text-sm text-[var(--color-paper)] focus:border-[var(--color-gold)] focus:outline-none appearance-none cursor-pointer"
              >
                <option value="text">Text</option>
                <option value="date">Date</option>
                <option value="textarea">Long Text</option>
              </select>
              <label className="flex items-center gap-1.5 text-xs text-[var(--color-paper)]/70 px-1 whitespace-nowrap">
                <input
                  type="checkbox"
                  checked={field.required}
                  onChange={(e) => updateField(i, { required: e.target.checked })}
                  className="accent-[var(--color-gold)]"
                />
                Required
              </label>
            </div>

            <button
              type="button"
              onClick={() => removeField(i)}
              aria-label="Remove field"
              className="text-[var(--color-bronze)] hover:text-[var(--color-danger)] transition-colors mt-1.5 flex-shrink-0"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>

      <div className="flex gap-3 mt-4">
        <button
          type="button"
          onClick={addField}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--color-gold)] hover:underline"
        >
          <Plus size={14} /> Add Field
        </button>
        <button
          type="button"
          onClick={addPreset}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--color-bronze)] hover:text-[var(--color-gold)] transition-colors"
        >
          <Plus size={14} /> Add Wedding Card Preset
        </button>
      </div>
    </div>
  );
}
