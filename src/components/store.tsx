"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { products, type Product } from "@/lib/catalog";

export type CartLine = { productId: string; size: string; quantity: number };
type Store = {
  wishlist: string[];
  cart: CartLine[];
  ready: boolean;
  toggleWishlist: (id: string) => void;
  addToCart: (product: Product, size: string) => void;
  updateQuantity: (id: string, size: string, quantity: number) => void;
  total: number;
  count: number;
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const savedWishlist = JSON.parse(
        localStorage.getItem("antric-wishlist") ?? "[]",
      );
      const savedCart = JSON.parse(localStorage.getItem("antric-cart") ?? "[]");
      if (Array.isArray(savedWishlist))
        setWishlist(
          savedWishlist.filter(
            (id): id is string =>
              typeof id === "string" &&
              products.some((product) => product.id === id),
          ),
        );
      if (Array.isArray(savedCart))
        setCart(
          savedCart.filter(
            (line): line is CartLine =>
              line &&
              typeof line.quantity === "number" &&
              Number.isInteger(line.quantity) &&
              line.quantity > 0 &&
              line.quantity <= 10 &&
              products.some(
                (product) =>
                  product.id === line.productId &&
                  product.sizes.includes(line.size) &&
                  !product.unavailable?.includes(line.size),
              ),
          ),
        );
    } catch {
      /* Keep an empty bag if the browser has invalid or inaccessible data. */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("antric-wishlist", JSON.stringify(wishlist));
      localStorage.setItem("antric-cart", JSON.stringify(cart));
    } catch {
      /* Shopping still works in memory when browser storage is unavailable. */
    }
  }, [wishlist, cart, ready]);

  function toggleWishlist(id: string) {
    setWishlist((ids) =>
      ids.includes(id) ? ids.filter((saved) => saved !== id) : [...ids, id],
    );
  }

  function addToCart(product: Product, size: string) {
    if (!product.sizes.includes(size) || product.unavailable?.includes(size))
      return;
    setCart((lines) => {
      const existing = lines.find(
        (line) => line.productId === product.id && line.size === size,
      );
      return existing
        ? lines.map((line) =>
            line === existing
              ? { ...line, quantity: Math.min(line.quantity + 1, 10) }
              : line,
          )
        : [...lines, { productId: product.id, size, quantity: 1 }];
    });
  }

  function updateQuantity(id: string, size: string, quantity: number) {
    setCart((lines) =>
      quantity <= 0
        ? lines.filter((line) => line.productId !== id || line.size !== size)
        : lines.map((line) =>
            line.productId === id && line.size === size
              ? { ...line, quantity: Math.min(quantity, 10) }
              : line,
          ),
    );
  }

  const total = cart.reduce(
    (sum, line) =>
      sum +
      (products.find((product) => product.id === line.productId)?.price ?? 0) *
        line.quantity,
    0,
  );
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  return (
    <StoreContext.Provider
      value={{
        wishlist,
        cart,
        ready,
        toggleWishlist,
        addToCart,
        updateQuantity,
        total,
        count,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("StoreProvider is missing");
  return store;
}
