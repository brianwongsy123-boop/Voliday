/** Tiny dependency-free validation helpers used by the form components. */
export type Rule = (value: string | string[] | boolean) => string | null;

export const required = (msg = "This field is required."): Rule => (v) =>
  (Array.isArray(v) ? v.length === 0 : v === false || String(v ?? "").trim() === "") ? msg : null;

export const email = (msg = "Enter a valid email address, like name@example.com."): Rule => (v) =>
  typeof v === "string" && v.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? msg : null;

export const minNumber = (min: number, msg?: string): Rule => (v) =>
  typeof v === "string" && v !== "" && Number(v) < min ? (msg ?? `Enter a number of at least ${min}.`) : null;

export const maxLength = (max: number): Rule => (v) =>
  typeof v === "string" && v.length > max ? `Keep this under ${max} characters.` : null;
