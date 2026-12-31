"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { UI, type Lang } from "@/content";

export default function Nav({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const links = [["#work", UI.navWork], ["#build", UI.navBuild], ["#grow", UI.navGrow], ["#about", UI.navAbout]] as const;
  return (
    <header className="nav" data-open={open}>
      <a href="#top" className="brand">
        <svg viewBox="0 0 16 16" width="34" height="34" aria-hidden="true" shapeRendering="crispEdges">
          <path fill="currentColor" d="M3 4h4v1H3zM2 5h2v8H2zM6 5h2v8H6zM4 8h2v2H4z" />
          <path fill="#ff5a1f" d="M10 4h4v2h-4zM9 5h2v3H9zM10 8h3v1h-3zM12 9h2v3h-2zM9 11h4v2H9z" />
        </svg>
        {UI.name[lang]}
      </a>
      <nav id="menu" onClick={() => setOpen(false)}>
        {links.map(([h, t]) => <a key={h} href={h}>{t[lang]}</a>)}
        {/* Each language has its own root layout, so this is a full page load. */}
        <a href={lang === "ar" ? "/en" : "/"} lang={lang === "ar" ? "en" : "ar"}>{UI.other[lang]}</a>
      </nav>
      <a className="btn small" href="#quote" data-ev="Contact" data-evd="nav">{UI.quote[lang]}</a>
      <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? UI.close[lang] : UI.menu[lang]} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
