"use client";

const KEY = "ifmss_visitor_token";

function fallbackToken(): string {
  return `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

export function getOrCreateVisitorToken(): string {
  if (typeof window === "undefined") return fallbackToken();
  try {
    const existing = window.localStorage.getItem(KEY);
    if (existing && existing.trim()) return existing;
    const generated =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : fallbackToken();
    window.localStorage.setItem(KEY, generated);
    return generated;
  } catch {
    return fallbackToken();
  }
}
