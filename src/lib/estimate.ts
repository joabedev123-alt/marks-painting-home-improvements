/** Shared between the form and the server action. */
export const estimateFields = ["name", "phone", "email", "zip", "service", "description"] as const;
export type EstimateField = (typeof estimateFields)[number];
export type EstimateValues = Record<EstimateField, string>;
export type EstimateErrors = Partial<Record<EstimateField, string>>;

export type EstimateState = {
  status: "idle" | "invalid" | "success" | "failed";
  errors: EstimateErrors;
  values: EstimateValues;
  message?: string;
};

export const OTHER_SERVICE = "other";

export const emptyValues: EstimateValues = {
  name: "",
  phone: "",
  email: "",
  zip: "",
  service: "",
  description: "",
};

export const maxLength: Record<EstimateField, number> = {
  name: 100,
  phone: 30,
  email: 160,
  zip: 10,
  service: 60,
  description: 3000,
};

export function readValues(data: FormData): EstimateValues {
  const values = { ...emptyValues };
  for (const field of estimateFields) {
    const raw = data.get(field);
    values[field] = typeof raw === "string" ? raw.trim() : "";
  }
  return values;
}

export function validateEstimate(v: EstimateValues, serviceSlugs: string[]): EstimateErrors {
  const errors: EstimateErrors = {};

  if (v.name.length < 2) errors.name = "Enter your name.";

  if (!v.phone && !v.email) {
    errors.phone = "Enter a phone number or an email address.";
    errors.email = "Enter an email address or a phone number.";
  }
  if (v.phone) {
    const digits = v.phone.replace(/\D/g, "");
    if (!/^[\d\s().+-]+$/.test(v.phone) || digits.length < 10 || digits.length > 15) {
      errors.phone = "Enter a 10-digit phone number, such as (203) 555-0123.";
    }
  }
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) {
    errors.email = "Enter a valid email address, such as name@example.com.";
  }

  if (!/^\d{5}(-\d{4})?$/.test(v.zip)) errors.zip = "Enter a 5-digit ZIP code.";

  if (!v.service || ![...serviceSlugs, OTHER_SERVICE].includes(v.service)) {
    errors.service = "Select a type of service.";
  }

  if (v.description.length < 10) errors.description = "Describe your project in at least 10 characters.";

  for (const field of estimateFields) {
    if (v[field].length > maxLength[field]) errors[field] = `Keep this under ${maxLength[field]} characters.`;
  }

  return errors;
}
