import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ARCHIVE, BUILD, CASES, FORM, MORE, PATH, PLATFORMS, SITE, SKILLS, STEPS, TICKER, UI, WARDA as WT, type Case, type Lang } from "@/content";
import Grow from "./Grow";
import Mark from "./Mark";
import Motion from "./Motion";
import Nav from "./Nav";
import PixelField from "./PixelField";
import QuoteForm from "./QuoteForm";

type L = { lang: Lang };
const LONG: Record<string, number> = { "warda-long": 4508, "designhub-long": 3715, "designhub-work": 5677 };
const Out = ({ href, children, name }: { href: string; children: React.ReactNode; name: string }) => (
  <a className="out" href={href} target="_blank" rel="noopener noreferrer" data-ev="OpenProject" data-evd={name}>{children}<ArrowUpRight aria-hidden="true" /></a>
);
const Tags = ({ all }: { all: string[] }) => <ul className="tags" dir="ltr">{all.map((t) => <li key={t}>{t}</li>)}</ul>;

/** `long` is the height of a full-page capture; the page then scrolls itself inside the frame. */
function Frame({ src, alt, url, long, sizes = "(max-width:900px) 94vw, 56vw" }: { src: string; alt: string; url?: string; long?: number; sizes?: string }) {
  return (
    <div className="frame">
      <div className="chrome" dir="ltr" aria-hidden="true"><i /><i /><i />{url && <span>{url}</span>}</div>
      <div className={long ? "shot long" : "shot"} data-wipe><Image src={`/work/${src}.webp`} width={long ? 1200 : 1440} height={long ?? 900} sizes={sizes} alt={alt} /></div>
    </div>
  );
}
const Phone = ({ src, alt }: { src: string; alt: string }) => (
  <div className="phone"><Image src={`/work/${src}.webp`} width={585} height={1200} sizes="(max-width:900px) 40vw, 18vw" alt={alt} /></div>
);

function Hero({ lang }: L) {
  return (
    <section className="hero" id="top" data-view="Hero">
      <PixelField lang={lang} />
      <div className="hero-text">
        <h1><span><b>{UI.heroA[lang]}</b></span><span><b>{UI.heroB[lang]}</b></span></h1>
        <p>{UI.heroText[lang]}</p>
        <div className="acts">
          <a className="btn hot" href="#quote" data-ev="Contact" data-evd="hero">{UI.quote[lang]}</a>
          <a className="btn line" href="#work">{UI.seeWork[lang]}</a>
        </div>
      </div>
    </section>
  );
}

function Flagship({ lang }: L) {
  const n = WT.name[lang];
  return (
    <article className="warda" id="warda" data-view="Warda & Toba">
      <div className="wrap">
        <div className="warda-head">
          <div data-r><p className="kind">{WT.kind[lang]}</p><h3>{n}</h3></div>
          <div data-r>
            <p>{WT.text[lang]}</p>
            <Out href={WT.url} name="Warda & Toba">{UI.visit[lang]}</Out>
          </div>
        </div>
        <div className="collage">
          <figure className="c-site"><Frame src="warda-long" long={LONG["warda-long"]} url="wardaandtoba.com" alt={`${WT.site[lang]}: ${n}`} /><figcaption>{WT.site[lang]}</figcaption></figure>
          <figure className="c-phone" ><div data-p="-90"><Phone src="warda-ar-m" alt={`${WT.landing[lang]}: ${n}`} /></div><figcaption>{WT.landing[lang]}</figcaption></figure>
          <figure className="c-video"><video src="/work/warda-ad.mp4" poster="/work/warda-ad.jpg" autoPlay muted loop playsInline aria-label={`${WT.ad[lang]}: ${n}`} /><figcaption>{WT.ad[lang]}</figcaption></figure>
          <figure className="c-ads">
            <div>{[1, 2, 3].map((i) => <div key={i} data-wipe><Image src={`/work/ad-${i}.webp`} width={640} height={800} sizes="(max-width:900px) 30vw, 18vw" alt={`${WT.designs[lang]} ${i}`} /></div>)}</div>
            <figcaption>{WT.designs[lang]}</figcaption>
          </figure>
          {WT.pages.map((p) => <figure key={p.shot} className="c-page"><Frame src={p.shot} alt={`${p.t[lang]}: ${n}`} sizes="(max-width:900px) 94vw, 30vw" /><figcaption>{p.t[lang]}</figcaption></figure>)}
        </div>
        <ul className="px-list wide">{WT.points.map((p) => <li key={p.en} data-r>{p[lang]}</li>)}</ul>
        <Tags all={WT.tags} />
      </div>
    </article>
  );
}

