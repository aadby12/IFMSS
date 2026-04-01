import { z } from "zod";

export const contactSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name looks too short.")
    .max(200, "Name is too long."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(320, "Email is too long."),
  organisation: z
    .string()
    .trim()
    .max(200, "Organisation name is too long.")
    .optional()
    .transform((v) => (v === "" ? null : v)),
  message: z
    .string()
    .trim()
    .min(10, "Please add a bit more detail (at least 10 characters).")
    .max(10000, "Message is too long."),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

const phoneDigits = (s: string) => (s.match(/\d/g) ?? []).length;

export const quoteSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name looks too short.")
    .max(200, "Name is too long."),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter a phone number.")
    .refine((v) => phoneDigits(v) >= 9, {
      message: "Enter a valid phone number (at least 9 digits).",
    })
    .max(40, "Phone number is too long."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(320, "Email is too long."),
  service_slug: z
    .string()
    .trim()
    .min(1, "Please select a service.")
    .max(120, "Invalid service."),
  property_type: z
    .string()
    .trim()
    .min(1, "Please select a property type.")
    .max(80, "Invalid property type."),
  location: z
    .string()
    .trim()
    .min(2, "Please enter a location.")
    .max(500, "Location is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please add a bit more detail (at least 10 characters).")
    .max(10000, "Message is too long."),
});

export type QuoteSubmissionInput = z.infer<typeof quoteSubmissionSchema>;

export function zodErrorsToFieldRecord(
  err: z.ZodError,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const path = issue.path[0];
    if (typeof path === "string" && !out[path]) {
      out[path] = issue.message;
    }
  }
  return out;
}
