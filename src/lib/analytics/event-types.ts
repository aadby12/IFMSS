import { z } from "zod";

export const analyticsEventTypes = [
  "page_visit",
  "quote_button_click",
  "form_submission_contact",
  "form_submission_quote",
  "add_to_cart",
  "begin_checkout",
  "order_placed",
] as const;

export type AnalyticsEventType = (typeof analyticsEventTypes)[number];

export const analyticsEventTypeSchema = z.enum(analyticsEventTypes);
