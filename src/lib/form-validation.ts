const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  const v = value.trim();
  if (!v) return false;
  return EMAIL_RE.test(v);
}

/** Digits only count — tolerant of spaces and common separators */
export function countPhoneDigits(value: string): number {
  return (value.match(/\d/g) ?? []).length;
}

export function validateContactForm(values: {
  name: string;
  email: string;
  message: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = values.name.trim();
  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Name looks too short.";

  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!isValidEmail(values.email))
    errors.email = "Enter a valid email address.";

  const msg = values.message.trim();
  if (!msg) errors.message = "Please tell us how we can help.";
  else if (msg.length < 10)
    errors.message = "Please add a bit more detail (at least 10 characters).";

  return errors;
}

export function validateQuoteForm(values: {
  name: string;
  phone: string;
  email: string;
  service: string;
  propertyType: string;
  location: string;
  message: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  const name = values.name.trim();
  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Name looks too short.";

  if (!values.phone.trim()) errors.phone = "Please enter a phone number.";
  else if (countPhoneDigits(values.phone) < 9)
    errors.phone = "Enter a valid phone number (at least 9 digits).";

  if (!values.email.trim()) errors.email = "Please enter your email.";
  else if (!isValidEmail(values.email))
    errors.email = "Enter a valid email address.";

  if (!values.service) errors.service = "Please select a service.";
  if (!values.propertyType)
    errors.propertyType = "Please select a property type.";

  const loc = values.location.trim();
  if (!loc) errors.location = "Please enter a location.";
  else if (loc.length < 2) errors.location = "Location looks too short.";

  const msg = values.message.trim();
  if (!msg) errors.message = "Please add a message or requirements.";
  else if (msg.length < 10)
    errors.message = "Please add a bit more detail (at least 10 characters).";

  return errors;
}
