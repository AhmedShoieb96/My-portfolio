"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { GROW, UI, type DemoId, type Lang, type Text } from "@/content";
import { getServerSignals, getSignals, signal, subscribe } from "./signal";

const T = (ar: string, en: string): Text => ({ ar, en });

function Buying({ lang }: { lang: Lang }) {
  const [v, set] = useState({ budget: 500, cpm: 40, ctr: 1.5, conv: 5 });
  const rows = [
    { k: "budget", t: T("الميزانية في اليوم (جنيه)", "Daily budget (EGP)"), min: 100, max: 5000, step: 100 },
    { k: "cpm", t: T("تكلفة ألف ظهور (جنيه)", "Cost per 1,000 views (EGP)"), min: 10, max: 200, step: 5 },
    { k: "ctr", t: T("نسبة الضغط %", "Click rate %"), min: 0.5, max: 6, step: 0.1 },
    { k: "conv", t: T("نسبة اللي بيطلبوا %", "Share who order %"), min: 1, max: 20, step: 1 },
  ] as const;
  const views = (v.budget / v.cpm) * 1000 * 30;
  const clicks = (views * v.ctr) / 100;
  const leads = (clicks * v.conv) / 100;
  const f = (n: number) => Math.round(n).toLocaleString("en-US");
  const out = [[T("ظهور", "Views"), views, 100], [T("ضغطة", "Clicks"), clicks, 62], [T("طلب", "Orders"), leads, 34]] as const;
  return (
    <div className="calc">
      <div className="sliders">
        {rows.map((r) => (
          <label key={r.k} htmlFor={"c-" + r.k}>
            <span>{r.t[lang]}<b>{v[r.k].toLocaleString("en-US")}</b></span>
            <input id={"c-" + r.k} type="range" min={r.min} max={r.max} step={r.step} value={v[r.k]} onChange={(e) => set({ ...v, [r.k]: +e.target.value })} />
          </label>
        ))}
      </div>
      <div className="funnel" aria-live="polite">
        {out.map(([t, n, w]) => <div key={t.en} style={{ width: w + "%" }}><b>{f(n)}</b><span>{t[lang]}</span></div>)}
        <p>{lang === "ar" ? "تكلفة الطلب الواحد: " : "Cost per order: "}<b>{f((v.budget * 30) / leads)}</b> {lang === "ar" ? "جنيه" : "EGP"}</p>
      </div>
      <small>{lang === "ar" ? "حسبة لمدة 30 يوم على الأرقام اللي تختارها، مش وعد بنتيجة." : "A 30-day estimate from the figures you choose, not a promised result."}</small>
    </div>
  );
}

function Social({ lang }: { lang: Lang }) {
  const days = [
    [T("السبت", "Sat"), T("ريلز", "Reel"), T("نعرّف الناس بيك", "Get discovered"), 3], [T("الأحد", "Sun"), T("ستوري", "Story"), T("سؤال وتصويت", "Question and poll"), 1],
    [T("الاتنين", "Mon"), T("كاروسيل", "Carousel"), T("نشرح الخدمة", "Explain the service"), 2], [T("التلات", "Tue"), T("ستوري", "Story"), T("من ورا الكواليس", "Behind the scenes"), 1],
    [T("الأربع", "Wed"), T("ريلز", "Reel"), T("رأي عميل", "Customer story"), 3], [T("الخميس", "Thu"), T("بوست عرض", "Offer post"), T("نبيع", "Sell"), 2], [T("الجمعة", "Fri"), T("لايف", "Live"), T("نرد على الأسئلة", "Answer questions"), 2],
  ] as const;
  const [on, setOn] = useState(0);
  return (
    <div className="week">
      <div className="days">
        {days.map(([d, k, , h], i) => (
          <button key={d.en} type="button" aria-pressed={on === i} onClick={() => setOn(i)} onPointerEnter={() => setOn(i)}>
            <i style={{ height: h * 26 + "%" }} /><b>{d[lang]}</b><span>{k[lang]}</span>
          </button>
        ))}
      </div>
      <p><b>{days[on][1][lang]}</b> {days[on][2][lang]}</p>
      <small>{lang === "ar" ? "نموذج لأسبوع واحد" : "A sample week"}</small>
    </div>
  );
}

function Moderation({ lang }: { lang: Lang }) {
  const chat = [
    [0, T("السلام عليكم، المقاس L لسه موجود؟", "Hi, is size L still available?")],
    [1, T("وعليكم السلام، أهلًا بيك. أيوه موجود أسود وكحلي.", "Hello, welcome. Yes, in black and navy.")],
    [0, T("والتوصيل لطنطا؟", "Do you deliver to Tanta?")],
    [1, T("بيوصل خلال يومين. تحب أسجلك الأسود؟ محتاج الاسم والعنوان.", "Within two days. Shall I book the black one? I need your name and address.")],
    [0, T("تمام، سجّل.", "Great, book it.")],
  ] as const;
  const [n, setN] = useState<number>(chat.length);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: ReturnType<typeof setTimeout>;
    let i = 0;
    const tick = () => { setN(i); i = i >= chat.length ? 0 : i + 1; id = setTimeout(tick, i === 0 ? 4200 : 1500); };
    const io = new IntersectionObserver(([e]) => { clearTimeout(id); if (e.isIntersecting) tick(); });
    io.observe(ref.current!);
    return () => { clearTimeout(id); io.disconnect(); };
  }, [chat.length]);
  return (
    <div className="inbox" ref={ref}>
      <div className="chat">{chat.map(([me, t], i) => <p key={i} className={(me ? "me" : "") + (i < n ? " show" : "")}>{t[lang]}</p>)}</div>
      <div className={"order" + (n === chat.length ? " show" : "")}><b>{lang === "ar" ? "اتسجل طلب جديد" : "New order logged"}</b><span>{lang === "ar" ? "مقاس L، أسود، طنطا" : "Size L, black, Tanta"}</span></div>
      <small>{lang === "ar" ? "محادثة توضيحية" : "Sample conversation"}</small>
    </div>
  );
}

