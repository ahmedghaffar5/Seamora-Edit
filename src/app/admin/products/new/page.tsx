"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { useAppStore } from "@/stores/app-store";
import type { Product, ProductStatus } from "@/types";
import type { ProductImage } from "@/types";
import { ProductImageManager } from "@/components/admin/product-image-manager";

export default function NewProductPage() {
  const router = useRouter();
  const { products, upsertProduct } = useAppStore();
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [slug, setSlug] = useState("");
  const [price, setPrice] = useState("");
  const [inventory, setInventory] = useState("");
  const [category, setCategory] = useState<Product["category"]>("Fusion");
  const [status, setStatus] = useState<ProductStatus>("draft");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [images, setImages] = useState<ProductImage[]>([]);
  const [imageError, setImageError] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const numericPrice = Number(price);
    const numericInventory = Number(inventory);
    if (!name.trim() || !sku.trim() || !slug.trim() || !description.trim()) { setError("Complete all required product fields."); return; }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) { setError("Price must be a positive number."); return; }
    if (!Number.isInteger(numericInventory) || numericInventory < 0) { setError("Inventory cannot be negative."); return; }
    if (images.length === 0) { setImageError("Add at least one product image."); return; }
    const duplicate = products.some((product) => product.sku === sku.trim() || product.slug === slug.trim());
    if (duplicate) { setError("SKU or slug already exists."); return; }
    const id = `product-${products.length + 1}`;
    const product: Product = {
      id, name: name.trim(), sku: sku.trim(), slug: slug.trim(), price: numericPrice, status, category,
      collection: "New Edit", description: description.trim(), fabric: "Approved fabric", care: "Care label pending",
      images,
      variants: ["S", "M", "L"].map((size) => ({ id: `${id}-${size}`, sku: `${sku.trim()}-${size}`, color: "Charcoal", size, inventory: numericInventory }))
    };
    if (!upsertProduct(product)) {
      setError("The product could not be saved because browser storage is unavailable or full. Existing records were not changed.");
      return;
    }
    router.push("/admin/products");
  }

  return (
    <AdminShell>
      <div className="flex items-center justify-between"><div><p className="text-xs uppercase text-[#715740]">Catalog / Add Product</p><h1 className="editorial mt-1 text-4xl">New Product</h1></div><Link href="/admin/products" className="btn-secondary">Back</Link></div>
      <form onSubmit={submit} className="mt-7 grid lg:grid-cols-[1fr_340px] gap-6" noValidate>
        <div className="border border-[#E5DFD7] bg-white p-6 space-y-5">
          <label><span className="label">Product name</span><input className="field" value={name} onChange={(event) => setName(event.target.value)} /></label>
          <label><span className="label">Description</span><textarea className="field min-h-28" value={description} onChange={(event) => setDescription(event.target.value)} /></label>
          <div className="grid sm:grid-cols-2 gap-4"><label><span className="label">SKU</span><input className="field" value={sku} onChange={(event) => setSku(event.target.value)} /></label><label><span className="label">Slug</span><input className="field" value={slug} onChange={(event) => setSlug(event.target.value)} /></label></div>
          <div className="grid sm:grid-cols-3 gap-4"><label><span className="label">Price (PKR)</span><input className="field" type="number" min="0" value={price} onChange={(event) => setPrice(event.target.value)} /></label><label><span className="label">Variant inventory</span><input className="field" type="number" min="0" value={inventory} onChange={(event) => setInventory(event.target.value)} /></label><label><span className="label">Category</span><select className="field" value={category} onChange={(event) => setCategory(event.target.value as Product["category"])}><option>Eastern</option><option>Western</option><option>Fusion</option></select></label></div>
          <ProductImageManager value={images} onChange={setImages} error={imageError} onError={setImageError} />
        </div>
        <aside className="border border-[#E5DFD7] bg-white p-6 h-fit"><label><span className="label">Publication status</span><select className="field" value={status} onChange={(event) => setStatus(event.target.value as ProductStatus)}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>{error && <p className="mt-4 text-sm status-error">{error}</p>}<button type="submit" className="btn-primary mt-4 w-full">Save Product</button></aside>
      </form>
    </AdminShell>
  );
}
