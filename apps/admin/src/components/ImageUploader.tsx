"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export type UploadedImage = {
  url: string;
};

type Props = {
  images: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
};

const MAX_IMAGES = 6;
const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4MB, matches the old UploadThing limit

async function uploadFileToCloudinary(file: File): Promise<string> {
  // Ask our own (authenticated) API for a one-time signature, then upload
  // straight to Cloudinary — the API secret never touches the browser.
  const signatureResponse = await fetch("/api/cloudinary-signature", { method: "POST" });

  if (!signatureResponse.ok) {
    throw new Error("Could not authorize the upload. Please refresh and try again.");
  }

  const { signature, timestamp, folder, apiKey, cloudName } = await signatureResponse.json();

  const body = new FormData();
  body.append("file", file);
  body.append("api_key", apiKey);
  body.append("timestamp", String(timestamp));
  body.append("signature", signature);
  body.append("folder", folder);

  const uploadResponse = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body },
  );

  if (!uploadResponse.ok) {
    const errorBody = await uploadResponse.json().catch(() => null);
    throw new Error(errorBody?.error?.message ?? "Upload failed. Please try again.");
  }

  const data = await uploadResponse.json();
  return data.secure_url as string;
}

export function ImageUploader({ images, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setError(null);

    const files = Array.from(fileList).slice(0, MAX_IMAGES - images.length);

    if (files.length === 0) {
      setError(`You can upload up to ${MAX_IMAGES} images per product.`);
      return;
    }

    const oversized = files.find((file) => file.size > MAX_FILE_SIZE);
    if (oversized) {
      setError(`"${oversized.name}" is over 4MB. Please use a smaller image.`);
      return;
    }

    setIsUploading(true);
    try {
      const uploaded: UploadedImage[] = [];
      for (const file of files) {
        const url = await uploadFileToCloudinary(file);
        uploaded.push({ url });
      }
      onChange([...images, ...uploaded]);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      {images.length > 0 && (
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={`${image.url}-${index}`}
              className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-sand">
              <Image
                src={image.url}
                alt={`Product image ${index + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover"
              />

              <button
                type="button"
                onClick={() => onChange(images.filter((_, i) => i !== index))}
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-sm font-bold text-deep shadow-sm transition hover:bg-white md:opacity-0 md:group-hover:opacity-100"
                aria-label={`Remove image ${index + 1}`}>
                ×
              </button>

              {index === 0 && (
                <span className="absolute bottom-2 left-2 rounded-full bg-clay px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
                  Main
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {images.length < MAX_IMAGES && (
        <label
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            handleFiles(event.dataTransfer.files);
          }}
          className={`flex min-h-[150px] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed px-4 py-6 text-center transition ${
            isDragging ? "border-clay bg-sand/40" : "border-line bg-paper hover:border-clay"
          }`}>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            multiple
            disabled={isUploading}
            onChange={(event) => handleFiles(event.target.files)}
            className="hidden"
          />

          {isUploading ? (
            <p className="text-sm font-medium text-ink">Uploading…</p>
          ) : (
            <>
              <p className="text-sm font-medium text-ink">Drag photos here, or click to browse</p>
              <span className="text-xs text-[#a9788c]">PNG or JPG, up to 4MB each</span>
            </>
          )}
        </label>
      )}

      {error && <p className="mt-2 text-xs font-medium text-red-600">{error}</p>}

      <p className="mt-2 text-xs text-[#a9788c]">
        Upload up to {MAX_IMAGES} images. The first photo becomes the main product image.
      </p>
    </div>
  );
}