function CaseView({ c, lang }: { c: Case } & L) {
  const alt = (i: number) => `${c.name}, ${c.kind[lang]} ${i + 1}`;
  if (c.view === "phones") return <div className="v-phones">{c.shots.map((s, i) => <div key={s} data-p={[70, -50, 110][i]}><Phone src={s} alt={alt(i)} /></div>)}</div>;
  if (c.view === "site") return <div className="v-site"><Frame src={c.shots[0]} long={LONG[c.shots[0]]} alt={alt(0)} url={c.url?.replace(/https:\/\/|\/$/g, "")} /><div data-p="60"><Frame src={c.shots[1]} long={LONG[c.shots[1]]} alt={alt(1)} /></div><div className="over" data-p="-80"><Phone src={c.shots[2]} alt={alt(2)} /></div></div>;
  return <div className="v-stack">{c.shots.map((s, i) => <div key={s} data-p={[0, 60, 120][i]}><Frame src={s} alt={alt(i)} /></div>)}</div>;
}

export default function Site({ lang }: L) {
  const ticker = [...TICKER, ...TICKER];
  return (
    <>
      <Motion />
      <Nav lang={lang} />
      <main>
        <Hero lang={lang} />
        <div className="ticker" aria-hidden="true"><div>{ticker.map((t, i) => <span key={i}>{t[lang]}<i /></span>)}</div></div>

        <section id="work" data-view="Work">
          <div className="wrap head"><h2 data-r>{UI.workTitle[lang]}</h2><p data-r>{UI.workText[lang]}</p></div>
          <Flagship lang={lang} />
          <div className="deck">
            {CASES.map((c) => (
              <article key={c.id} id={c.id} className={`case ${c.tone}`} data-view={c.name}>
                <div className="wrap">
                  <div className="case-text">
                    <p className="kind">{c.kind[lang]}</p>
                    <h3 dir="ltr">{c.name}</h3>
                    <p>{c.text[lang]}</p>
                    <ul className="px-list">{c.points.map((p) => <li key={p.en}>{p[lang]}</li>)}</ul>
                    <Tags all={c.tags} />
                    {c.url && <Out href={c.url} name={c.name}>{UI.visit[lang]}</Out>}
                    {c.demo && <small>{UI.demoNote[lang]}</small>}
                  </div>
                  <CaseView c={c} lang={lang} />
                </div>
              </article>
            ))}
          </div>

          <div className="wrap more">
            <h2 data-r>{UI.moreTitle[lang]}</h2>
            <div className="more-grid">
              {MORE.map((m) => (
                <article key={m.name} data-r>
                  <Frame src={m.shot} alt={m.name} sizes="(max-width:900px) 94vw, 46vw" />
                  <h3 dir="ltr">{m.name}</h3>
                  <p>{m.text[lang]} {m.demo && <small>{UI.demoNote[lang]}.</small>}</p>
                  <Tags all={m.tags} />
                </article>
              ))}
            </div>
            <div id="platforms" className="platforms">
              <h3 data-r>{UI.platformsTitle[lang]}</h3>
              <ul>{PLATFORMS.map((p) => <li key={p.name} data-r><a href={p.url} target="_blank" rel="noopener noreferrer" data-ev="OpenProject" data-evd={p.name}><span className="plat"><Image src={`/work/${p.shot}.webp`} width={1440} height={900} sizes="(max-width:900px) 94vw, 30vw" alt="" /></span><b dir="ltr">{p.name}</b><span>{p.text[lang]}</span><ArrowUpRight aria-hidden="true" /></a></li>)}</ul>
            </div>
            <div className="archive">
              <h3 data-r>{UI.archiveTitle[lang]}</h3><p data-r>{UI.archiveText[lang]}</p>
              <ul>{ARCHIVE.map((a) => <li key={a.shot}><a href={a.url} target="_blank" rel="noopener noreferrer" data-ev="OpenProject" data-evd={a.name.en}><Image src={`/work/${a.shot}.webp`} width={960} height={435} sizes="(max-width:900px) 46vw, 30vw" alt="" /><span>{a.name[lang]}</span></a></li>)}</ul>
            </div>
          </div>
        </section>

        <section id="build" className="build" data-view="Software">
          <div className="wrap">
            <div className="head"><h2 data-r>{UI.buildTitle[lang]}</h2><p data-r>{UI.buildText[lang]}</p></div>
            <ul className="rows">
              {BUILD.map((b) => (
                <li key={b.t.en} data-r><h3>{b.t[lang]}</h3><p>{b.d[lang]}<span dir="ltr">{b.tech}</span></p><a href={b.href}>{UI.seenIn[lang]} <b dir="ltr">{b.in}</b></a></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="grow" className="grow" data-view="Marketing">
          <div className="wrap">
            <div className="head"><h2 data-r>{UI.growTitle[lang]}</h2><p data-r>{UI.growText[lang]}</p></div>
            <Grow lang={lang} />
          </div>
        </section>

        <section className="steps" data-view="Process">
          <div className="wrap">
            <h2 data-r>{UI.stepsTitle[lang]}</h2>
            <ol data-r>{STEPS.map((s, i) => <li key={s.t.en} style={{ "--i": i } as React.CSSProperties}><i /><h3>{s.t[lang]}</h3><p>{s.d[lang]}</p></li>)}</ol>
          </div>
        </section>

        <section id="about" className="about" data-view="About">
          <div className="wrap">
            <div className="photo" data-wipe><Image src="/work/ahmed.webp" width={767} height={819} sizes="(max-width:900px) 94vw, 38vw" alt={UI.name[lang]} /></div>
            <div>
              <h2 data-r>{UI.aboutTitle[lang]}</h2>
              <p data-r>{UI.aboutText[lang]}</p>
              <dl>{PATH.map((p) => <div key={p.t.en}><dt>{p.y[lang]}</dt><dd>{p.t[lang]}</dd></div>)}</dl>
              <Tags all={SKILLS} />
              <a className="btn dark" href="/cv.pdf" target="_blank" data-ev="Download" data-evd="CV">{UI.cv[lang]}</a>
            </div>
          </div>
        </section>

        <section id="quote" className="quote" data-view="Quote">
          <div className="wrap">
            <div className="head"><h2 data-r>{FORM.title[lang]}</h2><p data-r>{FORM.text[lang]}</p></div>
            <QuoteForm lang={lang} />
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap sign"><Mark /><p>{UI.footLine[lang]}</p></div>
        <div className="wrap">
          <p>{UI.copyright[lang]}</p>
          <p className="foot-links" dir="ltr"><a href={`mailto:${SITE.email}`}>{SITE.email}</a><a href={`tel:${SITE.phone.replace(/ /g, "")}`}>{SITE.phone}</a><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a></p>
        </div>
      </footer>
      <a className="float" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={FORM.open[lang]} data-ev="Contact" data-evd="WhatsApp"><MessageCircle aria-hidden="true" /></a>
    </>
  );
}
