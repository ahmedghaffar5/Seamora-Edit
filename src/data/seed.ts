import type { Customer, Order, Product } from "@/types";

const image = (folder: string, n: number) => `/stitch-assets/${folder}/images/image_${n}.png`;

export const seedProducts: Product[] = [
  {
    id: "p-amara", name: "Amara Linen Co-ord", slug: "amara-linen-co-ord", sku: "SE-FUS-001-IVR-M",
    description: "A generously cut linen co-ord with a closed collar, considered tailoring and a relaxed full-length silhouette.",
    category: "Fusion", collection: "The Linen Edit", price: 12900, compareAt: 14900, status: "published",
    images: [{ src: image("hf_01_flagship_storefront_homepage", 1), alt: "Woman wearing a loose warm ivory modest co-ord" }, { src: image("hf_03_product_details", 2), alt: "Detail of the warm ivory linen co-ord" }],
    variants: ["XS", "S", "M", "L", "XL"].map((size) => ({ id: `amara-${size}`, sku: `SE-FUS-001-IVR-${size}`, color: "Warm Ivory", size, inventory: size === "M" ? 8 : 5 })),
    fabric: "European linen blend", care: "Gentle machine wash; cool iron"
  },
  {
    id: "p-noor", name: "Noor Raw-Silk Kurta", slug: "noor-raw-silk-kurta", sku: "SE-EAS-002-SND",
    description: "A high-neck raw-silk kurta finished with quiet embroidery and fluid trousers.",
    category: "Eastern", collection: "Evening Reverie", price: 18500, compareAt: 21000, status: "published",
    images: [{ src: image("hf_02_product_listing_collection", 2), alt: "Loose sand-coloured raw-silk modest kurta" }, { src: image("hf_03_product_details", 3), alt: "Detail of the raw-silk kurta" }],
    variants: ["S", "M", "L"].map((size) => ({ id: `noor-${size}`, sku: `SE-EAS-002-SND-${size}`, color: "Soft Sand", size, inventory: 4 })),
    fabric: "Raw silk", care: "Dry clean only"
  },
  {
    id: "p-safa", name: "Safa Tailored Abaya", slug: "safa-tailored-abaya", sku: "SE-EAS-003-CHR",
    description: "An architectural full-length abaya with concealed closures and a generous, uninterrupted silhouette.",
    category: "Eastern", collection: "Modern Heritage", price: 22300, status: "published",
    images: [{ src: image("hf_02_product_listing_collection", 3), alt: "Charcoal full-length modest tailored abaya" }],
    variants: ["S", "M", "L", "XL"].map((size) => ({ id: `safa-${size}`, sku: `SE-EAS-003-CHR-${size}`, color: "Charcoal", size, inventory: 6 })),
    fabric: "Crepe", care: "Dry clean"
  },
  {
    id: "p-elara", name: "Elara Longline Tunic", slug: "elara-longline-tunic", sku: "SE-WES-004-RSE",
    description: "A softly structured longline tunic with a closed collar and full-length sleeves.",
    category: "Western", collection: "The Quiet Form", price: 9800, status: "published",
    images: [{ src: image("hf_02_product_listing_collection", 4), alt: "Dusty rose full-length modest tunic" }],
    variants: ["XS", "S", "M", "L"].map((size) => ({ id: `elara-${size}`, sku: `SE-WES-004-RSE-${size}`, color: "Dusty Rose", size, inventory: 7 })),
    fabric: "Viscose twill", care: "Gentle wash"
  },
  {
    id: "p-zara", name: "Zara Wide-Leg Set", slug: "zara-wide-leg-set", sku: "SE-FUS-005-MOC",
    description: "A coordinated modest set with a buttoned mock neck and full-length wide trousers.",
    category: "Fusion", collection: "The Linen Edit", price: 14200, status: "published",
    images: [{ src: image("hf_02_product_listing_collection", 5), alt: "Mocha full-length modest wide-leg set" }],
    variants: ["S", "M", "L"].map((size) => ({ id: `zara-${size}`, sku: `SE-FUS-005-MOC-${size}`, color: "Mocha", size, inventory: size === "L" ? 0 : 3 })),
    fabric: "Linen cotton", care: "Machine wash cold"
  },
  {
    id: "p-layla", name: "Layla Embroidered Maxi", slug: "layla-embroidered-maxi", sku: "SE-EAS-006-IVR",
    description: "A floor-skimming maxi dress with covered shoulders and delicate tonal embroidery.",
    category: "Eastern", collection: "Evening Reverie", price: 16800, status: "published",
    images: [{ src: image("hf_02_product_listing_collection", 6), alt: "Warm ivory full-length modest embroidered maxi" }],
    variants: ["S", "M", "L", "XL"].map((size) => ({ id: `layla-${size}`, sku: `SE-EAS-006-IVR-${size}`, color: "Warm Ivory", size, inventory: 5 })),
    fabric: "Cotton voile", care: "Dry clean"
  },
  {
    id: "p-aina", name: "Aina Draped Trench", slug: "aina-draped-trench", sku: "SE-WES-007-SND",
    description: "An oversized belted-free trench with a high neckline and full-length shaping.",
    category: "Western", collection: "Quiet Outerwear", price: 19500, status: "published",
    images: [{ src: image("hf_02_product_listing_collection", 7), alt: "Sand-coloured modest draped trench" }],
    variants: ["S", "M", "L"].map((size) => ({ id: `aina-${size}`, sku: `SE-WES-007-SND-${size}`, color: "Sand", size, inventory: 2 })),
    fabric: "Cotton gabardine", care: "Dry clean"
  },
  {
    id: "p-meher", name: "Meher Heritage Shirt", slug: "meher-heritage-shirt", sku: "SE-FUS-008-WHT",
    description: "A refined high-neck heritage shirt with generous sleeves and relaxed trousers.",
    category: "Fusion", collection: "Modern Heritage", price: 11500, status: "published",
    images: [{ src: image("hf_02_product_listing_collection", 8), alt: "White full-length modest heritage shirt set" }],
    variants: ["XS", "S", "M", "L"].map((size) => ({ id: `meher-${size}`, sku: `SE-FUS-008-WHT-${size}`, color: "White", size, inventory: 8 })),
    fabric: "Cotton poplin", care: "Machine wash"
  },
  {
    id: "p-rhea", name: "Rhea Pleated Palazzo Set", slug: "rhea-pleated-palazzo-set", sku: "SE-FUS-009-OLV",
    description: "An olive two-piece with a mock neck and full-length pleated trousers.",
    category: "Fusion", collection: "The Quiet Form", price: 15400, status: "draft",
    images: [{ src: image("hf_02_product_listing_collection", 9), alt: "Olive modest pleated palazzo set" }],
    variants: ["S", "M", "L"].map((size) => ({ id: `rhea-${size}`, sku: `SE-FUS-009-OLV-${size}`, color: "Olive", size, inventory: 4 })),
    fabric: "Wool blend", care: "Dry clean"
  }
];

export const seedCustomers: Customer[] = [
  { id: "customer-demo", name: "Ayesha Khan", email: "demo@seamora.pk", role: "customer", authMarker: "demo" },
  { id: "admin-demo", name: "Seamora Administrator", email: "admin@seamora.pk", role: "admin", authMarker: "admin" },
];

export const seedOrders: Order[] = [
  {
    id: "order-1001", reference: "SE-1001", customerId: "customer-demo", customerName: "Ayesha Khan", email: "demo@seamora.pk",
    items: [{ productId: "p-amara", variantId: "amara-M", name: "Amara Linen Co-ord", sku: "SE-FUS-001-IVR-M", color: "Warm Ivory", size: "M", image: image("hf_01_flagship_storefront_homepage", 1), unitPrice: 12900, quantity: 1 }],
    subtotal: 12900, discount: 1290, shipping: 350, total: 11960, status: "Processing", paymentStatus: "Simulated", paymentMethod: "Simulated Card",
    address: { id: "addr-1", name: "Ayesha Khan", phone: "+92 300 0000000", line1: "House 12, Model Town", city: "Lahore", province: "Punjab", postalCode: "54000" },
    createdAt: "2026-12-18T10:30:00.000Z"
  }
];
