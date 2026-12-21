import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Hero } from "@/components/hero/Hero";
import { Stats, MovieGo, Sites } from "@/components/sections/Work";
import { Apps } from "@/components/sections/Apps";
import { Services } from "@/components/sections/Services";
import { Experience, Stack, About } from "@/components/sections/About";
import { Writing, Contact, Footer } from "@/components/sections/Contact";
import { hasLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <Header lang={lang} t={t.nav} />
      <main>
        <Hero lang={lang} t={t.hero} cv={t.cv} />
        <Stats t={t.stats} />
        <MovieGo t={t.movieGo} />
        <Apps t={t.apps} />
        <Sites t={t.sites} />
        <Services t={t.services} />
        <Experience lang={lang} t={t.experience} cv={t.cv} />
        <Stack t={t.stack} />
        <About t={t.about} />
        <Writing t={t.writing} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
    </>
  );
}
