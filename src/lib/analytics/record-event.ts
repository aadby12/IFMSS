import "server-only";

import { getSupabaseAdmin } from "@/lib/supabase/admin";
import type { AnalyticsEventType } from "@/lib/analytics/event-types";

/** Persists an analytics row (service role). Swallows errors so UX is never blocked. */
export async function recordAnalyticsEvent(
  eventType: AnalyticsEventType,
  meta?: {
    visitorToken?: string;
    pagePath?: string;
  },
) {
  try {
    const supabase = getSupabaseAdmin();
    const payload = {
      event_type: eventType,
      visitor_token: meta?.visitorToken ?? null,
      page_path: meta?.pagePath ?? null,
    };
    const { error } = await supabase.from("analytics_events").insert(payload);
    if (error) {
      const missingColumn =
        error.message.includes("visitor_token") || error.message.includes("page_path");
      if (missingColumn) {
        // Backward compatibility while older DBs are still missing migration 007.
        const { error: fallbackError } = await supabase.from("analytics_events").insert({
          event_type: eventType,
        });
        if (!fallbackError) return;
        console.error("[analytics] fallback insert:", fallbackError.message);
        return;
      }
      console.error("[analytics] insert:", error.message);
    }
  } catch (e) {
    console.error("[analytics] recordAnalyticsEvent:", e);
  }
}
