"use server";

import { analyticsEventTypeSchema } from "@/lib/analytics/event-types";
import { recordAnalyticsEvent } from "@/lib/analytics/record-event";
import { z } from "zod";

const publicEventMetaSchema = z
  .object({
    visitorToken: z.string().min(8).max(120).optional(),
    pagePath: z.string().min(1).max(256).optional(),
  })
  .optional();

/**
 * Called from the public site (client) for page views and quote CTA clicks.
 * Validated server-side; writes via service role.
 */
export async function trackPublicEvent(
  rawType: unknown,
  rawMeta?: unknown,
): Promise<{ ok: boolean }> {
  const parsed = analyticsEventTypeSchema.safeParse(rawType);
  if (!parsed.success) return { ok: false };
  const meta = publicEventMetaSchema.safeParse(rawMeta);
  if (!meta.success) return { ok: false };
  const t = parsed.data;
  if (t !== "page_visit" && t !== "quote_button_click") {
    return { ok: false };
  }
  await recordAnalyticsEvent(t, meta.data);
  return { ok: true };
}
