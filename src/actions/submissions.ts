"use server";

import { recordAnalyticsEvent } from "@/lib/analytics/record-event";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import {
  contactSubmissionSchema,
  quoteSubmissionSchema,
  zodErrorsToFieldRecord,
} from "@/lib/validators/submissions";

export type SubmissionActionResult =
  | { ok: true }
  | {
      ok: false;
      formError?: string;
      fieldErrors?: Record<string, string>;
    };

export async function submitContactInquiry(
  input: unknown,
): Promise<SubmissionActionResult> {
  const parsed = contactSubmissionSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: zodErrorsToFieldRecord(parsed.error),
    };
  }

  const data = parsed.data;

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("inquiries").insert({
      name: data.name,
      email: data.email,
      organisation: data.organisation ?? null,
      message: data.message,
      status: "new",
    });

    if (error) {
      console.error("[IFMSS] inquiries insert:", error.message);
      return {
        ok: false,
        formError:
          "We could not save your message. Please try again in a moment.",
      };
    }

    await recordAnalyticsEvent("form_submission_contact");
    return { ok: true };
  } catch (e) {
    console.error("[IFMSS] submitContactInquiry:", e);
    return {
      ok: false,
      formError:
        "Something went wrong on our side. Please try again later or email us directly.",
    };
  }
}

export async function submitQuoteRequest(
  input: unknown,
): Promise<SubmissionActionResult> {
  const parsed = quoteSubmissionSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: zodErrorsToFieldRecord(parsed.error),
    };
  }

  const data = parsed.data;

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("quote_requests").insert({
      name: data.name,
      phone: data.phone,
      email: data.email,
      service_slug: data.service_slug,
      property_type: data.property_type,
      location: data.location,
      message: data.message,
      status: "new",
    });

    if (error) {
      console.error("[IFMSS] quote_requests insert:", error.message);
      return {
        ok: false,
        formError:
          "We could not save your request. Please try again in a moment.",
      };
    }

    await recordAnalyticsEvent("form_submission_quote");
    return { ok: true };
  } catch (e) {
    console.error("[IFMSS] submitQuoteRequest:", e);
    return {
      ok: false,
      formError:
        "Something went wrong on our side. Please try again later or call us directly.",
    };
  }
}
