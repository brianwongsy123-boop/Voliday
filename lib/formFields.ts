import type { FieldDef, Option } from "@/components/Form";
import { sdgs } from "@/content/sdgs";
import { COUNTRIES, activeSdgs } from "./content";
import type { CountryCode } from "@/content/types";

export const sdgOptions: Option[] = activeSdgs().map((n) => ({ value: String(n), label: `${n} · ${sdgs.find((s) => s.number === n)!.name}` }));
export const countryOptions: Option[] = (Object.keys(COUNTRIES) as CountryCode[]).map((c) => ({ value: c, label: COUNTRIES[c] }));

export const nameField: FieldDef = { name: "name", label: "Full name", type: "text", required: true, half: true, autoComplete: "name" };
export const emailField: FieldDef = { name: "email", label: "Email", type: "email", required: true, half: true, autoComplete: "email" };
export const phoneField: FieldDef = { name: "phone", label: "Phone (optional)", type: "tel", half: true, autoComplete: "tel" };
export const consentField: FieldDef = {
  name: "consent",
  label: "I agree that Voliday may use these details to reply to my enquiry, as described in the Privacy Policy.",
  type: "consent",
  required: true,
};
