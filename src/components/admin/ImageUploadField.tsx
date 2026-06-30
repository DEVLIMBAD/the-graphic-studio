"use client";

import { useState } from "react";
import Image from "next/image";
import { Upload, X, Loader2 } from "lucide-react";

export default function ImageUploadField({
  images,
  onChange,
}: {
  images: string[];
  onChange: (images: string[]) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setError("");
    setUploading(true);
    try {
      const files = Array.from(fileList);
      const uploaded = await Promise.all(
        files.map(async (file) => {
          const base64 = await fileToBase64(file);
          const res = await fetch("/api/upload", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ base64Data: base64, folder: "products" }),
          });
          if (!res.ok) throw new Error("Upload failed");
          const data = await res.json();
          return data.url as string;
        })
      );
      onChange([...images, ...uploaded]);
    } catch {
      setError("One or more images failed to upload. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  function removeImage(index: number) {
    onChange(images.filter((_, i) => i !== index));
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-3">
        {images.map((img, i) => (
          <div
            key={img + i}
            className="relative w-24 h-28 border border-[var(--color-hairline)] overflow-hidden group"
          >
            <Image src={img} alt="" fill sizes="96px" className="object-cover" />
            <button
              type="button"
              onClick={() => removeImage(i)}
              aria-label="Remove image"
              className="absolute top-1 right-1 bg-[var(--color-ink)]/80 text-[var(--color-paper)] rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X size={12} />
            </button>
            {i === 0 && (
              <span className="absolute bottom-0 left-0 right-0 bg-[var(--color-gold)] text-[var(--color-ink)] text-[10px] text-center py-0.5">
                Main
              </span>
            )}
          </div>
        ))}

        <label className="w-24 h-28 border border-dashed border-[var(--color-hairline)] hover:border-[var(--color-gold)] transition-colors flex flex-col items-center justify-center cursor-pointer text-[var(--color-bronze)]">
          {uploading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <>
              <Upload size={16} />
              <span className="text-[10px] mt-1">Upload</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFiles(e.target.files)}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>
      {error && <p className="text-xs text-[var(--color-danger)]">{error}</p>}
      <p className="text-xs text-[var(--color-bronze)]">
        First image is used as the main thumbnail. Upload multiple angles for the product gallery.
      </p>
    </div>
  );
}
