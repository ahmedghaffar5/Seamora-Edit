"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { seedCustomers, seedOrders, seedProducts } from "@/data/seed";
import type { Address, CartItem, Customer, Order, Product } from "@/types";
import { MAX_DATA_URL_STORAGE_CHARS } from "@/lib/product-images";

interface AppState {
  products: Product[];
  customers: Customer[];
  orders: Order[];
  addresses: Address[];
  cart: CartItem[];
  wishlist: string[];
  currency: "PKR" | "USD";
  currentUser: Customer | null;
  adminAuthenticated: boolean;
  addToCart: (item: CartItem) => boolean;
  updateCart: (variantId: string, quantity: number) => void;
  removeCartItem: (variantId: string) => void;
  toggleWishlist: (productId: string) => void;
  moveWishlistToBag: (productId: string) => boolean;
  setCurrency: (currency: "PKR" | "USD") => void;
  login: (email: string, marker: string) => "customer" | "admin" | null;
  logout: () => void;
  setAdminAuthenticated: (value: boolean) => void;
  register: (name: string, email: string) => boolean;
  updateProfile: (name: string, email: string) => boolean;
  upsertAddress: (address: Address) => void;
  createOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  upsertProduct: (product: Product) => boolean;
  archiveProduct: (productId: string) => void;
  resetDemo: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      products: seedProducts,
      customers: seedCustomers,
      orders: seedOrders,
      addresses: [{ id: "addr-1", name: "Ayesha Khan", phone: "+92 300 0000000", line1: "House 12, Model Town", city: "Lahore", province: "Punjab", postalCode: "54000" }],
      cart: [],
      wishlist: [],
      currency: "PKR",
      currentUser: null,
      adminAuthenticated: false,
      addToCart: (item) => {
        const product = get().products.find((p) => p.id === item.productId);
        const variant = product?.variants.find((v) => v.id === item.variantId);
        if (!product || product.status !== "published" || !variant || variant.inventory < item.quantity) return false;
        const existing = get().cart.find((c) => c.variantId === item.variantId);
        const nextQuantity = (existing?.quantity ?? 0) + item.quantity;
        if (nextQuantity > variant.inventory) return false;
        set((state) => ({
          cart: existing
            ? state.cart.map((c) => c.variantId === item.variantId ? { ...c, quantity: nextQuantity } : c)
            : [...state.cart, item]
        }));
        return true;
      },
      updateCart: (variantId, quantity) => set((state) => ({
        cart: state.cart.map((item) => {
          if (item.variantId !== variantId) return item;
          const product = state.products.find((p) => p.id === item.productId);
          const variant = product?.variants.find((v) => v.id === variantId);
          return { ...item, quantity: Math.max(1, Math.min(quantity, variant?.inventory ?? 1)) };
        })
      })),
      removeCartItem: (variantId) => set((state) => ({ cart: state.cart.filter((item) => item.variantId !== variantId) })),
      toggleWishlist: (productId) => set((state) => ({
        wishlist: state.wishlist.includes(productId) ? state.wishlist.filter((id) => id !== productId) : [...state.wishlist, productId]
      })),
      moveWishlistToBag: (productId) => {
        const product = get().products.find((item) => item.id === productId);
        if (!product || product.status !== "published") return false;
        const variant = product.variants.find((item) => item.inventory > 0);
        if (!variant) return false;
        return get().addToCart({ productId, variantId: variant.id, quantity: 1 });
      },
      setCurrency: (currency) => set({ currency }),
      login: (email, marker) => {
        const customer = get().customers.find((c) => c.email === email.trim().toLowerCase() && c.authMarker === marker);
        if (!customer) return null;
        set({ currentUser: customer, adminAuthenticated: customer.role === "admin" });
        return customer.role;
      },
      logout: () => set({ currentUser: null, adminAuthenticated: false }),
      setAdminAuthenticated: (value) => set({ adminAuthenticated: value }),
      register: (name, email) => {
        const normalized = email.trim().toLowerCase();
        if (get().customers.some((customer) => customer.email === normalized)) return false;
        const customer: Customer = { id: `customer-${get().customers.length + 1}`, name: name.trim(), email: normalized, role: "customer", authMarker: "registered" };
        set((state) => ({ customers: [...state.customers, customer], currentUser: customer }));
        return true;
      },
      updateProfile: (name, email) => {
        const normalized = email.trim().toLowerCase();
        if (!name.trim() || get().customers.some((customer) => customer.id !== get().currentUser?.id && customer.email === normalized)) return false;
        set((state) => ({
          currentUser: state.currentUser ? { ...state.currentUser, name: name.trim(), email: normalized } : null,
          customers: state.customers.map((customer) => customer.id === state.currentUser?.id ? { ...customer, name: name.trim(), email: normalized } : customer)
        }));
        return true;
      },
      upsertAddress: (address) => set((state) => ({
        addresses: state.addresses.some((item) => item.id === address.id)
          ? state.addresses.map((item) => item.id === address.id ? address : item)
          : [...state.addresses, address]
      })),
      createOrder: (order) => set((state) => ({
        orders: [order, ...state.orders],
        cart: [],
        products: state.products.map((product) => ({
          ...product,
          variants: product.variants.map((variant) => {
            const ordered = order.items.find((item) => item.variantId === variant.id);
            return ordered ? { ...variant, inventory: Math.max(0, variant.inventory - ordered.quantity) } : variant;
          })
        }))
      })),
      updateOrderStatus: (id, status) => set((state) => ({
        orders: state.orders.map((order) => order.id === id ? { ...order, status } : order)
      })),
      upsertProduct: (product) => {
        const dataImageCharacters = product.images.reduce((sum, image) => sum + (image.src.startsWith("data:image/") ? image.src.length : 0), 0);
        if (dataImageCharacters > MAX_DATA_URL_STORAGE_CHARS) return false;

        const nextProducts = get().products.some((item) => item.id === product.id)
          ? get().products.map((item) => item.id === product.id ? product : item)
          : [...get().products, product];

        if (typeof window !== "undefined") {
          try {
            const raw = window.localStorage.getItem("seamora-edit-v1");
            let envelope: { state?: Record<string, unknown>; version?: number };
            if (raw) {
              try {
                envelope = JSON.parse(raw);
              } catch {
                envelope = { state: {}, version: 0 };
              }
            } else {
              envelope = { state: {}, version: 0 };
            }
            const nextState = {
              ...get(),
              products: nextProducts,
            };
            envelope.state = { ...(envelope.state ?? {}), ...nextState };
            window.localStorage.setItem("seamora-edit-v1", JSON.stringify(envelope));
          } catch {
            return false;
          }
        }

        set((state) => ({
          products: state.products.some((item) => item.id === product.id)
            ? state.products.map((item) => item.id === product.id ? product : item)
            : [...state.products, product]
        }));
        return true;
      },
      archiveProduct: (productId) => set((state) => ({
        products: state.products.map((product) => product.id === productId ? { ...product, status: "archived" } : product)
      })),
      resetDemo: () => set({ products: seedProducts, customers: seedCustomers, orders: seedOrders, addresses: [{ id: "addr-1", name: "Ayesha Khan", phone: "+92 300 0000000", line1: "House 12, Model Town", city: "Lahore", province: "Punjab", postalCode: "54000" }], cart: [], wishlist: [], currency: "PKR", currentUser: null, adminAuthenticated: false })
    }),
    {
      name: "seamora-edit-v1",
      merge: (persisted, current) => {
        if (!persisted || typeof persisted !== "object") return current;
        const candidate = persisted as Partial<AppState>;
        return {
          ...current,
          ...candidate,
          products: Array.isArray(candidate.products) ? candidate.products : current.products,
          customers: Array.isArray(candidate.customers) ? candidate.customers : current.customers,
          orders: Array.isArray(candidate.orders) ? candidate.orders : current.orders,
          addresses: Array.isArray(candidate.addresses) ? candidate.addresses : current.addresses,
          cart: Array.isArray(candidate.cart) ? candidate.cart : [],
          wishlist: Array.isArray(candidate.wishlist) ? candidate.wishlist : [],
        };
      },
    }
  )
);
