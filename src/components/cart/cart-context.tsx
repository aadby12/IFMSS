"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  addToCartAction,
  clearCartAction,
  loadCartAction,
  removeCartLineAction,
  setCartQuantityAction,
} from "@/actions/cart";
import type { CartLine } from "@/lib/cart-types";
import type { Product } from "@/lib/products";
import { formatGHS } from "@/lib/money";

export type { CartLine };

type CartContextValue = {
  items: CartLine[];
  isOpen: boolean;
  isSyncing: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  refreshCart: () => Promise<void>;
  addItem: (
    product: Product,
    quantity?: number,
    options?: { openCart?: boolean },
  ) => Promise<boolean>;
  setQuantity: (slug: string, quantity: number) => Promise<void>;
  removeItem: (slug: string) => Promise<void>;
  clearLocalCart: () => Promise<void>;
  totalQuantity: number;
  subtotalGHS: number;
  subtotalLabel: string;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((o) => !o), []);

  const refreshCart = useCallback(async () => {
    setIsSyncing(true);
    try {
      const res = await loadCartAction();
      if (res.ok) {
        setItems(res.lines);
      }
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    void refreshCart();
  }, [refreshCart]);

  const addItem = useCallback(
    async (
      product: Product,
      quantity = 1,
      options?: { openCart?: boolean },
    ) => {
      const openCartAfter = options?.openCart ?? true;
      setIsSyncing(true);
      try {
        const res = await addToCartAction({
          slug: product.slug,
          quantity,
        });
        setItems(res.lines);
        if (res.ok) {
          if (openCartAfter) {
            setIsOpen(true);
          }
          return true;
        }
        return false;
      } finally {
        setIsSyncing(false);
      }
    },
    [],
  );

  const setQuantity = useCallback(async (slug: string, quantity: number) => {
    setIsSyncing(true);
    try {
      const res = await setCartQuantityAction({ slug, quantity });
      setItems(res.lines);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  const removeItem = useCallback(async (slug: string) => {
    setIsSyncing(true);
    try {
      const res = await removeCartLineAction(slug);
      setItems(res.lines);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  const clearLocalCart = useCallback(async () => {
    setIsSyncing(true);
    try {
      const res = await clearCartAction();
      setItems(res.lines);
    } finally {
      setIsSyncing(false);
    }
  }, []);

  const { totalQuantity, subtotalGHS, subtotalLabel } = useMemo(() => {
    const totalQuantity = items.reduce((s, l) => s + l.quantity, 0);
    const subtotalGHS = items.reduce(
      (s, l) => s + l.priceGHS * l.quantity,
      0,
    );
    return {
      totalQuantity,
      subtotalGHS,
      subtotalLabel: formatGHS(subtotalGHS),
    };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      isOpen,
      isSyncing,
      openCart,
      closeCart,
      toggleCart,
      refreshCart,
      addItem,
      setQuantity,
      removeItem,
      clearLocalCart,
      totalQuantity,
      subtotalGHS,
      subtotalLabel,
    }),
    [
      items,
      isOpen,
      isSyncing,
      openCart,
      closeCart,
      toggleCart,
      refreshCart,
      addItem,
      setQuantity,
      removeItem,
      clearLocalCart,
      totalQuantity,
      subtotalGHS,
      subtotalLabel,
    ],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
