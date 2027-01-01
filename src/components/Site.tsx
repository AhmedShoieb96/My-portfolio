import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BUILD, CASES, FORM, INDEX, MEDIA, PATH, SITE, SKILLS, STEPS, UI, WARDA as WT, type Case, type Lang } from "@/content";
import Dock from "./Dock";
import Grow from "./Grow";
import Journey from "./Journey";
import Mark from "./Mark";
import Motion from "./Motion";
import Nav from "./Nav";
import QuoteForm from "./QuoteForm";

type L = { lang: Lang };
const LONG: Record<string, number> = { "warda-long": 4508, "designhub-long": 3715, "designhub-work": 5677 };
const Out = ({ href, children, name }: { href: string; children: React.ReactNode; name: string }) => (
  <a className="out" href={href} target="_blank" rel="noopener noreferrer" data-ev="OpenProject" data-evd={name}>{children}<ArrowUpRight aria-hidden="true" /></a>
);
const Tags = ({ all }: { all: string[] }) => <ul className="tags" dir="ltr">{all.map((t) => <li key={t}>{t}</li>)}</ul>;
const Shot = ({ src, alt, sizes = "(max-width:900px) 94vw, 60vw" }: { src: string; alt: string; sizes?: string }) => (
  <Image className="screen" src={`/work/${src}.webp`} width={1440} height={900} sizes={sizes} alt={alt} />
);
const Phone = ({ src, alt }: { src: string; alt: string }) => (
  <div className="phone"><Image src={`/work/${src}.webp`} width={585} height={1200} sizes="(max-width:900px) 40vw, 22vw" alt={alt} /></div>
);

function Flagship({ lang }: L) {
  const n = WT.name[lang];
  return (
    <article className="warda" id="warda" data-view="Warda & Toba">
      <div className="fan" data-s="in">
        <h3>{n}</h3>
        <div className="hand">
          {[1, 2].map((i) => <Image key={i} src={`/work/ad-${i}.webp`} width={640} height={800} sizes="(max-width:900px) 40vw, 22vw" alt={`${WT.designs[lang]} ${i}`} />)}
          <video src="/work/warda-ad.mp4" poster="/work/warda-ad.jpg" autoPlay muted loop playsInline aria-label={`${WT.ad[lang]}: ${n}`} />
          <Image src="/work/ad-3.webp" width={640} height={800} sizes="(max-width:900px) 40vw, 22vw" alt={`${WT.designs[lang]} 3`} />
          <Phone src="warda-ar-m" alt={`${WT.landing[lang]}: ${n}`} />
        </div>
      </div>
      <div className="wrap split">
        <div>
          <p className="kind">{WT.kind[lang]}</p>
          <p className="big">{WT.text[lang]}</p>
          <Out href={WT.url} name="Warda & Toba">{UI.visit[lang]}</Out>
        </div>
        <div><ul className="px-list">{WT.points.map((p) => <li key={p.en}>{p[lang]}</li>)}</ul><Tags all={WT.tags} /></div>
      </div>
      <div className="pages" data-s="thru">
        {WT.pages.map((p) => <Shot key={p.shot} src={p.shot} alt={`${p.t[lang]}: ${n}`} sizes="(max-width:900px) 80vw, 46vw" />)}
      </div>
    </article>
  );
}

