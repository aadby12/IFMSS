/**
 * Canonical site origin for sitemaps, robots, and Open Graph.
 * Set `NEXT_PUBLIC_SITE_URL` in production (e.g. https://www.yourdomain.com).
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) return raw.replace(/\/$/, "");
  return "http://localhost:3000";
}
