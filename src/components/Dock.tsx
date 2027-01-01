"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, MessageCircle } from "lucide-react";
import { FORM, SITE, UI, type Lang } from "@/content";

const STOPS = [["work", UI.navWork], ["index", UI.navIndex], ["build", UI.navBuild], ["grow", UI.navGrow], ["media", UI.navMedia], ["about", UI.navAbout], ["quote", UI.quote]] as const;

/** Keeps the pixel, the next chapter and the way to get in touch at hand all the way down. */
export default function Dock({ lang }: { lang: Lang }) {
  const bar = useRef<HTMLDivElement>(null);
  const [next, setNext] = useState(0);
  const [away, setAway] = useState(true);
  useEffect(() => {
    let queued = false;
    const run = () => {
      queued = false;
      const end = document.getElementById("quote")!.getBoundingClientRect().top + scrollY - innerHeight * 0.5;
      bar.current?.style.setProperty("--d", String(Math.min(1, scrollY / end)));
      const tops = STOPS.map(([id]) => document.getElementById(id)!.getBoundingClientRect().top);
      const i = tops.findIndex((t) => t > innerHeight * 0.5);
      setNext(i < 0 ? STOPS.length - 1 : i);
      setAway(scrollY < innerHeight * 0.5 || i < 0);
    };
    const on = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  return (
    <div className={"dock" + (away ? " away" : "")} ref={bar} inert={away}>
      <div className="rail" aria-hidden="true"><i /></div>
      <a className="next" href={"#" + STOPS[next][0]}><ArrowDown aria-hidden="true" /><span><small>{UI.nextUp[lang]}</small><b>{STOPS[next][1][lang]}</b></span></a>
      <a className="wa" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={FORM.open[lang]} data-ev="Contact" data-evd="WhatsApp"><MessageCircle aria-hidden="true" /></a>
      <a className="btn hot small" href="#quote" data-ev="Contact" data-evd="dock">{UI.quote[lang]}</a>
    </div>
  );
}
