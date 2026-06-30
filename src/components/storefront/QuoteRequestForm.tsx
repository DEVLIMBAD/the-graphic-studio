"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Upload, X, Loader2, CheckCircle2 } from "lucide-react";
import { TextField, TextAreaField, SelectField } from "@/components/ui/FormField";
import Button from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";

const SERVICE_TYPE_MAP: Record<string, string> = {
  "custom-kankotri": "custom-kankotri",
  "custom-wedding-card": "custom-wedding-card",
  "custom-invitation": "custom-invitation",
  "business-cards": "business-cards",
  "logo-design": "logo-design",
  branding: "branding",
  "premium-print-design": "other",
};

const BUDGET_RANGES = [
  "Under ₹2,000",
  "₹2,000 – ₹5,000",
  "₹5,000 – ₹15,000",
  "₹15,000+",
  "Not sure yet",
];

export default function QuoteRequestForm() {
  const searchParams = useSearchParams();
  const preselected = searchParams.get("service");
  const initialServiceType = preselected
    ? SERVICE_TYPE_MAP[preselected] ?? "other"
    : "";

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: initialServiceType,
    budgetRange: "",
    description: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files ?? []);
    setFiles((prev) => [...prev, ...selected].slice(0, 4));
  }

  function removeFile(index: number) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.serviceType) newErrors.serviceType = "Please select a service";
    if (!form.description.trim() || form.description.trim().length < 10) {
      newErrors.description = "Please tell us a bit more about what you need";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    setSubmitting(true);
    try {
      let referenceFiles: string[] = [];

      if (files.length > 0) {
        setUploading(true);
        const uploads = await Promise.all(
          files.map(async (file) => {
            const base64 = await fileToBase64(file);
            const res = await fetch("/api/upload", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ base64Data: base64, folder: "quote-references" }),
            });
            if (!res.ok) throw new Error("File upload failed");
            const data = await res.json();
            return data.url as string;
          })
        );
        referenceFiles = uploads;
        setUploading(false);
      }

      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, referenceFiles }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Something went wrong");
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
      setUploading(false);
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-16 border border-[var(--color-hairline)] bg-[var(--color-surface)]">
        <CheckCircle2 size={40} className="text-[var(--color-gold)] mx-auto mb-5" />
        <h2 className="font-[var(--font-display)] text-2xl mb-3">
          Request Received
        </h2>
        <p className="text-[var(--color-paper)]/70 max-w-md mx-auto">
          Thank you — we'll review the details and get back to you within
          1–2 business days with a quote and next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TextField
          label="Full Name"
          required
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          error={errors.name}
        />
        <TextField
          label="Phone Number"
          required
          type="tel"
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          error={errors.phone}
        />
      </div>

      <TextField
        label="Email Address"
        required
        type="email"
        value={form.email}
        onChange={(e) => update("email", e.target.value)}
        error={errors.email}
      />

      <SelectField
        label="Service Needed"
        required
        value={form.serviceType}
        onChange={(e) => update("serviceType", e.target.value)}
        error={errors.serviceType}
      >
        <option value="">Select a service</option>
        {SERVICES.map((s) => (
          <option
            key={s.slug}
            value={SERVICE_TYPE_MAP[s.slug] ?? "other"}
          >
            {s.title}
          </option>
        ))}
      </SelectField>

      <SelectField
        label="Estimated Budget"
        value={form.budgetRange}
        onChange={(e) => update("budgetRange", e.target.value)}
      >
        <option value="">Prefer not to say</option>
        {BUDGET_RANGES.map((b) => (
          <option key={b} value={b}>
            {b}
          </option>
        ))}
      </SelectField>

      <TextAreaField
        label="Tell us about your project"
        required
        rows={5}
        placeholder="Share your story, theme, colors, deadline — anything that helps us understand your vision."
        value={form.description}
        onChange={(e) => update("description", e.target.value)}
        error={errors.description}
      />

      <div>
        <label className="block text-sm text-[var(--color-paper)]/85 mb-1.5">
          Reference Images (optional)
        </label>
        <label className="flex items-center justify-center gap-2.5 border border-dashed border-[var(--color-hairline)] hover:border-[var(--color-gold)] transition-colors py-6 cursor-pointer text-sm text-[var(--color-bronze)]">
          <Upload size={16} />
          Click to upload up to 4 images
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
        </label>
        {files.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-3">
            {files.map((file, i) => (
              <div
                key={file.name + i}
                className="flex items-center gap-2 bg-[var(--color-surface)] border border-[var(--color-hairline)] px-3 py-2 text-xs"
              >
                <span className="text-[var(--color-paper)]/75 max-w-[140px] truncate">
                  {file.name}
                </span>
                <button
                  type="button"
                  onClick={() => removeFile(i)}
                  aria-label={`Remove ${file.name}`}
                  className="text-[var(--color-bronze)] hover:text-[var(--color-danger)]"
                >
                  <X size={13} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {submitError && (
        <p className="text-sm text-[var(--color-danger)]">{submitError}</p>
      )}

      <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
        {submitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            {uploading ? "Uploading files…" : "Submitting…"}
          </>
        ) : (
          "Submit Request"
        )}
      </Button>
    </form>
  );
}
