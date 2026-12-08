/**
 * THE ONE SWAPPABLE FORM SUBMISSION FUNCTION.
 *
 * Every form on the site calls `submitForm(formId, data)`. Right now it stores the
 * submission in the browser's localStorage and logs it to the console. To connect a
 * real backend, replace the body of `submitForm`, for example:
 *
 *   // Formspree / Getform / Basin
 *   const res = await fetch("https://formspree.io/f/XXXX", { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ formId, ...data }) });
 *   if (!res.ok) return { ok: false, error: "Something went wrong. Please try again." };
 *
 *   // Your own Next.js route handler (app/api/enquiry/route.ts)
 *   await fetch("/api/enquiry", { method: "POST", body: JSON.stringify({ formId, data }) });
 *
 * No payment or donation data is ever collected.
 */
export type FormId =
  | "programme-enquiry"
  | "interest-list"
  | "skills-match"
  | "school-enquiry"
  | "community-partner"
  | "company-partner"
  | "contact"
  | "newsletter";

export type FormData = Record<string, string | string[] | boolean>;
export type SubmitResult = { ok: true; reference: string } | { ok: false; error: string };

const STORAGE_KEY = "voliday:submissions";

export async function submitForm(formId: FormId, data: FormData): Promise<SubmitResult> {
  const reference = `VOL-${Date.now().toString(36).toUpperCase()}`;
  const entry = { formId, reference, submittedAt: new Date().toISOString(), data };
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    existing.push(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Storage unavailable (private mode). Still treat as success for the demo.
  }
  console.info("[Voliday] form submission (stored locally, not sent):", entry);
  await new Promise((r) => setTimeout(r, 400));
  return { ok: true, reference };
}
