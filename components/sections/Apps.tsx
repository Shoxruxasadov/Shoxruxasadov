"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { Arrow, GlassObject, H2, Section, external } from "@/components/ui";
import teamlunch from "@/images/apps/icon-teamlunch.jpg";
import teamlunch1 from "@/images/apps/shot-teamlunch-1.jpg";
import teamlunch2 from "@/images/apps/shot-teamlunch-2.jpg";
import teamlunch3 from "@/images/apps/shot-teamlunch-3.jpg";
import calway from "@/images/apps/icon-calway.jpg";
import calway1 from "@/images/apps/shot-calway-1.jpg";
import calway2 from "@/images/apps/shot-calway-2.jpg";
import calway3 from "@/images/apps/shot-calway-3.jpg";
import plantus from "@/images/apps/icon-plantus.jpg";
import plantus1 from "@/images/apps/shot-plantus-1.jpg";
import plantus2 from "@/images/apps/shot-plantus-2.jpg";
import plantus3 from "@/images/apps/shot-plantus-3.jpg";
import antiqpro from "@/images/apps/icon-antiqpro.jpg";
import antiqpro1 from "@/images/apps/shot-antiqpro-1.jpg";
import antiqpro2 from "@/images/apps/shot-antiqpro-2.jpg";
import antiqpro3 from "@/images/apps/shot-antiqpro-3.jpg";
import cointerest from "@/images/apps/icon-cointerest.jpg";
import cointerest1 from "@/images/apps/shot-cointerest-1.jpg";
import cointerest2 from "@/images/apps/shot-cointerest-2.jpg";
import cointerest3 from "@/images/apps/shot-cointerest-3.jpg";
import gardenz from "@/images/apps/icon-gardenz.jpg";
import gardenz1 from "@/images/apps/shot-gardenz-1.jpg";
import gardenz2 from "@/images/apps/shot-gardenz-2.jpg";
import gardenz3 from "@/images/apps/shot-gardenz-3.jpg";
import avtotest from "@/images/apps/icon-avtotest.jpg";
import avtotest1 from "@/images/apps/shot-avtotest-1.jpg";
import avtotest2 from "@/images/apps/shot-avtotest-2.jpg";
import avtotest3 from "@/images/apps/shot-avtotest-3.jpg";
import moviego from "@/images/apps/icon-moviego.jpg";
import moviego1 from "@/images/apps/shot-moviego-1.jpg";
import moviego2 from "@/images/apps/shot-moviego-2.jpg";
import moviego3 from "@/images/apps/shot-moviego-3.jpg";
import lorenzon from "@/images/sites/icon-lorenzon.png";
import speakem from "@/images/apps/icon-speakem.jpg";

type App = {
  key: string;
  name: string;
  desc: string;
  year: string;
  stack: string;
  /** Store name and link; MovieGo is on both stores. */
  stores: [string, string][];
  icon: StaticImageData;
  shots: StaticImageData[];
  /** Not out yet: the store row and the screenshots say "Coming soon". */
  soon?: boolean;
};

