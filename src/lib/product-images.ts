import type { ProductImage } from "@/types";

export const MAX_PRODUCT_IMAGES = 4;
export const MAX_ORIGINAL_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_DATA_URL_STORAGE_CHARS = 1_800_000;

export const approvedCatalogImages: ProductImage[] = [
  { src: "/stitch-assets/hf_01_flagship_storefront_homepage/images/image_1.png", alt: "Approved warm ivory modest fashion photograph" },
  { src: "/stitch-assets/hf_02_product_listing_collection/images/image_2.png", alt: "Approved sand-coloured modest fashion photograph" },
  { src: "/stitch-assets/hf_02_product_listing_collection/images/image_3.png", alt: "Approved charcoal modest fashion photograph" },
  { src: "/stitch-assets/hf_02_product_listing_collection/images/image_4.png", alt: "Approved dusty rose modest fashion photograph" },
  { src: "/stitch-assets/hf_02_product_listing_collection/images/image_5.png", alt: "Approved mocha modest fashion photograph" },
  { src: "/stitch-assets/hf_02_product_listing_collection/images/image_6.png", alt: "Approved warm ivory modest fashion photograph" },
  { src: "/stitch-assets/hf_02_product_listing_collection/images/image_7.png", alt: "Approved sand modest fashion photograph" },
  { src: "/stitch-assets/hf_02_product_listing_collection/images/image_8.png", alt: "Approved white modest fashion photograph" },
];

export function isDataImage(src: string) {
  return src.startsWith("data:image/");
}

export async function decodeAndCompressImage(file: File): Promise<ProductImage> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Unsupported file type. Choose a JPG, JPEG, PNG or WebP image.");
  }
  if (file.size > MAX_ORIGINAL_IMAGE_BYTES) {
    throw new Error("This image exceeds the 5 MB maximum file size.");
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("The selected file could not be decoded as an image."));
      element.src = objectUrl;
    });

    let width = image.naturalWidth;
    let height = image.naturalHeight;
    if (!width || !height) throw new Error("The selected image has invalid dimensions.");

    const scale = Math.min(1, 1200 / Math.max(width, height));
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Image compression is unavailable in this browser.");
    context.drawImage(image, 0, 0, width, height);

    const output = await new Promise<string>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            reject(new Error("The browser could not compress this image."));
            return;
          }
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => reject(new Error("The compressed image could not be read."));
          reader.readAsDataURL(blob);
        },
        "image/webp",
        0.78
      );
    });

    if (output.length > MAX_DATA_URL_STORAGE_CHARS) {
      throw new Error("This image is too large after compression. Choose a smaller photograph.");
    }

    return {
      src: output,
      alt: `${file.name.replace(/\.[^.]+$/, "")} - modest fashion product image`,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
