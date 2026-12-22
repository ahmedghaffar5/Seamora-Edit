export type ProductStatus = "draft" | "published" | "archived";

export interface ProductVariant {
  id: string;
  sku: string;
  color: string;
  size: string;
  inventory: number;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string;
  category: "Eastern" | "Western" | "Fusion";
  collection: string;
  price: number;
  compareAt?: number;
  status: ProductStatus;
  images: ProductImage[];
  variants: ProductVariant[];
  fabric: string;
  care: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  authMarker: string;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  line1: string;
  city: string;
  province: string;
  postalCode: string;
}

export interface OrderItem {
  productId: string;
  variantId: string;
  name: string;
  sku: string;
  color: string;
  size: string;
  image: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  reference: string;
  customerId: string;
  customerName: string;
  email: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: "Placed" | "Processing" | "Shipped" | "Out for Delivery" | "Delivered" | "Cancelled";
  paymentStatus: "Paid" | "Pending" | "Simulated";
  paymentMethod: "Cash on Delivery" | "Simulated Card";
  address: Address;
  createdAt: string;
}
