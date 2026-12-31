"use client";

import { useEffect, useRef, useState } from "react";
import { SHAPES, UI, type Lang } from "@/content";
import { signal } from "./signal";

const N = 34;
const W = "#ffffff";
const O = "#ff4d00";
type P = (x: number, y: number, w: number, h: number, c?: string) => void;

// Each shape is pixel art drawn on a 34 by 34 grid.
const DRAW: ((r: P) => void)[] = [
  (r) => {
    r(1, 26, 32, 6); r(7, 18, 6, 8); r(17, 16, 6, 10); r(27, 12, 6, 14);
    r(13, 2, 4, 4, O); r(9, 8, 4, 4, O); r(17, 8, 4, 4, O);
  },
  (r) => {
    for (let i = 0; i < 9; i++) {
      r(9 - i, 8 + i, 3, 1); r(9 - i, 25 - i, 3, 1);
      r(22 + i, 8 + i, 3, 1); r(22 + i, 25 - i, 3, 1);
    }
    for (let i = 0; i < 20; i++) r(19 - Math.floor(i / 3), 7 + i, 3, 1, O);
  },
  (r) => {
    r(9, 1, 16, 2); r(9, 31, 16, 2); r(7, 3, 2, 28); r(25, 3, 2, 28); r(14, 4, 6, 1);
    r(11, 8, 12, 8, O); r(11, 18, 5, 5); r(18, 18, 5, 5); r(11, 25, 12, 3, O);
  },
  (r) => {
    r(2, 3, 30, 2); r(2, 29, 30, 2); r(1, 4, 2, 26); r(31, 4, 2, 26);
    r(5, 7, 3, 3); r(10, 8, 12, 1); r(5, 12, 24, 1); r(5, 22, 24, 1);
    for (let i = 0; i < 4; i++) r(14 + i * 2, 13 + i, 2, 8 - i * 2, O);
    r(5, 25, 10, 2); r(20, 24, 9, 3, O);
  },
  (r) => {
    r(4, 3, 26, 2); r(4, 23, 26, 2); r(2, 5, 2, 18); r(30, 5, 2, 18);
    r(7, 25, 6, 2); r(7, 27, 4, 2); r(7, 29, 2, 2);
    r(10, 8, 5, 2, O); r(19, 8, 5, 2, O); r(8, 10, 18, 4, O); r(10, 14, 14, 2, O); r(12, 16, 10, 2, O); r(14, 18, 6, 2, O);
  },
  (r) => {
    r(1, 30, 32, 2); r(3, 23, 5, 6); r(11, 18, 5, 11); r(19, 12, 5, 17); r(27, 14, 5, 15);
    for (let i = 0; i < 13; i++) r(2 + i * 2, 17 - i, 3, 2, O);
    r(23, 2, 8, 2, O); r(29, 2, 2, 8, O);
  },
];

type Cell = { x: number; y: number; c: string };
function cells(i: number): Cell[] {
  const m = new Map<number, Cell>();
  DRAW[i]((x, y, w, h, c = W) => {
    for (let a = x; a < x + w; a++) for (let b = y; b < y + h; b++) if (a >= 0 && b >= 0 && a < N && b < N) m.set(b * N + a, { x: a, y: b, c });
  });
  return [...m.values()];
}

