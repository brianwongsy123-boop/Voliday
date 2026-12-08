"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { submitForm, type FormId, type FormData as Data } from "@/lib/submit";
import { email as emailRule, minNumber, required, maxLength, type Rule } from "@/lib/validate";

export type Option = { value: string; label: string };

export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "email" | "number" | "tel" | "date" | "month" | "textarea" | "select" | "checkboxes" | "radio" | "consent";
  required?: boolean;
  options?: Option[];
  placeholder?: string;
  hint?: string;
  min?: number;
  /** Half width on larger screens */
  half?: boolean;
  autoComplete?: string;
  defaultValue?: string | string[];
};

function rulesFor(f: FieldDef): Rule[] {
  const r: Rule[] = [];
  if (f.required) r.push(required(f.type === "consent" ? "Please confirm to continue." : f.type === "checkboxes" ? "Choose at least one option." : undefined));
  if (f.type === "email") r.push(emailRule());
  if (f.type === "number" && f.min !== undefined) r.push(minNumber(f.min));
  if (f.type === "textarea") r.push(maxLength(3000));
  if (f.type === "text") r.push(maxLength(200));
  return r;
}

function initialValues(fields: FieldDef[]): Data {
  return Object.fromEntries(fields.map((f) => [f.name, f.defaultValue ?? (f.type === "checkboxes" ? [] : f.type === "consent" ? false : "")]));
}

export function Form({
  formId,
  fields,
  submitLabel = "Send enquiry",
  successTitle = "Thank you, we've received your enquiry",
  successBody = "A member of our team will reply within three working days.",
  hidden,
  compact = false,
}: {
  formId: FormId;
  fields: FieldDef[];
  submitLabel?: string;
  successTitle?: string;
  successBody?: string;
  /** Extra values sent with the form (e.g. programme slug) */
  hidden?: Record<string, string>;
  compact?: boolean;
}) {
  const uid = useId();
  const [values, setValues] = useState<Data>(() => initialValues(fields));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [reference, setReference] = useState("");
  const [serverError, setServerError] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const validateField = (f: FieldDef, v: Data[string]) => {
    for (const rule of rulesFor(f)) {
      const msg = rule(v);
      if (msg) return msg;
    }
    return "";
  };

  const set = (f: FieldDef, v: Data[string]) => {
    setValues((s) => ({ ...s, [f.name]: v }));
    if (errors[f.name]) setErrors((e) => ({ ...e, [f.name]: validateField(f, v) }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    for (const f of fields) {
      const msg = validateField(f, values[f.name]);
      if (msg) next[f.name] = msg;
    }
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("submitting");
    const res = await submitForm(formId, { ...values, ...(hidden ?? {}) });
    if (res.ok) {
      setReference(res.reference);
      setStatus("success");
      requestAnimationFrame(() => successRef.current?.focus());
    } else {
      setServerError(res.error);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="rounded-[var(--radius-card)] bg-forest-100 p-6 text-forest-950 sm:p-8 focus:outline-none">
        <svg viewBox="0 0 40 40" className="mb-4 h-10 w-10 text-forest-700" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="currentColor" /><path d="m12 20.5 5.5 5.5L28.5 15" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <p className="font-serif text-2xl text-forest-900">{successTitle}</p>
        <p className="mt-2 leading-relaxed">{successBody}</p>
        <p className="mt-4 text-sm text-muted">Reference: <span className="font-mono">{reference}</span></p>
        <p className="mt-2 text-xs text-muted">Preview note: forms on this site are not yet connected to a server. Your submission was saved in this browser only.</p>
        <button type="button" className="btn-ghost mt-6" onClick={() => { setValues(initialValues(fields)); setStatus("idle"); }}>
          Send another
        </button>
      </div>
    );
  }

  const errorList = fields.filter((f) => errors[f.name]);

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-0" aria-describedby={`${uid}-req`}>
      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="mb-6 rounded-lg border-l-4 border-terracotta-600 bg-terracotta-100 p-4 focus:outline-none">
          <p className="font-semibold text-terracotta-700">Please check {errorList.length === 1 ? "1 field" : `${errorList.length} fields`}:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {errorList.map((f) => (
              <li key={f.name}>
                <a href={`#${uid}-${f.name}`} className="underline underline-offset-2">{f.label}</a>: {errors[f.name]}
              </li>
            ))}
          </ul>
        </div>
      )}
      <p id={`${uid}-req`} className="mb-5 text-sm text-muted">Fields marked <span aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.</p>
      <div className={`grid gap-x-5 ${compact ? "gap-y-4" : "gap-y-5"} sm:grid-cols-2`}>
        {fields.map((f) => (
          <FieldControl key={f.name} f={f} id={`${uid}-${f.name}`} value={values[f.name]} error={errors[f.name]} onChange={(v) => set(f, v)} onBlur={() => errors[f.name] !== undefined && setErrors((e) => ({ ...e, [f.name]: validateField(f, values[f.name]) }))} />
        ))}
      </div>
      {status === "error" && <p role="alert" className="field-error mt-4">{serverError}</p>}
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn-accent" disabled={status === "submitting"} aria-disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : submitLabel}
        </button>
        <p className="text-xs text-muted">No payment is taken. We&apos;ll reply by email.</p>
      </div>
    </form>
  );
}

