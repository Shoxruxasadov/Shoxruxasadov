import { Header } from "@/components/Header";
import { Hero } from "@/components/hero/Hero";
import { Stats, MovieGo, Sites } from "@/components/sections/Work";
import { Apps } from "@/components/sections/Apps";
import { Services } from "@/components/sections/Services";
import { Experience, Stack, About } from "@/components/sections/About";
import { Writing, Contact, Footer } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <MovieGo />
        <Apps />
        <Sites />
        <Services />
        <Experience />
        <Stack />
        <About />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
