"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { UI, type Lang } from "@/content";
import Mark from "./Mark";

export default function Nav({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const links = [["#work", UI.navWork], ["#build", UI.navBuild], ["#grow", UI.navGrow], ["#media", UI.navMedia], ["#about", UI.navAbout]] as const;
  return (
    <header className="nav" data-open={open}>
      <a href="#top" className="brand" aria-label={UI.name[lang]}>
        <Mark lang={lang} />
      </a>
      <nav id="menu" onClick={() => setOpen(false)}>
        {links.map(([h, t]) => <a key={h} href={h}>{t[lang]}</a>)}
        {/* Each language has its own root layout, so this is a full page load. */}
        <a href={lang === "ar" ? "/en" : "/"} lang={lang === "ar" ? "en" : "ar"}>{UI.other[lang]}</a>
      </nav>
      <a className="btn hot small" href="#quote" data-ev="Contact" data-evd="nav">{UI.quote[lang]}</a>
      <button className="burger" type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? UI.close[lang] : UI.menu[lang]} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