function FieldControl({ f, id, value, error, onChange, onBlur }: { f: FieldDef; id: string; value: Data[string]; error?: string; onChange: (v: Data[string]) => void; onBlur: () => void }) {
  const describedBy = [f.hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  const wrap = f.half ? "" : "sm:col-span-2";
  const req = f.required ? <span aria-hidden="true" className="text-terracotta-600"> *</span> : null;
  const common = { id, name: f.name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, "aria-required": f.required || undefined, onBlur };
  const hint = f.hint && <p id={`${id}-hint`} className="field-hint">{f.hint}</p>;
  const err = error && <p id={`${id}-err`} className="field-error">{error}</p>;

  if (f.type === "checkboxes" || f.type === "radio") {
    const arr = Array.isArray(value) ? value : [];
    return (
      <fieldset className={wrap} aria-describedby={describedBy} id={id} tabIndex={-1}>
        <legend className="field-label">{f.label}{req}</legend>
        {hint}
        <div className="mt-2 flex flex-wrap gap-2">
          {f.options!.map((o) => {
            const checked = f.type === "radio" ? value === o.value : arr.includes(o.value);
            return (
              <label key={o.value} className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 py-2 text-sm ring-1 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta-600 ${checked ? "bg-forest-900 text-sand-50 ring-forest-900" : "bg-white text-charcoal ring-sand-400 hover:ring-forest-700"}`}>
                <input
                  type={f.type === "radio" ? "radio" : "checkbox"}
                  name={f.name}
                  value={o.value}
                  checked={checked}
                  onChange={(e) => (f.type === "radio" ? onChange(o.value) : onChange(e.target.checked ? [...arr, o.value] : arr.filter((x) => x !== o.value)))}
                  className="sr-only"
                />
                {o.label}
              </label>
            );
          })}
        </div>
        {err}
      </fieldset>
    );
  }

  if (f.type === "consent") {
    return (
      <div className={wrap}>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" {...common} checked={value === true} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-forest-900" />
          <span>{f.label}{req}</span>
        </label>
        {hint}
        {err}
      </div>
    );
  }

  return (
    <div className={wrap}>
      <label htmlFor={id} className="field-label">{f.label}{req}</label>
      {f.type === "textarea" ? (
        <textarea {...common} rows={5} className="field-input" placeholder={f.placeholder} value={String(value)} onChange={(e) => onChange(e.target.value)} />
      ) : f.type === "select" ? (
        <select {...common} className="field-input" value={String(value)} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select…</option>
          {f.options!.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : (
        <input {...common} type={f.type} min={f.min} inputMode={f.type === "number" ? "numeric" : undefined} autoComplete={f.autoComplete} className="field-input" placeholder={f.placeholder} value={String(value)} onChange={(e) => onChange(e.target.value)} />
      )}
      {hint}
      {err}
    </div>
  );
}
