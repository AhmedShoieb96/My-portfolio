"use client";

import { useRef, useState } from "react";
import { FORM as F, UI, type Lang, type Text } from "@/content";
import { signal } from "./signal";
import { EMPTY, message, phoneOk, waLink, type Quote } from "./quote";

const STEPS = [F.step1, F.step2, F.step3];

export default function QuoteForm({ lang }: { lang: Lang }) {
  const [q, setQ] = useState<Quote>(EMPTY);
  const [step, setStep] = useState(0);
  const [err, setErr] = useState<{ on: string; t: Text } | null>(null);
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const put = (p: Partial<Quote>) => { setQ({ ...q, ...p }); setErr(null); };
  const text = message(q, lang);
  const link = waLink(text);

  const move = (n: number) => {
    setErr(null);
    setStep(n);
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("legend")?.focus());
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 0 && !q.services.length) return setErr({ on: "services", t: F.errService });
    if (step < 2) return move(step + 1);
    const bad = !q.name.trim() ? { on: "q-name", t: F.errName } : !phoneOk(q.phone) ? { on: "q-phone", t: F.errPhone } : null;
    if (bad) { setErr(bad); document.getElementById(bad.on)?.focus(); return; }
    signal("Lead", "WhatsApp");
    setDone(true);
    // Some in-app browsers (Facebook, Instagram) block new tabs, so fall back to this one.
    const tab = window.open(link, "_blank");
    if (tab) tab.opener = null;
    else location.assign(link);
  };
  const pick = (name: string, title: Text, all: Text[], val: number, set: (i: number) => void) => (
    <fieldset className="sub">
      <legend>{title[lang]}</legend>
      <div className="chips">{all.map((o, i) => <label key={o.en}><input type="radio" name={name} checked={val === i} onChange={() => set(i)} /><span>{o[lang]}</span></label>)}</div>
    </fieldset>
  );
  const error = (on: string) => err?.on === on && <p className="err" id={on + "-err"} role="alert">{err.t[lang]}</p>;

  return (
    <div className="quote-grid">
      {done ? (
        <div className="done" role="status">
          <h3>{F.doneT[lang]}</h3>
          <p>{F.doneD[lang]}</p>
          <a className="btn wa" href={link} target="_blank" rel="noopener noreferrer">{F.open[lang]}</a>
          <button type="button" className="btn ghost" onClick={() => { setQ(EMPTY); setDone(false); setStep(0); }}>{F.again[lang]}</button>
        </div>
      ) : (
        <form ref={form} onSubmit={submit} noValidate>
          <ol className="bar">{STEPS.map((s, i) => <li key={s.en} data-on={i <= step} aria-current={i === step ? "step" : undefined}>{s[lang]}</li>)}</ol>
          {step === 0 && (
            <fieldset aria-describedby="services-err">
              <legend tabIndex={-1}>{F.step1[lang]}</legend>
              <div className="chips">{F.services.map((s, i) => (
                <label key={s.en}><input type="checkbox" checked={q.services.includes(i)} onChange={(e) => put({ services: e.target.checked ? [...q.services, i].sort((a, b) => a - b) : q.services.filter((x) => x !== i) })} /><span>{s[lang]}</span></label>
              ))}</div>
              {error("services")}
            </fieldset>
          )}
          {step === 1 && (
            <fieldset>
              <legend tabIndex={-1}>{F.step2[lang]}</legend>
              {pick("budget", F.budgetQ, F.budgets, q.budget, (budget) => put({ budget }))}
              {pick("time", F.timeQ, F.times, q.time, (time) => put({ time }))}
              <label className="field-l" htmlFor="q-notes">{F.notes[lang]}</label>
              <textarea id="q-notes" rows={4} maxLength={1200} placeholder={F.notesPh[lang]} value={q.notes} onChange={(e) => put({ notes: e.target.value })} />
            </fieldset>
          )}
          {step === 2 && (
            <fieldset>
              <legend tabIndex={-1}>{F.step3[lang]}</legend>
              <label className="field-l" htmlFor="q-name">{F.name[lang]}</label>
              <input id="q-name" autoComplete="name" maxLength={80} value={q.name} onChange={(e) => put({ name: e.target.value })} aria-invalid={err?.on === "q-name"} aria-describedby="q-name-err" />
              {error("q-name")}
              <label className="field-l" htmlFor="q-phone">{F.phone[lang]}</label>
              <input id="q-phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" maxLength={24} value={q.phone} onChange={(e) => put({ phone: e.target.value })} aria-invalid={err?.on === "q-phone"} aria-describedby="q-phone-err" />
              {error("q-phone")}
              <label className="field-l" htmlFor="q-company">{F.company[lang]}</label>
              <input id="q-company" autoComplete="organization" maxLength={80} value={q.company} onChange={(e) => put({ company: e.target.value })} />
            </fieldset>
          )}
          <div className="acts">
            {step > 0 && <button type="button" className="btn ghost" onClick={() => move(step - 1)}>{F.back[lang]}</button>}
            <button type="submit" className={"btn" + (step === 2 ? " wa" : "")}>{step === 2 ? F.send[lang] : F.next[lang]}</button>
          </div>
        </form>
      )}
      <div className="phone wa-view" aria-hidden="true">
        <div className="wa-top"><b>{UI.name[lang]}</b><span>{F.preview[lang]}</span></div>
        <div className="wa-body">
          <p>{text.split("\n").map((l, i) => <span key={i}>{l.split("*").map((s, k) => (k % 2 ? <b key={k}>{s}</b> : s))}{"\n"}</span>)}</p>
        </div>
      </div>
    </div>
  );
}
