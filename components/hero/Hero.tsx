import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries";
import { NightSky } from "./NightSky";
import { HeroStage } from "./HeroStage";
import { AppRim } from "./AppRim";

export function Hero({ lang, t, cv }: { lang: Locale; t: Dict["hero"]; cv: Dict["cv"] }) {
  return (
    <section id="top" className="hero">
      <NightSky />
      <AppRim label={t.rim} />
      <HeroStage lang={lang} t={t} cv={cv} />
    </section>
  );
}
