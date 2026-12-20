import { NightSky } from "./NightSky";
import { HeroStage } from "./HeroStage";

export function Hero() {
  return (
    <section id="top" className="hero">
      <NightSky />
      <HeroStage />
    </section>
  );
}
