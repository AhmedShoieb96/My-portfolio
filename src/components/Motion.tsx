"use client";

import { useEffect } from "react";
import { signal } from "./signal";

/**
 * One scroll loop for the page. Elements with data-s get --p from 0 to 1:
 * "in" while entering, "thru" across the whole pass, "pin" while its sticky child is held. Lists with data-focus light the row nearest the middle.
 */
export default function Motion() {
  useEffect(() => {
    signal("PageView", location.pathname);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const all = <T extends HTMLElement>(q: string) => [...document.querySelectorAll<T>(q)];
    const cleanup: (() => void)[] = [];

    const named = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { signal("ViewContent", (e.target as HTMLElement).dataset.view); named.unobserve(e.target); } }),
      { rootMargin: "-40% 0px -40% 0px" },
    );
    all("[data-view]").forEach((el) => named.observe(el));
    cleanup.push(() => named.disconnect());

    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLElement>("[data-ev]");
      if (a) signal(a.dataset.ev!, a.dataset.evd);
    };
    document.addEventListener("click", click);
    cleanup.push(() => document.removeEventListener("click", click));

    const marks = [25, 50, 75, 90];
    const scenes = still ? [] : all("[data-s]");
    const lists = all("[data-focus]").map((l) => [...l.children] as HTMLElement[]);
    lists.forEach((rows) => rows.forEach((r) => r.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") rows.forEach((x) => x.classList.toggle("on", x === r));
    })));
    const nav = document.querySelector<HTMLElement>(".nav")!;
    let last = scrollY, queued = false;
    const run = () => {
      queued = false;
      const vh = innerHeight;
      const depth = ((scrollY + vh) / document.documentElement.scrollHeight) * 100;
      while (marks.length && depth >= marks[0]) signal("Scroll", marks.shift() + "%");
      if (Math.abs(scrollY - last) > 6) { nav.classList.toggle("up", scrollY > last && scrollY > 120); last = scrollY; }
      const at = scenes.map((el) => el.getBoundingClientRect());
      scenes.forEach((el, i) => {
        const r = at[i];
        if (r.bottom < -vh || r.top > vh * 2) return;
        const p = el.dataset.s === "pin" ? -r.top / (r.height - vh) : el.dataset.s === "thru" ? (vh - r.top) / (vh + r.height) : (vh - r.top) / (vh * 0.85);
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      });
      lists.forEach((rows) => {
        const box = rows[0].parentElement!.getBoundingClientRect();
        if (box.bottom < 0 || box.top > vh) return;
        let best = rows[0], near = Infinity;
        rows.forEach((r) => { const b = (r.querySelector("[data-row]") ?? r).getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - vh / 2); if (d < near) { near = d; best = r; } });
        rows.forEach((r) => r.classList.toggle("on", r === best));
      });
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
    run();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    cleanup.push(() => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); });

    if (!still) {
      // Footage loads and plays only while it is on screen.
      const film = new IntersectionObserver((es) => es.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
      }), { rootMargin: "20% 0px" });
      all("video[data-play]").forEach((v) => film.observe(v));
      cleanup.push(() => film.disconnect());
      const io = new IntersectionObserver(
        (es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); e.target.classList.add("in"); } }),
        { rootMargin: "0px 0px -14% 0px" },
      );
      all("[data-r]").forEach((el) => { if (el.getBoundingClientRect().top > innerHeight * 0.9) { el.classList.add("wait"); io.observe(el); } });
      cleanup.push(() => io.disconnect());
    }
    return () => cleanup.forEach((f) => f());
  }, []);
  return null;
}
