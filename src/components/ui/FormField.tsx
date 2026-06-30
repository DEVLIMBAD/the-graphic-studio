import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  SelectHTMLAttributes,
  ReactNode,
} from "react";

const fieldBase =
  "w-full bg-[var(--color-ink)] border border-[var(--color-hairline)] px-3.5 py-3 text-sm text-[var(--color-paper)] placeholder:text-[var(--color-bronze-dim)] focus:border-[var(--color-gold)] focus:outline-none transition-colors";

interface FieldWrapperProps {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}

interface BaseFieldProps {
  label: string;
  required?: boolean;
  error?: string;
}

function FieldWrapper({ label, required, error, children }: FieldWrapperProps) {
  return (
    <div>
      <label className="block text-sm text-[var(--color-paper)]/85 mb-1.5">
        {label}
        {required && <span className="text-[var(--color-gold)]"> *</span>}
      </label>
      {children}
      {error && <p className="text-xs text-[var(--color-danger)] mt-1.5">{error}</p>}
    </div>
  );
}

export function TextField({
  label,
  required,
  error,
  ...props
}: BaseFieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldWrapper label={label} required={required} error={error}>
      <input className={fieldBase} {...props} />
    </FieldWrapper>
  );
}

export function TextAreaField({
  label,
  required,
  error,
  ...props
}: BaseFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldWrapper label={label} required={required} error={error}>
      <textarea className={`${fieldBase} resize-none`} {...props} />
    </FieldWrapper>
  );
}

export function SelectField({
  label,
  required,
  error,
  children,
  ...props
}: BaseFieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldWrapper label={label} required={required} error={error}>
      <select className={`${fieldBase} appearance-none cursor-pointer`} {...props}>
        {children}
      </select>
    </FieldWrapper>
  );
}
