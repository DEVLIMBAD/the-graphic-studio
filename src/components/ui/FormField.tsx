import { useState } from "react";
import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  SelectHTMLAttributes,
  ReactNode,
} from "react";

import { Eye, EyeOff } from "lucide-react";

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
  type,
  className = "",
  ...props
}: BaseFieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <FieldWrapper label={label} required={required} error={error}>
      <div className="relative">
        <input
          {...props}
          type={isPassword && showPassword ? "text" : type}
          className={`${fieldBase} ${
            isPassword ? "pr-11" : ""
          } ${className}`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 right-3 flex items-center text-[var(--color-bronze)] hover:text-[var(--color-gold)] transition-colors"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        )}
      </div>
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
