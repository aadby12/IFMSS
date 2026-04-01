"use client";

import { useCallback, useState, type FormEvent } from "react";
import { FormField } from "@/components/contact/FormField";
import { FormSubmitButton } from "@/components/contact/FormSubmitButton";
import { FormFormError } from "@/components/contact/FormFormError";
import { FormSuccessPanel } from "@/components/contact/FormSuccessPanel";
import { fieldClassName } from "@/components/contact/form-input-styles";
import { submitContactInquiry } from "@/actions/submissions";
import { validateContactForm } from "@/lib/form-validation";

const initial = {
  name: "",
  email: "",
  organisation: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const update =
    (key: keyof typeof initial) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      if (errors[key]) setErrors((e) => ({ ...e, [key]: "" }));
    };

  const blur = (key: "name" | "email" | "message") => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    const next = validateContactForm({
      name: values.name,
      email: values.email,
      message: values.message,
    });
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
      const next = validateContactForm({
        name: values.name,
        email: values.email,
        message: values.message,
      });
      setErrors(next);
      setTouched({
        name: true,
        email: true,
        message: true,
        organisation: true,
      });
      if (Object.keys(next).length > 0) return;

      setFormError(null);
      setSubmitting(true);
      try {
        const result = await submitContactInquiry({
          name: values.name,
          email: values.email,
          organisation: values.organisation,
          message: values.message,
        });
        if (!result.ok) {
          if (result.fieldErrors) {
            setErrors((e) => ({ ...e, ...result.fieldErrors }));
            setTouched({
              name: true,
              email: true,
              message: true,
              organisation: true,
            });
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
        title="Message received"
        body="Thank you. We have received your enquiry and will respond as soon as we can."
        onReset={reset}
        resetLabel="Send another message"
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      aria-label="Contact enquiry form"
      noValidate
    >
      <FormField
        id="contact-name"
        label="Name"
        required
        error={touched.name ? errors.name : undefined}
      >
        <input
          id="contact-name"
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
        id="contact-email"
        label="Email"
        required
        error={touched.email ? errors.email : undefined}
      >
        <input
          id="contact-email"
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

      <FormField
        id="contact-org"
        label="Organisation"
        hint="Optional"
      >
        <input
          id="contact-org"
          name="organisation"
          type="text"
          autoComplete="organization"
          value={values.organisation}
          onChange={update("organisation")}
          className={fieldClassName()}
        />
      </FormField>

      <FormField
        id="contact-message"
        label="How can we help?"
        required
        error={touched.message ? errors.message : undefined}
      >
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={update("message")}
          onBlur={blur("message")}
          aria-invalid={!!errors.message && touched.message}
          className={fieldClassName(!!errors.message && touched.message) + " resize-y min-h-[120px]"}
        />
      </FormField>

      {formError ? <FormFormError message={formError} /> : null}

      <p className="text-xs text-muted-foreground">
        Your details are stored securely and used only to respond to your
        enquiry.
      </p>

      <FormSubmitButton loading={submitting}>Send message</FormSubmitButton>
    </form>
  );
}
