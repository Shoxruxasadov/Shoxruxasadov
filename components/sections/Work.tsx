import Image from "next/image";
import { Arrow, BrandMark, Chip, H2, RoundIcon, Section, Two, external } from "@/components/ui";
import type { Dict } from "@/lib/dictionaries";
import mgLogo from "@/images/moviego/logo.png";
import mgTv from "@/images/moviego/mg-tv.jpg";
import mgWeb from "@/images/moviego/mg-web.jpg";
import mgPhone from "@/images/moviego/mg-phone.jpg";
import asmira from "@/images/sites/site-asmira.jpg";
import asmiraIcon from "@/images/sites/icon-asmira.png";
import kk from "@/images/sites/site-kk.jpg";
import kkIcon from "@/images/sites/icon-kk.png";
import lorenzon from "@/images/sites/site-lorenzon.jpg";
import lorenzonIcon from "@/images/sites/icon-lorenzon.png";

export function Stats({ t }: { t: Dict["stats"] }) {
  return (
    <section className="stats" aria-label={t.label}>
      <div className="gridbg" aria-hidden="true" />
      <div className="stats__grid">
        {t.items.map((s) => (
          <div key={s.label} className="stat">
            <p className="stat__n">{s.n}</p>
            <p className="stat__label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function MovieGo({ t }: { t: Dict["movieGo"] }) {
  return (
    <Section id="work">
      <H2 lead={t.lead} rest={t.rest} />
      <div className="card mg">
        <div className="mg__text">
          <RoundIcon size={52} logo>
            <Image src={mgLogo} alt="" width={52} height={52} />
          </RoundIcon>
          <Two size={20} lead={t.role} rest={t.text} />
          <div className="mg__facts">
            {t.facts.map((f) => (
              <div key={f.label}>
                <p className="mg__n">{f.n}</p>
                <p className="mg__label">{f.label}</p>
              </div>
            ))}
          </div>
          <div className="chips">
            <Chip icon="nestjs">NestJS</Chip>
            <Chip icon="nextdotjs">Next.js</Chip>
            <Chip icon="react">React Native</Chip>
          </div>
          <div className="push-down mg__actions">
            <a href="https://moviego.uz" className="pill pill--white" {...external}>
              {t.visit} <Arrow />
            </a>
            <a
              href="https://apps.apple.com/us/app/moviego/id6802712031"
              className="pill pill--dark pill--icon"
              aria-label={t.appStore}
              title="App Store"
              {...external}
            >
              <BrandMark icon="appstore" size={20} />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.hyperheadz.moviego"
              className="pill pill--dark pill--icon"
              aria-label={t.googlePlay}
              title="Google Play"
              {...external}
            >
              <BrandMark icon="googleplay" size={19} />
            </a>
          </div>
        </div>

        <div className="mg__stage">
          <div className="dots mg__dots" aria-hidden="true" />
          <div className="mg__glow" aria-hidden="true" />
          <div className="mg__tv">
            <div className="frame frame--tv">
              <Image src={mgTv} placeholder="blur" alt={t.tvAlt} sizes="(max-width: 900px) 70vw, 520px" />
            </div>
            <div className="mg__tv-stand" aria-hidden="true" />
          </div>
          <div className="mg__laptop">
            <div className="frame frame--laptop">
              <Image src={mgWeb} placeholder="blur" alt={t.webAlt} sizes="(max-width: 900px) 55vw, 400px" />
            </div>
            <div className="mg__laptop-base" aria-hidden="true" />
          </div>
          <div className="frame frame--phone mg__phone">
            <Image src={mgPhone} placeholder="blur" alt={t.phoneAlt} sizes="(max-width: 900px) 22vw, 150px" />
          </div>
        </div>
      </div>
    </Section>
  );
}

const sites = [
  {
    shot: asmira,
    icon: asmiraIcon,
    key: "asmira",
    name: "Asmira Plus.",
    stack: "Next.js · Cloudflare · 2026",
    link: { label: "asmiraplus.uz", href: "https://www.asmiraplus.uz" },
    dim: false,
  },
  {
    shot: kk,
    icon: kkIcon,
    key: "kk",
    name: "K&K Transportation.",
    stack: "Next.js · Framer Motion · 2026",
    link: { label: "kk-transportation.vercel.app", href: "https://kk-transportation.vercel.app" },
    dim: false,
  },
  {
    shot: lorenzon,
    icon: lorenzonIcon,
    key: "lorenzon",
    name: "Lorenzon.",
    stack: "Next.js · NestJS · MongoDB · 2024",
    link: { label: "lorenzon.vercel.app", href: "https://lorenzon.vercel.app" },
    dim: false,
  },
] as const;

export function Sites({ t }: { t: Dict["sites"] }) {
  return (
    <Section id="sites">
      <H2 lead={t.lead} rest={t.rest} />
      <div className="grid grid--300">
        {sites.map((s) => (
          <article key={s.name} className="card site">
            {/* The screenshot floats tilted in 3D over the dots and the violet glow. */}
            <div className="site__stage">
              <div className="dots site__dots" aria-hidden="true" />
              <div className="site__glow" aria-hidden="true" />
              <div className="site__screen">
                <Image
                  src={s.shot}
                  placeholder="blur"
                  alt={t.shotAlt.replace("{name}", s.name.replace(/\.$/, ""))}
                  sizes="(max-width: 700px) 80vw, 300px"
                  className={s.dim ? "site__img site__img--dim" : "site__img"}
                />
              </div>
            </div>
            <div className="site__body">
              <RoundIcon size={40} logo>
                <Image src={s.icon} alt="" width={40} height={40} />
              </RoundIcon>
              <Two lead={s.name} rest={t.text[s.key]} />
              <div className="site__meta">
                <span>{s.stack}</span>
                {s.link ? (
                  <a href={s.link.href} className="lnk" {...external}>
                    {s.link.label} <Arrow />
                  </a>
                ) : (
                  <span>{t.private}</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
