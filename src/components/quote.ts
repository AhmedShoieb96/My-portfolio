import { FORM as F, SITE, type Lang } from "@/content";

export type Quote = { services: number[]; budget: number; time: number; notes: string; name: string; phone: string; company: string };
export const EMPTY: Quote = { services: [], budget: -1, time: -1, notes: "", name: "", phone: "", company: "" };

/** Accepts Arabic-Indic digits, which Arabic phone keyboards type. */
export const digits = (s: string) => s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660)).replace(/[^\d+]/g, "");
export const phoneOk = (s: string) => /^\+?\d{8,15}$/.test(digits(s));

export function message(q: Quote, l: Lang) {
  const line = (t: string, v?: string) => (v?.trim() ? `*${t}:* ${v.trim()}` : "");
  return [
    `*${F.msgHead[l]}*`,
    [line(F.mName[l], q.name), line(F.mPhone[l], digits(q.phone)), line(F.mCompany[l], q.company)].filter(Boolean).join("\n"),
    q.services.length ? `*${F.mServices[l]}:*\n` + q.services.map((i) => `- ${F.services[i][l]}`).join("\n") : "",
    [line(F.mBudget[l], F.budgets[q.budget]?.[l]), line(F.mTime[l], F.times[q.time]?.[l])].filter(Boolean).join("\n"),
    q.notes.trim() ? `*${F.mNotes[l]}:*\n${q.notes.trim()}` : "",
  ].filter(Boolean).join("\n\n");
}
export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
