import { H2, LineIcon, RoundIcon, Section, Two, type LineIconName } from "@/components/ui";

const services: { icon: LineIconName; lead: string; rest: string }[] = [
  { icon: "globe", lead: "Websites and web apps.", rest: "Company sites, landing pages, dashboards and admin panels on Next.js. Fast, multilingual, ready for search." },
  { icon: "phone", lead: "Mobile apps.", rest: "iOS and Android with React Native and Expo, from the first screen to the store release." },
  { icon: "server", lead: "Backend and APIs.", rest: "NestJS, PostgreSQL and Prisma. Sign-in, payments, file storage, real-time chat and voice rooms." },
  { icon: "tv", lead: "TV and desktop apps.", rest: "Android TV, LG webOS and Samsung Tizen, plus desktop apps with Electron." },
  { icon: "rocket", lead: "MVP for startups.", rest: "From an idea to a working product: backend, web and mobile from one team, through HyperHeadz LLC." },
  { icon: "spark", lead: "AI features.", rest: "Claude, ChatGPT and Gemini inside your product: assistants, photo recognition, smart search. Voice with ElevenLabs, Whisper and GigaAM." },
  { icon: "video", lead: "AI video.", rest: "Videos for your product and social media, made with Higgsfield and Kie.ai." },
];

export function Services() {
  return (
    <Section id="services">
      <H2 lead="What I can build for you." rest="From one landing page to a whole product." />
      <div className="grid grid--260">
        {services.map((s) => (
          <article key={s.lead} className="card service">
            <RoundIcon>
              <LineIcon name={s.icon} />
            </RoundIcon>
            <Two size={17} lead={s.lead} rest={s.rest} />
          </article>
        ))}
        <article className="card service service--price">
          <Two
            size={17}
            lead="Pricing is individual."
            rest="Every project is different. Tell me what you need, and we agree on scope, timeline and price together."
          />
          <div className="push-down">
            <a href="#contact" className="pill pill--white">
              Start a project
            </a>
          </div>
        </article>
      </div>
    </Section>
  );
}
