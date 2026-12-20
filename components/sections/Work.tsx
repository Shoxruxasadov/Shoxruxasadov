import Image from "next/image";
import { Arrow, BrandMark, Chip, H2, RoundIcon, Section, Two, external } from "@/components/ui";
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

const stats = [
  { n: "3+", label: "years shipping to production" },
  { n: "7", label: "platforms for MovieGo" },
  { n: "100+", label: "apps and websites shipped" },
  { n: "50K+", label: "downloads of Avto Test" },
];

export function Stats() {
  return (
    <section className="stats" aria-label="In numbers">
      <div className="gridbg" aria-hidden="true" />
      <div className="stats__grid">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <p className="stat__n">{s.n}</p>
            <p className="stat__label">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const mgFacts = [
  { n: "2,500", label: "commits" },
  { n: "+380", label: "API endpoints" },
  { n: "7", label: "platforms" },
];

export function MovieGo() {
  return (
    <Section id="work">
      <H2 lead="MovieGo." rest="My own streaming service, on every screen." />
      <div className="card mg">
        <div className="mg__text">
          <RoundIcon size={52} logo>
            <Image src={mgLogo} alt="" width={52} height={52} />
          </RoundIcon>
          <Two
            size={20}
            lead="Founder, 2024 to now."
            rest="A streaming service with watch-together rooms and voice chat, on web, iOS, Android, Android TV, Apple TV, Samsung Tizen, LG webOS and desktop."
          />
          <div className="mg__facts">
            {mgFacts.map((f) => (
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
              Visit moviego.uz <Arrow />
            </a>
            <a
              href="https://apps.apple.com/us/app/moviego/id6802712031"
              className="pill pill--dark pill--icon"
              aria-label="MovieGo on the App Store"
              title="App Store"
              {...external}
            >
              <BrandMark icon="appstore" size={20} />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.hyperheadz.moviego"
              className="pill pill--dark pill--icon"
              aria-label="MovieGo on Google Play"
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
              <Image src={mgTv} placeholder="blur" alt="MovieGo on Android TV" sizes="(max-width: 900px) 70vw, 520px" />
            </div>
            <div className="mg__tv-stand" aria-hidden="true" />
          </div>
          <div className="mg__laptop">
            <div className="frame frame--laptop">
              <Image src={mgWeb} placeholder="blur" alt="MovieGo website" sizes="(max-width: 900px) 55vw, 400px" />
            </div>
            <div className="mg__laptop-base" aria-hidden="true" />
          </div>
          <div className="frame frame--phone mg__phone">
            <Image src={mgPhone} placeholder="blur" alt="MovieGo on iPhone" sizes="(max-width: 900px) 22vw, 150px" />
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
    name: "Asmira Plus.",
    text: "Website for a law firm in Bukhara, in Uzbek and Russian.",
    stack: "Next.js · Cloudflare · 2026",
    link: { label: "asmiraplus.uz", href: "https://www.asmiraplus.uz" },
    dim: false,
  },
  {
    shot: kk,
    icon: kkIcon,
    name: "K&K Transportation.",
    text: "Website for a US trucking company, with a driver application form.",
    stack: "Next.js · Framer Motion · 2026",
    link: { label: "kk-transportation.vercel.app", href: "https://kk-transportation.vercel.app" },
    dim: false,
  },
  {
    shot: lorenzon,
    icon: lorenzonIcon,
    name: "Lorenzon.",
    text: "Music streaming service, similar to Spotify.",
    stack: "Next.js · NestJS · MongoDB · 2024",
    link: { label: "lorenzon.vercel.app", href: "https://lorenzon.vercel.app" },
    dim: false,
  },
] as const;

export function Sites() {
  return (
    <Section id="sites">
      <H2 lead="Websites and web apps." rest="Fast, multilingual and ready for search." />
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
                  alt={`${s.name.replace(/\.$/, "")} website`}
                  sizes="(max-width: 700px) 80vw, 300px"
                  className={s.dim ? "site__img site__img--dim" : "site__img"}
                />
              </div>
            </div>
            <div className="site__body">
              <RoundIcon size={40} logo>
                <Image src={s.icon} alt="" width={40} height={40} />
              </RoundIcon>
              <Two lead={s.name} rest={s.text} />
              <div className="site__meta">
                <span>{s.stack}</span>
                {s.link ? (
                  <a href={s.link.href} className="lnk" {...external}>
                    {s.link.label} <Arrow />
                  </a>
                ) : (
                  <span>Private</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
