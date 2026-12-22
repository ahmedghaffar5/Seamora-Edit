"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ImagePlus, MoveLeft, MoveRight, Star, Trash2 } from "lucide-react";
import type { ProductImage } from "@/types";
import {
  approvedCatalogImages,
  decodeAndCompressImage,
  isDataImage,
  MAX_PRODUCT_IMAGES,
} from "@/lib/product-images";

interface ProductImageManagerProps {
  value: ProductImage[];
  onChange: (images: ProductImage[]) => void;
  error?: string;
  onError: (message: string) => void;
}

export function ProductImageManager({ value, onChange, error, onError }: ProductImageManagerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);
  const replaceIndexRef = useRef<number | null>(null);
  const [, setReplaceIndex] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const [processing, setProcessing] = useState(false);

  async function addFiles(files: FileList | File[]) {
    const selected = Array.from(files);
    if (value.length + selected.length > MAX_PRODUCT_IMAGES) {
      onError(`A product can have up to ${MAX_PRODUCT_IMAGES} images.`);
      return;
    }
    setProcessing(true);
    const additions: ProductImage[] = [];
    for (const file of selected) {
      try {
        const image = await decodeAndCompressImage(file);
        additions.push(image);
      } catch (caught) {
        setProcessing(false);
        onError(caught instanceof Error ? caught.message : "The image could not be processed.");
        return;
      }
    }
    onChange([...value, ...additions]);
    setProcessing(false);
    onError("");
  }

  async function replaceFile(file: File) {
    const index = replaceIndexRef.current;
    if (index === null) return;
    try {
      const image = await decodeAndCompressImage(file);
      const next = [...value];
      next[index] = image;
      onChange(next);
      setReplaceIndex(null);
      replaceIndexRef.current = null;
      onError("");
    } catch (caught) {
      onError(caught instanceof Error ? caught.message : "The replacement image could not be processed.");
    }
  }

  function setPrimary(index: number) {
    if (index === 0) return;
    const next = [...value];
    const [primary] = next.splice(index, 1);
    next.unshift(primary);
    onChange(next);
  }

  function remove(index: number) {
    onChange(value.filter((_, itemIndex) => itemIndex !== index));
  }

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= value.length) return;
    const next = [...value];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  function selectExisting(image: ProductImage) {
    if (value.length >= MAX_PRODUCT_IMAGES) {
      onError(`A product can have up to ${MAX_PRODUCT_IMAGES} images.`);
      return;
    }
    if (value.some((item) => item.src === image.src)) {
      onError("This approved catalog image is already selected.");
      return;
    }
    onChange([...value, { ...image }]);
    onError("");
  }

  return (
    <section className="border border-[#E5DFD7] bg-white p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[.08em] text-[#715740]">Product Images</p>
          <p className="mt-1 text-xs text-[#6B6560]">JPG, JPEG, PNG or WebP · 5 MB maximum per original · Up to 4 images</p>
        </div>
        <span className="text-xs tabular-nums text-[#6B6560]">{value.length}/{MAX_PRODUCT_IMAGES}</span>
      </div>

      <div
        className={`mt-5 min-h-36 border border-dashed p-5 text-center ${dragging ? "border-[#715740] bg-[#F7F4EF]" : "border-[#E5DFD7] bg-[#FAF8F5]"}`}
        onDragEnter={(event) => { event.preventDefault(); setDragging(true); }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void addFiles(event.dataTransfer.files);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") inputRef.current?.click();
        }}
        role="button"
        tabIndex={0}
        aria-label="Drag and drop product images or browse files"
      >
        <ImagePlus className="mx-auto text-[#715740]" size={28} />
        <p className="mt-3 text-sm">Drag &amp; drop photographs here</p>
        <button type="button" disabled={processing} className="btn-secondary mt-4" onClick={() => inputRef.current?.click()}>
          {processing ? "Processing…" : "Browse Files"}
        </button>
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          multiple
          onChange={(event) => {
            if (event.target.files) void addFiles(event.target.files);
            event.target.value = "";
          }}
        />
      </div>

      {error && <p className="mt-4 text-sm status-error" role="alert">{error}</p>}

      {value.length > 0 && (
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {value.map((image, index) => (
            <article key={`${image.src.slice(0, 80)}-${index}`} className="border border-[#E5DFD7] bg-[#FAF8F5] p-2">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#DFD6CA]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 160px"
                  unoptimized={isDataImage(image.src)}
                  className="object-cover object-top"
                />
                {index === 0 && <span className="absolute left-2 top-2 bg-[#262421] px-2 py-1 text-[10px] uppercase text-white">Primary</span>}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-1">
                <button type="button" className="h-11 w-full border border-[#E5DFD7] bg-white flex items-center justify-center" aria-label={`Move ${index + 1} left`} disabled={index === 0} onClick={() => move(index, -1)}><MoveLeft size={16} /></button>
                <button type="button" className="h-11 w-full border border-[#E5DFD7] bg-white flex items-center justify-center" aria-label={`Move ${index + 1} right`} disabled={index === value.length - 1} onClick={() => move(index, 1)}><MoveRight size={16} /></button>
                <button type="button" className="h-11 w-full border border-[#E5DFD7] bg-white flex items-center justify-center" aria-label={`Set image ${index + 1} as primary`} disabled={index === 0} onClick={() => setPrimary(index)}><Star size={16} /></button>
                <button type="button" className="h-11 w-full border border-[#E5DFD7] bg-white flex items-center justify-center" aria-label={`Remove image ${index + 1}`} onClick={() => remove(index)}><Trash2 size={16} /></button>
              </div>
              <button
                type="button"
                className="mt-2 min-h-11 w-full border border-[#E5DFD7] text-xs uppercase"
                onClick={() => {
                  setReplaceIndex(index);
                  replaceIndexRef.current = index;
                  replaceRef.current?.click();
                }}
              >
                Replace
              </button>
            </article>
          ))}
        </div>
      )}

      <input
        ref={replaceRef}
        type="file"
        className="sr-only"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        onChange={(event) => {
          if (event.target.files?.[0]) void replaceFile(event.target.files[0]);
          event.target.value = "";
        }}
      />

      <div className="mt-6">
        <p className="label">Or select approved catalog images</p>
        <div className="grid grid-cols-4 gap-2">
          {approvedCatalogImages.map((image) => (
            <button
              type="button"
              key={image.src}
              className="relative aspect-[4/5] border border-[#E5DFD7] overflow-hidden"
              onClick={() => selectExisting(image)}
              aria-label={`Select approved catalog image ${image.src.split("/").pop()}`}
            >
              <Image src={image.src} alt={image.alt} fill sizes="120px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 border-t border-[#E5DFD7] pt-4 text-xs leading-5 text-[#715740]">
        Brand reminder: uploaded photographs must show adult women in closed/high-neckline, loose, opaque, full-length modest clothing with dignified poses.
      </p>
    </section>
  );
}
