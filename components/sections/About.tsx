import Image, { type StaticImageData } from "next/image";
import { Chip, H2, LineIcon, RoundIcon, Section, Two, external } from "@/components/ui";
import type { BrandIcon } from "@/lib/brand-icons";
import { CvButton } from "@/components/CvButton";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries";
import hh from "@/images/logos/logo-hh-icon.jpg";
import webnum from "@/images/logos/logo-webnum.png";
import regular from "@/images/logos/logo-regular.png";
import empire from "@/images/logos/logo-empire.png";
import tuit from "@/images/logos/logo-tuit.png";
import shift from "@/images/logos/logo-shift.png";

// Work history lists companies only: MovieGo, 2givers and Comnet are projects.
// The words of each job are in the dictionary under the same key.
const jobs: { key: keyof Dict["experience"]["jobs"]; logo: StaticImageData }[] = [
  { key: "hh", logo: hh },
  { key: "webnum", logo: webnum },
  { key: "regular", logo: regular },
  { key: "empire", logo: empire },
];

// Only the TUIT bachelor's and Shift Academy.
const schools: { key: keyof Dict["experience"]["schools"]; logo: StaticImageData }[] = [
  { key: "tuit", logo: tuit },
  { key: "shift", logo: shift },
];

export function Experience({ lang, t, cv }: { lang: Locale; t: Dict["experience"]; cv: Dict["cv"] }) {
  return (
    <Section id="experience">
      <H2 lead={t.lead} rest={t.rest} />
      <div className="exp">
        <div className="card exp__jobs">
          {jobs.map(({ key, logo }) => ({ ...t.jobs[key], key, logo })).map((j) => (
            <div key={j.key} className="job">
              <RoundIcon size={48} logo>
                <Image src={j.logo} alt="" sizes="48px" />
              </RoundIcon>
              <div className="job__body">
                <div className="job__head">
                  <p className="job__role">
                    {j.role} <span>· {j.place}</span>
                  </p>
                  <p className="job__years">{j.years}</p>
                </div>
                <p className="job__text">{j.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="exp__side">
          <div className="card edu">
            <p className="edu__title">{t.education}</p>
            {schools.map(({ key, logo }) => ({ ...t.schools[key], key, logo })).map((s) => (
              <div key={s.key} className="edu__row">
                <RoundIcon size={48} logo>
                  <Image src={s.logo} alt="" sizes="48px" />
                </RoundIcon>
                <div className="edu__body">
                  <p className="edu__name">{s.name}</p>
                  <div className="edu__what">
                    <span>{s.what}</span>
                    <span className="edu__done">{t.completed}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="card card--violet cv">
            <Two lead={t.cvLead} rest={t.cvRest} />
            <div>
              <CvButton lang={lang} t={cv} className="pill pill--white">
                <LineIcon name="download" size={16} stroke={2} /> {cv.download}
              </CvButton>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

// Row names are in the dictionary under the same key.
const stack: { key: keyof Dict["stack"]["rows"]; items: [string, BrandIcon | null][] }[] = [
  { key: "web", items: [["Next.js", "nextdotjs"], ["React", "react"], ["TypeScript", "typescript"], ["Tailwind CSS", "tailwindcss"], ["TanStack Query", "reactquery"], ["Framer Motion", "framer"], ["Zod", "zod"], ["Zustand", null], ["i18next", "i18next"], ["Vite", "vite"]] },
  { key: "mobile", items: [["React Native", "react"], ["Expo", "expo"], ["Flutter", "flutter"], ["iOS", "apple"], ["Android", "android"], ["Android TV", "googletv"], ["LG webOS", "lg"], ["Samsung Tizen", "samsung"], ["Electron", "electron"], ["App Store", "appstore"], ["Google Play", "googleplay"]] },
  { key: "backend", items: [["NestJS", "nestjs"], ["Node.js", "nodedotjs"], ["PostgreSQL", "postgresql"], ["Prisma", "prisma"], ["Redis", "redis"], ["Socket.IO", "socketdotio"], ["WebRTC", "webrtc"], ["LiveKit", "livekit"], ["JWT", "jsonwebtokens"], ["Passport", "passport"]] },
  { key: "payments", items: [["Stripe", "stripe"], ["PayPal", "paypal"], ["RevenueCat", "revenuecat"], ["Visa", "visa"], ["Mastercard", "mastercard"], ["3-D Secure", "threedsecure"], ["Payme", "payme"], ["Click", "click"], ["Uzum", "uzum"], ["Rahmat", "rahmat"], ["Uzcard", null], ["Humo", null]] },
  { key: "infra", items: [["Docker", "docker"], ["Vercel", "vercel"], ["Cloudflare", "cloudflare"], ["Fly.io", "flydotio"], ["Supabase", "supabase"], ["Firebase", "firebase"], ["Sentry", "sentry"], ["FFmpeg", "ffmpeg"]] },
  { key: "ai", items: [["Claude API", "claude"], ["Gemini API", "googlegemini"], ["ChatGPT API", "openai"], ["ElevenLabs", "elevenlabs"], ["Whisper", "openai"], ["GigaAM", null], ["Higgsfield", null], ["Kie.ai", null]] },
];

export function Stack({ t }: { t: Dict["stack"] }) {
  return (
    <Section id="stack">
      <H2 lead={t.lead} rest={t.rest} />
      <div className="card stack">
        {stack.map((row) => (
          <div key={row.key} className="stack__row">
            <p className="stack__label">{t.rows[row.key]}</p>
            <div className="chips">
              {row.items.map(([name, icon]) => (
                <Chip key={name} icon={icon ?? undefined}>
                  {name}
                </Chip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

const socials = [
  { label: "Telegram", href: "https://t.me/shoxruxasadovv" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shoxruxasadov" },
  { label: "GitHub", href: "https://github.com/Shoxruxasadov" },
  { label: "Instagram", href: "https://www.instagram.com/shoxruxasadovv" },
];

export function About({ t }: { t: Dict["about"] }) {
  return (
    <Section id="about">
      <div className="about">
        <div className="card about__text">
          <h2 className="about__title">{t.title}</h2>
          <Two size={19} lead={t.lead} rest={t.rest} />
          <p className="about__p">{t.p1}</p>
          <p className="about__p">{t.p2}</p>
          <div className="about__connect">
            <span>{t.connect}</span>
            <div className="chips">
              {socials.map((s) => (
                <a key={s.label} href={s.href} className="chip chip--link" {...external}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        {/* Picture slot: no face photo until Shoxrux sends a new one, so the mark glows here. */}
        <div className="about__picture" aria-hidden="true">
          <div className="dots about__dots" />
          <img src="/images/logo.png" alt="" width={101} height={84} className="about__mark float" />
        </div>
      </div>
    </Section>
  );
}