function CaseView({ c, lang }: { c: Case } & L) {
  const alt = (i: number) => `${c.name}, ${c.kind[lang]} ${i + 1}`;
  if (c.view === "phones") return <div className="v-phones" data-s="in">{c.shots.map((s, i) => <Phone key={s} src={s} alt={alt(i)} />)}</div>;
  if (c.view === "wall") {
    const cols = [c.shots[1], c.shots[0], c.shots[1]];
    return (
      <div className="v-wall" data-s="thru">
        <div>{cols.map((s, i) => <Image key={i} src={`/work/${s}.webp`} width={1200} height={LONG[s]} sizes="(max-width:900px) 60vw, 40vw" alt={i < 2 ? alt(i) : ""} />)}</div>
      </div>
    );
  }
  const deck = (all: string[], cls: string) => <div className={cls} data-s="in">{all.map((s, i) => <Shot key={s} src={s} alt={alt(i)} />)}</div>;
  if (c.view === "app") {
    return (
      <>
        <div className="v-app" data-s="thru">{c.shots.map((s, i) => <Phone key={s} src={s} alt={alt(i)} />)}</div>
        {c.deck && deck(c.deck, "v-deck")}
      </>
    );
  }
  return deck(c.shots, "v-" + c.view);
}

export default function Site({ lang }: L) {
  return (
    <>
      <noscript><style>{".journey{height:auto!important}.journey .stage{position:static!important}.goal,.px,.says,.flyers,.talk,.hint{display:none!important}"}</style></noscript>
      <Motion />
      <Nav lang={lang} />
      <main>
        <Journey lang={lang} />

        <section id="work" className="work" data-view="Work">
          <div className="wrap open"><h2 data-r>{UI.workTitle[lang]}</h2><p data-r>{UI.workText[lang]}</p></div>
          <Flagship lang={lang} />
          {CASES.map((c) => (
            <article key={c.id} id={c.id} className={"case c-" + c.view} data-view={c.name}>
              <div className="case-text">
                <h3 dir="ltr">{c.name}{c.icon && <Image src={`/work/${c.icon}.webp`} width={167} height={167} alt="" />}</h3>
                <div>
                  <p className="kind">{c.kind[lang]}</p>
                  <p className="big">{c.text[lang]}</p>
                  {c.url && <Out href={c.url} name={c.name}>{UI.visit[lang]}</Out>}
                </div>
                <div>
                  <ul className="px-list">{c.points.map((p) => <li key={p.en}>{p[lang]}</li>)}</ul>
                  <Tags all={c.tags} />
                  {c.demo && <small>{UI.demoNote[lang]}</small>}
                </div>
              </div>
              <CaseView c={c} lang={lang} />
            </article>
          ))}
        </section>

        <section id="index" className="index" data-view="Index">
          <div className="wrap">
            <h2 data-r>{UI.indexTitle[lang]}</h2>
            <ul data-focus>
              {INDEX.map((m) => {
                const name = typeof m.name === "string" ? m.name : m.name[lang];
                const inner = <><b><bdi>{name}</bdi></b>{m.team && <em>{UI.team[lang]}</em>}{m.text && <span>{m.text[lang]}{m.demo && ` ${UI.demoNote[lang]}.`}</span>}{m.url && <ArrowUpRight aria-hidden="true" />}</>;
                return (
                  <li key={m.shot}>
                    {m.url ? <a data-row href={m.url} target="_blank" rel="noopener noreferrer" data-ev="OpenProject" data-evd={name}>{inner}</a> : <div data-row>{inner}</div>}
                    <figure><Shot src={m.shot} alt={name} sizes="(max-width:900px) 80vw, 46vw" /></figure>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="build" className="build" data-view="Software">
          <div className="wrap">
            <div className="open"><h2 data-r>{UI.buildTitle[lang]}</h2><p data-r>{UI.buildText[lang]}</p></div>
            <ul className="rows" data-focus>
              {BUILD.map((b) => (
                <li key={b.t.en}><h3>{b.t[lang]}</h3><div><p>{b.d[lang]}</p><p className="tech" dir="ltr">{b.tech}</p><a href={b.href}>{UI.seenIn[lang]} <b dir="ltr">{b.in}</b></a></div></li>
              ))}
            </ul>
          </div>
        </section>

        <section id="grow" className="grow" data-view="Marketing" data-s="in">
          <div className="wrap">
            <div className="open"><h2 data-r>{UI.growTitle[lang]}</h2><p data-r>{UI.growText[lang]}</p></div>
            <Grow lang={lang} />
          </div>
        </section>

        <section id="media" className="media" data-view="Media production">
          <div className="cine" data-s="pin">
            <div className="sky">
              <video data-play src="/work/drone.mp4" poster="/work/drone.jpg" muted loop playsInline preload="none" aria-label={MEDIA.drone[lang]} />
              <h2>{UI.mediaTitle[lang]}</h2>
            </div>
          </div>
          <div className="wrap">
            <p className="big">{UI.mediaText[lang]}</p>
            <div className="reels">
              {MEDIA.clips.map((m) => (
                <figure key={m.src} style={{ "--r": m.w / m.h } as React.CSSProperties}>
                  <video data-play src={`/work/${m.src}.mp4`} poster={`/work/${m.src}.jpg`} width={m.w} height={m.h} muted loop playsInline preload="none" aria-label={m.t[lang]} />
                  <figcaption>{m.t[lang]}</figcaption>
                </figure>
              ))}
            </div>
            <div className="team">
              <div><h3>{UI.teamTitle[lang]}</h3><p className="big">{UI.teamText[lang]}</p></div>
              <ul data-focus>{MEDIA.team.map((m) => <li key={m.t.en}><b>{m.t[lang]}</b><p>{m.d[lang]}</p></li>)}</ul>
            </div>
            <ul className="crew">{MEDIA.services.map((m) => <li key={m.t.en}><h3>{m.t[lang]}</h3><p>{m.d[lang]}</p></li>)}</ul>
            <figure className="aiad">
              <video data-play src="/work/ai-ad.mp4" poster="/work/ai-ad.jpg" width={1280} height={720} muted loop playsInline preload="none" aria-label={MEDIA.ai.t[lang]} />
              <figcaption><h3>{MEDIA.ai.t[lang]}</h3><p>{MEDIA.ai.d[lang]}</p></figcaption>
            </figure>
          </div>
        </section>

        <section className="steps" data-view="Process">
          <div className="wrap">
            <h2 data-r>{UI.stepsTitle[lang]}</h2>
            <ol data-r>{STEPS.map((s, i) => <li key={s.t.en} style={{ "--i": i } as React.CSSProperties}><i aria-hidden="true" /><h3>{s.t[lang]}</h3><p>{s.d[lang]}</p></li>)}</ol>
          </div>
        </section>

        <section id="about" className="about" data-view="About">
          <div className="wrap">
            <div className="photo" data-s="in"><Image src="/work/ahmed-2027.webp" width={895} height={1120} sizes="(max-width:900px) 94vw, 38vw" alt={UI.name[lang]} /></div>
            <div>
              <h2 data-r>{UI.aboutTitle[lang]}</h2>
              <p data-r>{UI.aboutText[lang]}</p>
              <dl>{PATH.map((p) => <div key={p.t.en}><dt>{p.y[lang]}</dt><dd>{p.t[lang]}</dd></div>)}</dl>
              <Tags all={SKILLS} />
            </div>
          </div>
        </section>

        <section id="quote" className="quote" data-view="Quote">
          <div className="wrap">
            <div className="open"><h2 data-r>{UI.closing[lang]}</h2><p data-r><b>{FORM.title[lang]}</b> {FORM.text[lang]}</p></div>
            <QuoteForm lang={lang} />
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap sign" data-r><Mark lang={lang} /></div>
        <div className="wrap">
          <p>{UI.copyright[lang]}</p>
          <p className="foot-links" dir="ltr"><a href={`mailto:${SITE.email}`}>{SITE.email}</a><a href={`tel:${SITE.phone.replace(/ /g, "")}`}>{SITE.phone}</a><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href={SITE.github} target="_blank" rel="noopener noreferrer">GitHub</a></p>
        </div>
      </footer>
      <Dock lang={lang} />
    </>
  );
}