// Speakem is under NDA: only its name, icon, the store link and "Details under NDA".
// Lorenzon is not out yet: the store and the screenshots say "Coming soon".
// MovieGo launched in 2025; in 2024 it was only an unfinished idea.
const apps: App[] = [
  { key: "teamlunch", name: "TeamLunch", desc: "Catering for teams, plus an app for restaurants.", year: "2026", stack: "React Native", stores: [["App Store", "https://apps.apple.com/uz/app/teamlunch/id6794236697"]], icon: teamlunch, shots: [teamlunch1, teamlunch2, teamlunch3] },
  { key: "calway", name: "CalWay", desc: "AI calorie counter from a photo of your meal.", year: "2026", stack: "React Native · AI", stores: [["App Store", "https://apps.apple.com/us/app/calway-ai-calorie-counter/id6758726444"]], icon: calway, shots: [calway1, calway2, calway3] },
  { key: "plantus", name: "Plantus", desc: "AI plant identifier with care guides.", year: "2026", stack: "React Native · AI", stores: [["App Store", "https://apps.apple.com/us/app/ai-plant-identifier-plantus/id6759219129"]], icon: plantus, shots: [plantus1, plantus2, plantus3] },
  { key: "antiqpro", name: "AntiqPro", desc: "AI antique identifier with price estimates.", year: "2026", stack: "React Native · AI", stores: [["App Store", "https://apps.apple.com/us/app/antique-identifier-antiqpro/id6759549299"]], icon: antiqpro, shots: [antiqpro1, antiqpro2, antiqpro3] },
  { key: "cointerest", name: "Cointerest", desc: "AI coin identifier: value, grade and history.", year: "2026", stack: "React Native · AI", stores: [["App Store", "https://apps.apple.com/us/app/coin-identifier-cointerest/id6760106782"]], icon: cointerest, shots: [cointerest1, cointerest2, cointerest3] },
  { key: "gardenz", name: "Gardenz", desc: "Garden planner with a planting calendar and reminders.", year: "2026", stack: "React Native · AI", stores: [["App Store", "https://apps.apple.com/us/app/gardenz-garden-planner/id6762184653"]], icon: gardenz, shots: [gardenz1, gardenz2, gardenz3] },
  { key: "speakem", name: "Speakem", desc: "Details under NDA.", year: "2026", stack: "Under NDA", stores: [["App Store", "https://apps.apple.com/us/app/speakem/id6787408327"]], icon: speakem, shots: [] },
  { key: "avtotest", name: "Avto Test", desc: "Driving exam practice, 50K+ downloads.", year: "2025", stack: "Flutter", stores: [["Google Play", "https://play.google.com/store/apps/details?id=com.mycompany.avtosinov"]], icon: avtotest, shots: [avtotest1, avtotest2, avtotest3] },
  { key: "moviego", name: "MovieGo", desc: "A streaming service with watch-together rooms and voice chat.", year: "2025", stack: "React Native", stores: [["App Store", "https://apps.apple.com/us/app/moviego/id6802712031"], ["Google Play", "https://play.google.com/store/apps/details?id=com.hyperheadz.moviego"]], icon: moviego, shots: [moviego1, moviego2, moviego3] },
  { key: "lorenzon", name: "Lorenzon", desc: "A music streaming service, similar to Spotify.", year: "2025", stack: "React Native", stores: [], icon: lorenzon, shots: [], soon: true },
];

const SOON = "Coming soon";

export function Apps() {
  const [sel, setSel] = useState(0); // TeamLunch first
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = apps[sel];
  const soon = cur.soon === true;

  // Arrow keys move between tabs, as the ARIA tabs pattern expects.
  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    let next = sel;
    if (step) next = (sel + step + apps.length) % apps.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = apps.length - 1;
    else return;
    e.preventDefault();
    setSel(next);
    tabs.current[next]?.focus();
  }

  return (
    <Section id="apps">
      <H2 lead="Apps on the stores." rest="AI apps, a catering service and a driving exam trainer." />
      <div className="apps">
        <div className="apps__info">
          <div role="tablist" aria-label="Apps" className="apps__tabs" onKeyDown={onKey}>
            {apps.map((a, k) => (
              <button
                key={a.key}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                type="button"
                role="tab"
                id={`app-tab-${a.key}`}
                aria-selected={k === sel}
                aria-controls="app-panel"
                tabIndex={k === sel ? 0 : -1}
                className="apps__tab"
                onClick={() => setSel(k)}
              >
                <Image src={a.icon} alt="" width={52} height={52} placeholder="blur" />
                <span>{a.name}</span>
              </button>
            ))}
          </div>

          <div id="app-panel" role="tabpanel" aria-labelledby={`app-tab-${cur.key}`}>
            <h3 className="apps__name">{cur.name}</h3>
            <dl className="rows">
              <div>
                <dt>Overview</dt>
                <dd>{cur.desc}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{cur.year}</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>{cur.stack}</dd>
              </div>
              <div>
                <dt>Store</dt>
                {soon ? (
                  <dd className="rows__soon">{SOON}</dd>
                ) : (
                  <dd className="rows__links">
                    {cur.stores.map(([store, href]) => (
                      <a key={store} href={href} className="lnk" {...external}>
                        {store} <Arrow />
                      </a>
                    ))}
                  </dd>
                )}
              </div>
            </dl>
          </div>
        </div>

        <div className="card apps__stage">
          <div className="dots apps__dots" aria-hidden="true" />
          <div className="apps__glow" aria-hidden="true" />
          {cur.shots.length ? (
            <div className="apps__shots" key={cur.key}>
              <Image src={cur.shots[0]} placeholder="blur" alt="" sizes="180px" className="shot shot--left" />
              <Image src={cur.shots[1]} placeholder="blur" alt={`${cur.name} screenshot`} sizes="206px" className="shot shot--mid" />
              <Image src={cur.shots[2]} placeholder="blur" alt="" sizes="180px" className="shot shot--right" />
            </div>
          ) : (
            <div className="apps__nda" key={cur.key}>
              <GlassObject kind={soon ? "phones" : "lock"} />
              <p>{soon ? SOON : "Details under NDA"}</p>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
