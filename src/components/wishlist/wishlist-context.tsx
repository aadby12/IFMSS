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

const STORAGE_KEY = "ifmss_wishlist_slugs";

function readStored(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string");
  } catch {
    return [];
  }
}

type WishlistContextValue = {
  slugs: ReadonlySet<string>;
  /** Number of saved slugs on this device */
  count: number;
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<Set<string>>(new Set());

  useEffect(() => {
    setSlugs(new Set(readStored()));
  }, []);

  const persist = useCallback((next: Set<string>) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...next]),
      );
    } catch {
      /* ignore quota */
    }
  }, []);

  const toggle = useCallback(
    (slug: string) => {
      setSlugs((prev) => {
        const next = new Set(prev);
        if (next.has(slug)) next.delete(slug);
        else next.add(slug);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const has = useCallback(
    (slug: string) => slugs.has(slug),
    [slugs],
  );

  const count = slugs.size;

  const value = useMemo(
    () => ({
      slugs,
      count,
      has,
      toggle,
    }),
    [slugs, count, has, toggle],
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    return {
      slugs: new Set(),
      count: 0,
      has: () => false,
      toggle: () => {},
    };
  }
  return ctx;
}
