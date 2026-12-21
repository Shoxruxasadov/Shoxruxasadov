// Every word on the page, in English. uz.ts and ru.ts have the same shape
// (the Dict type makes sure nothing is missing). Facts must be the same in
// all three: change a number here, change it there too.

export const en = {
  meta: {
    title: "Shoxrux Asadov · TypeScript full-stack engineer",
    description:
      "TypeScript full-stack engineer from Tashkent, Uzbekistan. Web, mobile, TV and desktop apps with their backends, in one language. Founder of MovieGo.",
    ogLocale: "en_US",
  },
  nav: {
    label: "Main",
    // Work, Services, About, Writing, Contact
    links: ["Work", "Services", "About", "Writing", "Contact"],
    start: "Start a project",
    language: "Language",
  },
  hero: {
    available: "Available for new projects",
    where: "Tashkent, UTC+5",
    // The headline: the first line, then a word that is typed and deleted.
    // The last word stays longest and is what screen readers hear.
    before: "I build your",
    words: ["web app.", "iOS app.", "Android app.", "TV app.", "desktop app.", "backend.", "whole product."],
    leadStrong: "Shoxrux Asadov, TypeScript full-stack engineer.",
    lead: "One language from the database to the TV. Founder of MovieGo, a streaming service on 7 platforms.",
    start: "Start a project",
    cv: "Download CV",
    sound: "Keyboard sound",
    soundMute: "Mute the keyboard sound",
    soundPlay: "Play the keyboard sound",
    rim: "Apps I have built",
  },
  cv: {
    title: "CV, 2 pages",
    download: "Download CV",
    close: "Close",
    language: "CV language",
    pages: ["CV, page 1 of 2", "CV, page 2 of 2"],
  },
  stats: {
    label: "In numbers",
    items: [
      { n: "3+", label: "years shipping to production" },
      { n: "7", label: "platforms for MovieGo" },
      { n: "100+", label: "apps and websites shipped" },
      { n: "50K+", label: "downloads of Avto Test" },
    ],
  },
  movieGo: {
    lead: "MovieGo.",
    rest: "My own streaming service, on every screen.",
    role: "Founder, 2024 to now.",
    text: "A streaming service with watch-together rooms and voice chat, on web, iOS, Android, Android TV, Apple TV, Samsung Tizen, LG webOS and desktop.",
    facts: [
      { n: "2,500", label: "commits" },
      { n: "+380", label: "API endpoints" },
      { n: "7", label: "platforms" },
    ],
    visit: "Visit moviego.uz",
    appStore: "MovieGo on the App Store",
    googlePlay: "MovieGo on Google Play",
    tvAlt: "MovieGo on Android TV",
    webAlt: "MovieGo website",
    phoneAlt: "MovieGo on iPhone",
  },
  apps: {
    lead: "Apps on the stores.",
    rest: "AI apps, a catering service and a driving exam trainer.",
    tabs: "Apps",
    overview: "Overview",
    year: "Year",
    builtWith: "Built with",
    store: "Store",
    soon: "Coming soon",
    nda: "Details under NDA",
    underNda: "Under NDA",
    shotAlt: "{name} screenshot",
    desc: {
      teamlunch: "Catering for teams, plus an app for restaurants.",
      calway: "AI calorie counter from a photo of your meal.",
      plantus: "AI plant identifier with care guides.",
      antiqpro: "AI antique identifier with price estimates.",
      cointerest: "AI coin identifier: value, grade and history.",
      gardenz: "Garden planner with a planting calendar and reminders.",
      speakem: "Details under NDA.",
      avtotest: "Driving exam practice, 50K+ downloads.",
      moviego: "A streaming service with watch-together rooms and voice chat.",
      lorenzon: "A music streaming service, similar to Spotify.",
    },
  },
  sites: {
    lead: "Websites and web apps.",
    rest: "Fast, multilingual and ready for search.",
    shotAlt: "{name} website",
    private: "Private",
    text: {
      asmira: "Website for a law firm in Bukhara, in Uzbek and Russian.",
      kk: "Website for a US trucking company, with a driver application form.",
      lorenzon: "Music streaming service, similar to Spotify.",
    },
  },
  services: {
    lead: "What I can build for you.",
    rest: "From one landing page to a whole product.",
    // In the order of the icons: globe, phone, server, tv, rocket, spark, video
    items: [
      {
        lead: "Websites and web apps.",
        rest: "Company sites, landing pages, dashboards and admin panels on Next.js. Fast, multilingual, ready for search.",
      },
      { lead: "Mobile apps.", rest: "iOS and Android with React Native and Expo, from the first screen to the store release." },
      {
        lead: "Backend and APIs.",
        rest: "NestJS, PostgreSQL and Prisma. Sign-in, payments, file storage, real-time chat and voice rooms.",
      },
      { lead: "TV and desktop apps.", rest: "Android TV, LG webOS and Samsung Tizen, plus desktop apps with Electron." },
      {
        lead: "MVP for startups.",
        rest: "From an idea to a working product: backend, web and mobile from one team, through HyperHeadz LLC.",
      },
      {
        lead: "AI features.",
        rest: "Claude, ChatGPT and Gemini inside your product: assistants, photo recognition, smart search. Voice with ElevenLabs, Whisper and GigaAM.",
      },
      { lead: "AI video.", rest: "Videos for your product and social media, made with Higgsfield and Kie.ai." },
    ],
    priceLead: "Pricing is individual.",
    priceRest: "Every project is different. Tell me what you need, and we agree on scope, timeline and price together.",
    start: "Start a project",
  },
  experience: {
    lead: "Experience.",
    rest: "Three years of shipping to production, now through my own company.",
    jobs: {
      hh: {
        years: "Now",
        role: "Full-Stack Developer",
        place: "Freelance",
        text: "Mobile apps, websites and backends for clients, including five apps for 2givers in Germany. Contracts through my company, HyperHeadz LLC.",
      },
      webnum: {
        years: "2025 to 2026",
        role: "Full-Stack Developer",
        place: "Webnum",
        text: "Full-stack: NestJS backends for client projects, AI mobile apps for the App Store with Supabase backends, and a Next.js admin dashboard.",
      },
      regular: {
        years: "2023 to 2024",
        role: "Frontend Teacher",
        place: "Regular IT School",
        text: "Taught HTML, CSS and JavaScript to the school’s students, and built the school’s landing page.",
      },
      empire: { years: "First half of 2023", role: "Frontend Developer", place: "Empire Soft", text: "Internship." },
    },
    education: "Education",
    schools: {
      tuit: { name: "Tashkent University of Information Technologies", what: "Bachelor’s, Software Engineering" },
      shift: { name: "Shift Academy", what: "Web Developer course" },
    },
    completed: "Completed",
    cvLead: "The full CV.",
    cvRest: "Two pages, in English, with every project and link.",
  },
  stack: {
    lead: "One language, every layer.",
    rest: "Every tool here shipped in a finished project.",
    rows: {
      web: "Web",
      mobile: "Mobile, TV & desktop",
      backend: "Backend & real-time",
      payments: "Payments",
      infra: "Infrastructure",
      ai: "AI, voice & video",
    },
  },
  about: {
    title: "Hi, I’m Shoxrux.",
    lead: "A TypeScript full-stack engineer from Tashkent, Uzbekistan.",
    rest: "I design the backend, build the web and ship the apps, from the first commit to the App Store and Google Play release.",
    p1: "I founded MovieGo, a streaming service on 7 platforms, and I take client work through my company, HyperHeadz LLC. Founders and teams abroad get one person who can build the whole product.",
    p2: "I also write developer news in Uzbek on Telegram and Instagram.",
    connect: "Let’s connect",
  },
  writing: {
    lead: "Writing.",
    rest: "I share developer news in Uzbek.",
    tgLead: "Telegram channel.",
    tgRest: "Developer news in Uzbek.",
    igLead: "Instagram.",
    igRest: "Developer news in Uzbek. 6,058 followers.",
  },
  contact: {
    lead: "Have a project?",
    rest: "Let’s build it.",
    email: "Write an email",
  },
  footer: {
    company: "HyperHeadz LLC",
  },
};

export type Dict = typeof en;
