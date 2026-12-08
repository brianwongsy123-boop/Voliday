"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export type QuizProgramme = {
  slug: string; title: string; track: string; trackLabel: string; region: string; country: string; durationLabel: string; durationDays: number; price: string;
  sdgs: number[]; groupTypes: string[]; skills: string[]; months: number[]; status: string;
};

type Answers = { who?: string; skills: string[]; time?: string; causes: string[]; month?: string };

const CAUSES: { id: string; label: string; sdgs: number[] }[] = [
  { id: "water", label: "Clean water", sdgs: [6] },
  { id: "education", label: "Education", sdgs: [4] },
  { id: "climate", label: "Climate & nature", sdgs: [13, 14, 15] },
  { id: "livelihoods", label: "Fair income & livelihoods", sdgs: [1, 8] },
  { id: "food", label: "Food & farming", sdgs: [2] },
  { id: "energy", label: "Clean energy", sdgs: [7] },
  { id: "gender", label: "Women-led enterprise", sdgs: [5] },
  { id: "housing", label: "Safe housing", sdgs: [11] },
];

const SKILL_GROUPS: { id: string; label: string; match: string[] }[] = [
  { id: "engineering", label: "Engineering", match: ["Civil engineering", "Water engineering", "Electrical engineering", "Renewable energy", "Surveying"] },
  { id: "built", label: "Architecture & planning", match: ["Architecture", "Urban planning", "Civil engineering"] },
  { id: "finance", label: "Accounting & business", match: ["Accounting", "Finance", "Business strategy"] },
  { id: "creative", label: "Marketing, design & media", match: ["Marketing", "Graphic design", "Photography", "Copywriting"] },
  { id: "teaching", label: "Training & facilitation", match: ["Training and facilitation", "Project management"] },
  { id: "none", label: "No specialist skills", match: ["No specialist skills needed", "Environmental science"] },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function score(p: QuizProgramme, a: Answers) {
  let s = 0;
  const reasons: string[] = [];
  if (a.who) {
    if (p.groupTypes.includes(a.who)) { s += 4; reasons.push("suits your group"); } else s -= 6;
  }
  if (a.skills.length) {
    const wanted = SKILL_GROUPS.filter((g) => a.skills.includes(g.id)).flatMap((g) => g.match);
    if (p.skills.some((k) => wanted.includes(k))) { s += 3; reasons.push("uses your skills"); }
    else if (p.track === "skills") s -= 3;
  }
  if (a.time) {
    const ok = a.time === "weekend" ? p.durationDays <= 3 : a.time === "week" ? p.durationDays <= 7 : p.durationDays >= 6;
    if (ok) { s += 3; reasons.push("fits your time"); } else s -= 2;
  }
  const causeSdgs = CAUSES.filter((c) => a.causes.includes(c.id)).flatMap((c) => c.sdgs);
  const overlap = p.sdgs.filter((n) => causeSdgs.includes(n)).length;
  if (overlap) { s += overlap * 2; reasons.push("matches causes you care about"); }
  if (a.month && a.month !== "any") {
    if (p.months.includes(Number(a.month))) { s += 1; reasons.push(`runs in ${MONTHS[Number(a.month) - 1]}`); } else s -= 1;
  }
  if (p.status === "coming-soon") s -= 0.5;
  return { s, reasons };
}

export function TripQuiz({ programmes }: { programmes: QuizProgramme[] }) {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>({ skills: [], causes: [] });
  const headingRef = useRef<HTMLHeadingElement>(null);

  const go = (n: number) => { setStep(n); requestAnimationFrame(() => headingRef.current?.focus()); };
  const toggle = (key: "skills" | "causes", id: string) => setA((s) => ({ ...s, [key]: s[key].includes(id) ? s[key].filter((x) => x !== id) : [...s[key], id] }));

  const questions = [
    { title: "Who's going?", hint: "Choose one.", type: "single" as const, key: "who" as const, options: [["solo", "Just me"], ["friends", "Me and friends"], ["school", "A school group"], ["university", "A university group"], ["company", "A company team"]] },
    { title: "What skills could you bring?", hint: "Choose any that apply.", type: "multi" as const, key: "skills" as const, options: SKILL_GROUPS.map((g) => [g.id, g.label]) },
    { title: "How much time do you have?", hint: "Choose one.", type: "single" as const, key: "time" as const, options: [["weekend", "A weekend"], ["week", "Up to a week"], ["longer", "A week or more"]] },
    { title: "Which causes matter most to you?", hint: "Choose any that apply.", type: "multi" as const, key: "causes" as const, options: CAUSES.map((c) => [c.id, c.label]) },
    { title: "When would you like to go?", hint: "Choose one.", type: "single" as const, key: "month" as const, options: [["any", "I'm flexible"], ...MONTHS.map((m, i) => [String(i + 1), m])] },
  ];

  const total = questions.length;
  if (step >= total) {
    const ranked = programmes.map((p) => ({ p, ...score(p, a) })).sort((x, y) => y.s - x.s).slice(0, 3);
    return (
      <div>
        <h2 ref={headingRef} tabIndex={-1} className="text-3xl focus:outline-none sm:text-4xl">Your best matches</h2>
        <p className="mt-2 text-muted">Based on your answers. All programmes are samples.</p>
        <ol className="mt-8 grid gap-5">
          {ranked.map(({ p, reasons }, i) => (
            <li key={p.slug} className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
              <span className="font-serif text-5xl leading-none text-terracotta-500">{i + 1}</span>
              <div className="flex-1">
                <p className="text-sm text-muted">{p.trackLabel} · {p.region}, {p.country}{p.status === "coming-soon" ? " · Coming soon" : ""}</p>
                <h3 className="mt-1 text-xl"><Link href={`/programmes/${p.slug}`} className="hover:underline">{p.title}</Link></h3>
                <p className="mt-1 text-sm">{p.durationLabel} · {p.price}</p>
                {reasons.length > 0 && <p className="mt-2 text-sm text-forest-700">Why: {Array.from(new Set(reasons)).join(", ")}.</p>}
              </div>
              <Link href={`/programmes/${p.slug}`} className="btn-primary shrink-0">View</Link>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn-ghost" onClick={() => { setA({ skills: [], causes: [] }); go(0); }}>Start again</button>
          <Link href="/programmes" className="btn-ghost">Browse all programmes</Link>
          <Link href="/contact" className="btn-ghost">Ask us instead</Link>
        </div>
      </div>
    );
  }

  const q = questions[step];
  const value = a[q.key];
  const answered = q.type === "single" ? Boolean(value) : true;

  return (
    <div>
      <div className="mb-8">
        <p className="text-sm font-medium text-muted">Question {step + 1} of {total}</p>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand-300" aria-hidden="true">
          <div className="h-full rounded-full bg-terracotta-600 transition-all" style={{ width: `${((step + 1) / total) * 100}%` }} />
        </div>
      </div>
      <fieldset>
        <legend className="w-full">
          <h2 ref={headingRef} tabIndex={-1} className="text-3xl focus:outline-none sm:text-4xl">{q.title}</h2>
          <span className="mt-2 block text-muted">{q.hint}</span>
        </legend>
        <div className="mt-6 flex flex-wrap gap-3">
          {q.options.map(([id, label]) => {
            const checked = q.type === "single" ? value === id : (value as string[]).includes(id);
            return (
              <label key={id} className={`inline-flex min-h-12 cursor-pointer items-center rounded-full px-5 py-2.5 font-medium ring-1 transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta-600 ${checked ? "bg-forest-900 text-sand-50 ring-forest-900" : "bg-sand-50 ring-sand-400 hover:ring-forest-700"}`}>
                <input
                  type={q.type === "single" ? "radio" : "checkbox"}
                  name={q.key}
                  value={id}
                  checked={checked}
                  onChange={() => (q.type === "single" ? setA((s) => ({ ...s, [q.key]: id })) : toggle(q.key as "skills" | "causes", id))}
                  className="sr-only"
                />
                {label}
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-10 flex items-center gap-3">
        {step > 0 && <button type="button" className="btn-ghost" onClick={() => go(step - 1)}>Back</button>}
        <button type="button" className="btn-accent" disabled={!answered} onClick={() => go(step + 1)} aria-disabled={!answered}>
          {step === total - 1 ? "See my matches" : "Next"}
        </button>
        {q.type === "multi" && (value as string[]).length === 0 && <button type="button" className="text-sm font-medium text-muted underline underline-offset-4" onClick={() => go(step + 1)}>Skip</button>}
      </div>
    </div>
  );
}
