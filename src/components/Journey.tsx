"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { UI, WARDA, type Lang } from "@/content";

const COLS = 12, ROWS = 8;
// A fixed shuffle, so the server and the browser draw the same thing.
const ORDER = Array.from({ length: COLS * ROWS }, (_, i) => (i * 37 + 11) % (COLS * ROWS));
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const OPEN_MS = 1100;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** The dot under the ب (or over the i) falls out of the headline and grows into a website, an ad and a customer.
 *  The growth plays on its own clock once scrolling starts, so a slow or paused scroll never stops on a half-empty screen. */
export default function Journey({ lang }: { lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const dot = useRef<HTMLElement>(null);
  const px = useRef<HTMLDivElement>(null);
  const goal = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current!, stage = el.firstElementChild as HTMLElement, box = px.current!;
    const tiles = [...box.querySelectorAll<HTMLElement>(".cover i")];
    const page = box.querySelector("img")!;
    let raf = 0, at = -1, shown = -1, open = false, t = 0, then = 0;
    const draw = (now: number) => {
      raf = 0;
      const past = -el.getBoundingClientRect().top;
      const want = clamp(past / (el.offsetHeight - innerHeight));
      open = past > (open ? 6 : 24);
      if (at < 0) t = open ? 1 : 0;
      else t = clamp(t + ((open ? 1 : -1) * (then ? Math.min(now - then, 50) : 16)) / OPEN_MS);
      at = at < 0 ? want : Math.abs(want - at) < 0.0008 ? want : mix(at, want, 0.2);
      const p = at;
      const o = stage.getBoundingClientRect(), a = dot.current!.getBoundingClientRect(), b = goal.current!.getBoundingClientRect();
      const g = clamp(t / 0.62), ease = g * g * (3 - 2 * g);
      stage.classList.toggle("off", t > 0);
      stage.style.setProperty("--g", String(ease));
      stage.dataset.k = t < 0.31 ? "" : p < 0.36 ? "1" : p < 0.68 ? "2" : "3";
      const w = mix(a.width, b.width, ease), h = mix(a.height, b.height, ease);
      const cx = mix(a.left + a.width / 2, b.left + b.width / 2, ease), cy = mix(a.top + a.height / 2, b.top + b.height / 2, ease);
      box.style.width = w + "px";
      box.style.height = h + "px";
      box.style.transform = `translate(${cx - w / 2 - o.left}px, ${cy - h / 2 - o.top}px)`;
      const gone = Math.round(clamp((t - 0.5) / 0.5) * tiles.length);
      if (gone !== shown) { tiles.forEach((t, i) => { t.style.opacity = ORDER[i] < gone ? "0" : "1"; }); shown = gone; }
      page.style.transform = `translateY(${-clamp((p - 0.05) / 0.95) * Math.max(0, page.offsetHeight - b.height) * 0.6}px)`;
      const moving = at !== want || t !== (open ? 1 : 0);
      then = moving ? now : 0;
      if (moving) raf = requestAnimationFrame(draw);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    kick();
    document.fonts?.ready.then(kick);
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", kick);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", kick); removeEventListener("resize", kick); };
  }, []);

  const word = lang === "ar" ? ["من أول ", "ٮيكسل"] : ["From the first ", "pıxel"];
  return (
    <section className="journey" id="top" data-view="Hero" ref={root}>
      <div className="stage">
        <div className="poster">
          <h1 aria-label={`${UI.heroA[lang]} ${UI.heroB[lang]}`}>
            <span aria-hidden="true">{word[0]}<span className="nb"><i className="anchor"><i className="dot" ref={dot} /></i>{word[1]}</span></span>
            <span aria-hidden="true">{UI.heroB[lang]}</span>
          </h1>
          <div className="lead">
            <p>{UI.heroText[lang]}</p>
            <div className="acts">
              <a className="btn hot" href="#quote" data-ev="Contact" data-evd="hero">{UI.quote[lang]}</a>
              <a className="btn line" href="#work">{UI.seeWork[lang]}</a>
            </div>
          </div>
          <p className="hint" aria-hidden="true"><i />{UI.scrollHint[lang]}</p>
        </div>

        <ol className="says">{UI.journey.map((t) => <li key={t.en}>{t[lang]}</li>)}</ol>
        <div className="goal" ref={goal} />
        <div className="px" ref={px} aria-hidden="true">
          <Image src="/work/warda-long.webp" width={1200} height={4508} sizes="(max-width:900px) 92vw, 56vw" alt="" preload />
          <div className="cover">{ORDER.map((_, i) => <i key={i} />)}</div>
        </div>
        <div className="flyers" aria-hidden="true">
          {[1, 2, 3].map((i) => <Image key={i} src={`/work/ad-${i}.webp`} width={640} height={800} sizes="(max-width:900px) 30vw, 16vw" alt="" />)}
        </div>
        <div className="talk" role="img" aria-label={`${UI.msgNote[lang]}: ${WARDA.name[lang]}`}>
          <p><b>{UI.msgFrom[lang]}</b>{UI.msgA[lang]}</p>
          <p className="me">{UI.msgB[lang]}</p>
          <small>{UI.msgNote[lang]}</small>
        </div>
      </div>
    </section>
  );
}
