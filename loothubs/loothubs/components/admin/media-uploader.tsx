"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2, Film, AlertCircle } from "lucide-react";
import { api, type ProductMedia, ApiError } from "@/lib/api";

export function MediaUploader({
  media,
  onChange,
}: {
  media: ProductMedia[];
  onChange: (media: ProductMedia[]) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);
    setUploading(true);
    try {
      const uploaded: ProductMedia[] = [];
      for (const file of Array.from(files)) {
        const result = await api.upload(file);
        uploaded.push(result);
      }
      onChange([...media, ...uploaded]);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Échec de l'upload.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const remove = (url: string) => onChange(media.filter((m) => m.url !== url));

  return (
    <div>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {media.map((m) => (
          <div key={m.url} className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-mist">
            {m.type === "image" ? (
              <img src={m.url} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-muted">
                <Film className="size-5" strokeWidth={1.5} />
                <span className="text-[10px]">Vidéo</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => remove(m.url)}
              className="absolute right-1.5 top-1.5 flex size-6 items-center justify-center rounded-full bg-ink/80 text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-label="Retirer ce média"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-line-strong text-muted transition-colors duration-300 hover:border-ink hover:text-ink disabled:opacity-50"
        >
          {uploading ? <Loader2 className="size-5 animate-spin" /> : <ImagePlus className="size-5" strokeWidth={1.5} />}
          <span className="text-[11px] font-medium">{uploading ? "Envoi…" : "Ajouter"}</span>
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,video/mp4,video/webm"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />

      {error && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-line bg-mist px-3.5 py-3 text-[13px] text-ink-soft">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          {error}
        </div>
      )}
      <p className="mt-2 text-[12px] text-muted">Images jusqu'à 8 Mo, vidéos jusqu'à 60 Mo.</p>
    </div>
  );
}