export default function PixelField({ lang }: { lang: Lang }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const go = useRef<(i: number) => void>(() => {});
  const [on, setOn] = useState(0);

  useEffect(() => {
    const cv = canvas.current!;
    const g = cv.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes = DRAW.map((_, i) => cells(i));
    const max = Math.max(...shapes.map((s) => s.length));
    const px = Array.from({ length: max }, () => ({ x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, c: W, s: 1, ts: 1, d: 0, fx: Math.random(), fy: Math.random() }));
    let w = 0, h = 0, size = 0, ox = 0, oy = 0, cur = 0, t0 = 0, raf = 0, seen = true;
    let next = 0;
    const m = { x: -999, y: -999 };

    const aim = (i: number, now: number) => {
      cur = i;
      t0 = now;
      const s = shapes[i];
      const order = px.map((_, k) => k).sort(() => Math.random() - 0.5);
      order.forEach((k, j) => {
        const p = px[k];
        const c = s[j];
        p.d = Math.random() * 420;
        if (c) {
          p.tx = ox + c.x * size; p.ty = oy + c.y * size; p.c = c.c; p.ts = 1;
        } else {
          p.tx = p.fx * w; p.ty = p.fy * h; p.c = W; p.ts = 0.32;
        }
      });
    };
    const layout = () => {
      const a = cv.getBoundingClientRect();
      const b = box.current!.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio, 2);
      w = a.width; h = a.height;
      cv.width = w * dpr; cv.height = h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      size = Math.min(b.width, b.height) / N;
      ox = b.left - a.left + (b.width - size * N) / 2;
      oy = b.top - a.top + (b.height - size * N) / 2;
      // Loose pixels stay off the copy so it reads cleanly.
      const t = cv.parentElement!.querySelector(".hero-text")!.getBoundingClientRect();
      const onText = (x: number, y: number) => x > t.left - a.left - size && x < t.right - a.left + size && y > t.top - a.top - size && y < t.bottom - a.top + size;
      px.forEach((p) => {
        for (let k = 0; k < 40; k++) { p.fx = Math.random(); p.fy = Math.random(); if (!onText(p.fx * w, p.fy * h)) break; }
      });
      aim(cur, performance.now() - 9999);
      if (still) { px.forEach((p) => { p.x = p.tx; p.y = p.ty; p.s = p.ts; }); paint(); }
    };
    const paint = () => {
      g.clearRect(0, 0, w, h);
      for (const p of px) {
        const s = size * 0.86 * p.s;
        g.globalAlpha = p.s < 0.6 ? 0.55 : 1;
        g.fillStyle = p.c;
        g.fillRect(p.x + (size - s) / 2, p.y + (size - s) / 2, s, s);
      }
    };
    const frame = (now: number) => {
      raf = seen ? requestAnimationFrame(frame) : 0;
      if (now > next) { const i = (cur + 1) % shapes.length; aim(i, now); setOn(i); next = now + 3800; }
      const R = size * 5;
      for (const p of px) {
        if (now - t0 > p.d) { p.vx += (p.tx - p.x) * 0.035; p.vy += (p.ty - p.y) * 0.035; p.s += (p.ts - p.s) * 0.12; }
        const dx = p.x - m.x, dy = p.y - m.y, q = dx * dx + dy * dy;
        if (q < R * R) { const l = Math.sqrt(q) || 1, f = (1 - l / R) * 3.4; p.vx += (dx / l) * f; p.vy += (dy / l) * f; }
        p.vx *= 0.8; p.vy *= 0.8; p.x += p.vx; p.y += p.vy;
      }
      paint();
    };

    layout();
    px.forEach((p) => { if (!still) { p.x = p.fx * w; p.y = p.fy * h; p.s = 0.2; } });
    next = performance.now() + 4200;
    go.current = (i) => {
      aim(i, performance.now());
      next = performance.now() + 9000;
      setOn(i);
      if (still) { px.forEach((p) => { p.x = p.tx; p.y = p.ty; p.s = p.ts; }); paint(); }
    };
    const ro = new ResizeObserver(layout);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !raf && !still) raf = requestAnimationFrame(frame);
    });
    io.observe(cv);
    const host = cv.parentElement!;
    const move = (e: PointerEvent) => { const a = cv.getBoundingClientRect(); m.x = e.clientX - a.left; m.y = e.clientY - a.top; };
    const out = () => { m.x = m.y = -999; };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", out);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", out); };
  }, []);

  return (
    <>
      <canvas ref={canvas} className="field" aria-hidden="true" />
      <div className="shape">
        <div ref={box} className="shape-box" />
        <div className="shape-pick" role="group" aria-label={UI.shapeHint[lang]}>
          {SHAPES.map((s, i) => (
            <button key={s.en} type="button" aria-pressed={on === i} onClick={() => { go.current(i); signal("Shape", SHAPES[i].en); }}>
              {s[lang]}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
