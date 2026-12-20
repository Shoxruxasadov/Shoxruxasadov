import { NightSky } from "./NightSky";
import { HeroStage } from "./HeroStage";
import { AppRim } from "./AppRim";

export function Hero() {
  return (
    <section id="top" className="hero">
      <NightSky />
      <AppRim />
      <HeroStage />
    </section>
  );
}