function Creative({ lang }: { lang: Lang }) {
  return (
    <div className="wall">
      <video src="/work/warda-ad.mp4" poster="/work/warda-ad.jpg" autoPlay muted loop playsInline preload="none" aria-label={lang === "ar" ? "إعلان فيديو لوردة وتوبة" : "Video ad for Warda & Toba"} />
      {[1, 2, 3].map((i) => <Image key={i} src={`/work/ad-${i}.webp`} width={640} height={800} sizes="(max-width:900px) 45vw, 20vw" alt={(lang === "ar" ? "إعلان وردة وتوبة " : "Warda & Toba ad ") + i} />)}
    </div>
  );
}

function Tracking({ lang }: { lang: Lang }) {
  const s = useSyncExternalStore(subscribe, getSignals, getServerSignals);
  return (
    <div className="log">
      <ol dir="ltr">{s.slice(0, 9).map((e) => <li key={e.id}><time>{new Date(e.at).toLocaleTimeString("en-GB")}</time><b>{e.name}</b><span>{e.detail}</span></li>)}</ol>
      <button type="button" className="btn dark small" onClick={() => signal("Lead", "test #" + (getSignals()[0]?.id ?? 0))}>{lang === "ar" ? "جرّب ابعت حدث Lead" : "Fire a test Lead event"}</button>
      <small>{lang === "ar" ? "العرض ده جوه متصفحك بس، ومفيش حاجة منه بتتبعت لحد." : "This demo stays in your browser. Nothing in it is sent anywhere."}</small>
    </div>
  );
}

function Seo({ lang }: { lang: Lang }) {
  const words = [T("شركة تصدير فاصوليا بيضاء", "white beans exporter egypt"), T("مصنع ملابس جملة", "wholesale clothing factory"), T("عيادة أسنان في طنطا", "dentist in tanta")];
  const [i, setI] = useState(0);
  return (
    <div className="serp">
      <div className="q" key={i}><span>{words[i][lang]}</span></div>
      <div className="hit"><b>{lang === "ar" ? "موقعك هنا" : "Your site here"}</b><span>{lang === "ar" ? "عنوان واضح، وصف يجاوب السؤال، وصفحة بتفتح بسرعة." : "A clear title, a description that answers the question, and a page that opens fast."}</span></div>
      <div className="hit ghost" /><div className="hit ghost" />
      <div className="picks">{words.map((w, k) => <button key={k} type="button" aria-pressed={i === k} onClick={() => setI(k)}>{w[lang]}</button>)}</div>
      <small>{lang === "ar" ? "شكل توضيحي لنتيجة البحث" : "Illustration of a search result"}</small>
    </div>
  );
}

const DEMOS: Record<DemoId, React.FC<{ lang: Lang }>> = { buying: Buying, social: Social, moderation: Moderation, creative: Creative, tracking: Tracking, seo: Seo };

export default function Grow({ lang }: { lang: Lang }) {
  const [on, setOn] = useState<DemoId>("buying");
  const cur = GROW.find((g) => g.id === on)!;
  const Demo = DEMOS[on];
  const key = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: lang === "ar" ? 1 : -1, ArrowRight: lang === "ar" ? -1 : 1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const n = GROW[(GROW.findIndex((g) => g.id === on) + step + GROW.length) % GROW.length].id;
    setOn(n);
    document.getElementById("tab-" + n)?.focus();
  };
  return (
    <div className="desk">
      <div className="tabs" role="tablist" onKeyDown={key}>
        {GROW.map((g) => (
          <button key={g.id} id={"tab-" + g.id} type="button" role="tab" aria-selected={on === g.id} aria-controls="grow-panel" tabIndex={on === g.id ? 0 : -1} onClick={() => { setOn(g.id); signal("ViewContent", g.t.en); }}>{g.t[lang]}</button>
        ))}
      </div>
      <div className="panel" id="grow-panel" role="tabpanel" aria-labelledby={"tab-" + on} key={on}>
        <div className="about-d">
          <p>{cur.d[lang]}</p>
          <h3>{UI.youGet[lang]}</h3>
          <ul className="px-list">{cur.get.map((x) => <li key={x.en}>{x[lang]}</li>)}</ul>
        </div>
        <div className="demo"><Demo lang={lang} /></div>
      </div>
    </div>
  );
}
