"use client";

import { useEffect } from "react";
import { signal } from "./signal";

/** Scroll reveals, pixel wipes, parallax and local page events. Content stays visible without it. */
export default function Motion() {
  useEffect(() => {
    signal("PageView", location.pathname);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanup: (() => void)[] = [];

    const named = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { signal("ViewContent", (e.target as HTMLElement).dataset.view); named.unobserve(e.target); } }),
      { rootMargin: "-40% 0px -40% 0px" },
    );
    document.querySelectorAll("[data-view]").forEach((el) => named.observe(el));
    cleanup.push(() => named.disconnect());

    // The hero and the form already offer a way to get in touch.
    const float = document.querySelector(".float");
    const near = new Set<Element>();
    const hide = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target)));
      float?.classList.toggle("away", near.size > 0);
    });
    document.querySelectorAll("#top, #quote").forEach((el) => hide.observe(el));
    cleanup.push(() => hide.disconnect());

    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLElement>("[data-ev]");
      if (a) signal(a.dataset.ev!, a.dataset.evd);
    };
    document.addEventListener("click", click);
    cleanup.push(() => document.removeEventListener("click", click));

    const marks = [25, 50, 75, 90];
    const moving = still ? [] : [...document.querySelectorAll<HTMLElement>("[data-p]")];
    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const vh = innerHeight;
        const depth = ((scrollY + vh) / document.documentElement.scrollHeight) * 100;
        while (marks.length && depth >= marks[0]) signal("Scroll", marks.shift() + "%");
        const at = moving.map((el) => el.parentElement!.getBoundingClientRect());
        moving.forEach((el, i) => {
          const r = at[i];
          if (r.bottom < -200 || r.top > vh + 200) return;
          const k = (r.top + r.height / 2 - vh / 2) / vh;
          el.style.translate = `0 ${Math.round(k * Number(el.dataset.p))}px`;
        });
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    cleanup.push(() => removeEventListener("scroll", onScroll));

    if (!still) {
      const wipes = document.querySelectorAll<HTMLElement>("[data-wipe]");
      const items = document.querySelectorAll<HTMLElement>("[data-r]");
      const below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.9;
      const io = new IntersectionObserver(
        (es) => es.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          e.target.classList.add("in");
          const tiles = e.target.querySelector(".tiles");
          if (tiles) setTimeout(() => tiles.remove(), 1300);
        }),
        { rootMargin: "0px 0px -12% 0px" },
      );
      items.forEach((el) => { if (below(el)) { el.classList.add("wait"); io.observe(el); } });
      wipes.forEach((el) => {
        if (!below(el)) return;
        const box = document.createElement("div");
        box.className = "tiles";
        for (let i = 0; i < 96; i++) {
          const s = document.createElement("i");
          s.style.animationDelay = Math.round(Math.random() * 700) + "ms";
          box.append(s);
        }
        el.append(box);
        io.observe(el);
      });
      cleanup.push(() => io.disconnect());
    }
    return () => cleanup.forEach((f) => f());
  }, []);
  return null;
}
