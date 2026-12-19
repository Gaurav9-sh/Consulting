"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Loader2, Trash2, UploadCloud } from "lucide-react";
import { toast } from "sonner";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  publicId?: string;
  folder?: string;
  onChange: (url: string, publicId?: string) => void;
  required?: boolean;
}

export function ImageUploadField({
  label,
  value,
  publicId,
  folder = "solis-hospitality",
  onChange,
  required = false,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Image upload failed.");
        return;
      }

      onChange(data.url, data.publicId);
      toast.success("Image uploaded to Cloudinary.");
    } catch {
      toast.error("Failed to upload image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleClear = async () => {
    if (publicId) {
      await fetch("/api/upload", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ publicId }),
      }).catch(() => {});
    }
    onChange("", "");
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold uppercase tracking-wider text-[#171717]">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value, publicId)}
          placeholder="https://... or upload via Cloudinary"
          className="flex-1 rounded-lg border border-[#EAEAEA] bg-white px-3.5 py-2.5 text-sm text-[#171717] outline-none focus:border-[#FFC928]"
        />

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#EAEAEA] bg-[#FAFAF7] px-4 py-2.5 text-xs font-bold text-[#171717] transition hover:border-[#FFC928] hover:bg-[#FFF7D9] disabled:opacity-60 dark:border-[#2A2A2A] dark:bg-[#141414] dark:text-[#F5F5F4] dark:hover:bg-[#262626]"
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <UploadCloud className="h-4 w-4" />
              <span>Upload Image</span>
            </>
          )}
        </button>

        {value && (
          <button
            type="button"
            onClick={handleClear}
            title="Remove image"
            className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 p-2.5 text-red-600 hover:bg-red-100"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      {value && value.startsWith("http") && (
        <div className="relative mt-2 h-28 w-44 overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#FAFAF7]">
          <Image
            src={value}
            alt={label}
            fill
            className="object-cover"
            sizes="176px"
          />
        </div>
      )}
    </div>
  );
}
