import Image, { type StaticImageData } from "next/image";
import { Chip, H2, LineIcon, RoundIcon, Section, Two, external } from "@/components/ui";
import type { BrandIcon } from "@/lib/brand-icons";
import { CvButton } from "@/components/CvButton";
import hh from "@/images/logos/logo-hh-icon.jpg";
import webnum from "@/images/logos/logo-webnum.png";
import regular from "@/images/logos/logo-regular.png";
import empire from "@/images/logos/logo-empire.png";
import tuit from "@/images/logos/logo-tuit.png";
import shift from "@/images/logos/logo-shift.png";

// Work history lists companies only: MovieGo, 2givers and Comnet are projects.
const jobs: { logo: StaticImageData; years: string; role: string; place: string; text: string }[] = [
  { logo: hh, years: "Now", role: "Full-Stack Developer", place: "Freelance", text: "Mobile apps, websites and backends for clients, including five apps for 2givers in Germany. Contracts through my company, HyperHeadz LLC." },
  { logo: webnum, years: "2025 to 2026", role: "Full-Stack Developer", place: "Webnum", text: "Full-stack: NestJS backends for client projects, AI mobile apps for the App Store with Supabase backends, and a Next.js admin dashboard." },
  { logo: regular, years: "2023 to 2024", role: "Frontend Teacher", place: "Regular IT School", text: "Taught HTML, CSS and JavaScript to the school’s students, and built the school’s landing page." },
  { logo: empire, years: "First half of 2023", role: "Frontend Developer", place: "Empire Soft", text: "Internship." },
];

// Only the TUIT bachelor's and Shift Academy.
const schools = [
  { logo: tuit, name: "Tashkent University of Information Technologies", what: "Bachelor’s, Software Engineering" },
  { logo: shift, name: "Shift Academy", what: "Web Developer course" },
];

export function Experience() {
  return (
    <Section id="experience">
      <H2 lead="Experience." rest="Three years of shipping to production, now through my own company." />
      <div className="exp">
        <div className="card exp__jobs">
          {jobs.map((j) => (
            <div key={j.place} className="job">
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
            <p className="edu__title">Education</p>
            {schools.map((s) => (
              <div key={s.name} className="edu__row">
                <RoundIcon size={48} logo>
                  <Image src={s.logo} alt="" sizes="48px" />
                </RoundIcon>
                <div className="edu__body">
                  <p className="edu__name">{s.name}</p>
                  <div className="edu__what">
                    <span>{s.what}</span>
                    <span className="edu__done">Completed</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="card card--violet cv">
            <Two lead="The full CV." rest="Two pages, in English, with every project and link." />
            <div>
              <CvButton className="pill pill--white">
                <LineIcon name="download" size={16} stroke={2} /> Download CV
              </CvButton>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

const stack: { label: string; items: [string, BrandIcon | null][] }[] = [
  { label: "Web", items: [["Next.js", "nextdotjs"], ["React", "react"], ["TypeScript", "typescript"], ["Tailwind CSS", "tailwindcss"], ["TanStack Query", "reactquery"], ["Framer Motion", "framer"], ["Zod", "zod"], ["Zustand", null], ["i18next", "i18next"], ["Vite", "vite"]] },
  { label: "Mobile, TV & desktop", items: [["React Native", "react"], ["Expo", "expo"], ["Flutter", "flutter"], ["iOS", "apple"], ["Android", "android"], ["Android TV", "googletv"], ["LG webOS", "lg"], ["Samsung Tizen", "samsung"], ["Electron", "electron"], ["App Store", "appstore"], ["Google Play", "googleplay"]] },
  { label: "Backend & real-time", items: [["NestJS", "nestjs"], ["Node.js", "nodedotjs"], ["PostgreSQL", "postgresql"], ["Prisma", "prisma"], ["Redis", "redis"], ["Socket.IO", "socketdotio"], ["WebRTC", "webrtc"], ["LiveKit", "livekit"], ["JWT", "jsonwebtokens"], ["Passport", "passport"]] },
  { label: "Payments", items: [["Stripe", "stripe"], ["PayPal", "paypal"], ["RevenueCat", "revenuecat"], ["Visa", "visa"], ["Mastercard", "mastercard"], ["3-D Secure", "threedsecure"], ["Payme", "payme"], ["Click", "click"], ["Uzum", "uzum"], ["Rahmat", "rahmat"], ["Uzcard", null], ["Humo", null]] },
  { label: "Infrastructure", items: [["Docker", "docker"], ["Vercel", "vercel"], ["Cloudflare", "cloudflare"], ["Fly.io", "flydotio"], ["Supabase", "supabase"], ["Firebase", "firebase"], ["Sentry", "sentry"], ["FFmpeg", "ffmpeg"]] },
  { label: "AI, voice & video", items: [["Claude API", "claude"], ["Gemini API", "googlegemini"], ["ChatGPT API", "openai"], ["ElevenLabs", "elevenlabs"], ["Whisper", "openai"], ["GigaAM", null], ["Higgsfield", null], ["Kie.ai", null]] },
];

export function Stack() {
  return (
    <Section id="stack">
      <H2 lead="One language, every layer." rest="Every tool here shipped in a finished project." />
      <div className="card stack">
        {stack.map((row) => (
          <div key={row.label} className="stack__row">
            <p className="stack__label">{row.label}</p>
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

export function About() {
  return (
    <Section id="about">
      <div className="about">
        <div className="card about__text">
          <h2 className="about__title">Hi, I’m Shoxrux.</h2>
          <Two
            size={19}
            lead="A TypeScript full-stack engineer from Tashkent, Uzbekistan."
            rest="I design the backend, build the web and ship the apps, from the first commit to the App Store and Google Play release."
          />
          <p className="about__p">
            I founded MovieGo, a streaming service on 7 platforms, and I take client work through my company, HyperHeadz LLC.
            Founders and teams abroad get one person who can build the whole product.
          </p>
          <p className="about__p">I also write developer news in Uzbek on Telegram and Instagram.</p>
          <div className="about__connect">
            <span>Let’s connect</span>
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
