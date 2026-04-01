"use client";

import {
  useCallback,
  useMemo,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { submitQuoteRequest } from "@/actions/submissions";
import { FormField } from "@/components/contact/FormField";
import { FormFormError } from "@/components/contact/FormFormError";
import { FormSubmitButton } from "@/components/contact/FormSubmitButton";
import { FormSuccessPanel } from "@/components/contact/FormSuccessPanel";
import { fieldClassName } from "@/components/contact/form-input-styles";
import { validateQuoteForm } from "@/lib/form-validation";
import {
  getServiceSelectOptions,
  propertyTypeOptions,
} from "@/lib/quote-form-options";

const initial = {
  name: "",
  phone: "",
  email: "",
  service: "",
  propertyType: "",
  location: "",
  message: "",
};

type QuoteKey = keyof typeof initial;

export function QuoteForm() {
  const serviceOptions = useMemo(() => getServiceSelectOptions(), []);
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const update =
    (key: QuoteKey) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      if (errors[key]) setErrors((err) => ({ ...err, [key]: "" }));
    };

  const blur = (key: QuoteKey) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    const next = validateQuoteForm(values);
    setErrors((e) => {
      const u = { ...e };
      const msg = next[key];
      if (msg) u[key] = msg;
      else delete u[key];
      return u;
    });
  };

  const handleSubmit = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const next = validateQuoteForm(values);
      setErrors(next);
      setTouched({
        name: true,
        phone: true,
        email: true,
        service: true,
        propertyType: true,
        location: true,
        message: true,
      });
      if (Object.keys(next).length > 0) return;

      setFormError(null);
      setSubmitting(true);
      try {
        const result = await submitQuoteRequest({
          name: values.name,
          phone: values.phone,
          email: values.email,
          service_slug: values.service,
          property_type: values.propertyType,
          location: values.location,
          message: values.message,
        });
        if (!result.ok) {
          if (result.fieldErrors) {
            const fe = { ...result.fieldErrors };
            if (fe.service_slug) {
              fe.service = fe.service_slug;
              delete fe.service_slug;
            }
            if (fe.property_type) {
              fe.propertyType = fe.property_type;
              delete fe.property_type;
            }
            setErrors((e) => ({ ...e, ...fe }));
          }
          if (result.formError) setFormError(result.formError);
          return;
        }
        setSuccess(true);
      } finally {
        setSubmitting(false);
      }
    },
    [values],
  );

  const reset = useCallback(() => {
    setValues(initial);
    setErrors({});
    setTouched({});
    setSuccess(false);
    setFormError(null);
  }, []);

  if (success) {
    return (
      <FormSuccessPanel
        title="Quote request received"
        body="Thank you. We have saved your request and will follow up with a practical next step."
        onReset={reset}
        resetLabel="Request another quote"
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      aria-label="Request a quote form"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="quote-name"
          label="Name"
          required
          error={touched.name ? errors.name : undefined}
        >
          <input
            id="quote-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update("name")}
            onBlur={blur("name")}
            aria-invalid={!!errors.name && touched.name}
            className={fieldClassName(!!errors.name && touched.name)}
          />
        </FormField>

        <FormField
          id="quote-phone"
          label="Phone"
          required
          error={touched.phone ? errors.phone : undefined}
        >
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={values.phone}
            onChange={update("phone")}
            onBlur={blur("phone")}
            aria-invalid={!!errors.phone && touched.phone}
            className={fieldClassName(!!errors.phone && touched.phone)}
          />
        </FormField>
      </div>

      <FormField
        id="quote-email"
        label="Email"
        required
        error={touched.email ? errors.email : undefined}
      >
        <input
          id="quote-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={values.email}
          onChange={update("email")}
          onBlur={blur("email")}
          aria-invalid={!!errors.email && touched.email}
          className={fieldClassName(!!errors.email && touched.email)}
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="quote-service"
          label="Service needed"
          required
          error={touched.service ? errors.service : undefined}
        >
          <select
            id="quote-service"
            name="service"
            value={values.service}
            onChange={update("service")}
            onBlur={blur("service")}
            aria-invalid={!!errors.service && touched.service}
            className={fieldClassName(!!errors.service && touched.service)}
          >
            {serviceOptions.map((o) => (
              <option key={o.value || "placeholder"} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="quote-property"
          label="Property type"
          required
          error={touched.propertyType ? errors.propertyType : undefined}
        >
          <select
            id="quote-property"
            name="propertyType"
            value={values.propertyType}
            onChange={update("propertyType")}
            onBlur={blur("propertyType")}
            aria-invalid={!!errors.propertyType && touched.propertyType}
            className={fieldClassName(
              !!errors.propertyType && touched.propertyType,
            )}
          >
            {propertyTypeOptions.map((o) => (
              <option key={o.value || "placeholder"} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        id="quote-location"
        label="Location"
        required
        hint="City, region, or site address"
        error={touched.location ? errors.location : undefined}
      >
        <input
          id="quote-location"
          name="location"
          type="text"
          autoComplete="address-level2"
          value={values.location}
          onChange={update("location")}
          onBlur={blur("location")}
          aria-invalid={!!errors.location && touched.location}
          className={fieldClassName(!!errors.location && touched.location)}
        />
      </FormField>

      <FormField
        id="quote-message"
        label="Message"
        required
        hint="Sites, approximate size, hours, and any deadlines"
        error={touched.message ? errors.message : undefined}
      >
        <textarea
          id="quote-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={update("message")}
          onBlur={blur("message")}
          aria-invalid={!!errors.message && touched.message}
          className={
            fieldClassName(!!errors.message && touched.message) +
            " min-h-[120px] resize-y"
          }
        />
      </FormField>

      {formError ? <FormFormError message={formError} /> : null}

      <p className="text-xs text-muted-foreground">
        Your details are stored securely and used only to prepare your quote.
      </p>

      <FormSubmitButton loading={submitting}>
        Request a quote
      </FormSubmitButton>
    </form>
  );
}
