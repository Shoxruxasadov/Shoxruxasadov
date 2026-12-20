"use client";

import { memo, useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { CvButton } from "@/components/CvButton";
import { brandIcons, type BrandIcon } from "@/lib/brand-icons";
import { armKeySound, isKeySoundOn, playKey, subscribeKeySound, toggleKeySound } from "@/lib/key-sound";

type Key = "web" | "ios" | "android" | "tv" | "lg" | "desktop" | "nest" | "pg" | "redis" | "sock" | "prisma";
type Lights = readonly Key[] | "all" | "none";

// Each headline word lights up the tiles it is about.
const words: { text: string; lights: Lights }[] = [
  { text: "web app.", lights: ["web"] },
  { text: "iOS app.", lights: ["ios"] },
  { text: "Android app.", lights: ["android"] },
  { text: "TV app.", lights: ["tv", "lg"] },
  { text: "desktop app.", lights: ["desktop"] },
  { text: "backend.", lights: ["nest", "pg", "redis", "sock", "prisma"] },
  { text: "whole product.", lights: "all" },
];

const platforms: { key: Key; label: string; icon: BrandIcon; bg: string; fg: string }[] = [
  { key: "web", label: "Web", icon: "nextdotjs", bg: "linear-gradient(160deg, #22222a, #08080b)", fg: "#ffffff" },
  { key: "ios", label: "iOS", icon: "apple", bg: "linear-gradient(160deg, #ffffff, #d9d9e2)", fg: "#111114" },
  { key: "android", label: "Android", icon: "android", bg: "linear-gradient(160deg, #6ef0a6, #22b061)", fg: "#ffffff" },
  { key: "tv", label: "Android TV", icon: "googletv", bg: "linear-gradient(160deg, #ffffff, #dfe3ee)", fg: "#1a73e8" },
  { key: "lg", label: "LG webOS", icon: "lg", bg: "linear-gradient(160deg, #d3246a, #85002f)", fg: "#ffffff" },
  { key: "desktop", label: "Desktop", icon: "electron", bg: "linear-gradient(160deg, #464c66, #1f222c)", fg: "#9feaf9" },
];

const backend: { key: Key; label: string; icon: BrandIcon; fg: string }[] = [
  { key: "nest", label: "NestJS", icon: "nestjs", fg: "#e0234e" },
  { key: "pg", label: "PostgreSQL", icon: "postgresql", fg: "#6b9be0" },
  { key: "redis", label: "Redis", icon: "redis", fg: "#ff5a47" },
  { key: "sock", label: "Socket.IO", icon: "socketdotio", fg: "#ffffff" },
  { key: "prisma", label: "Prisma", icon: "prisma", fg: "#ffffff" },
];

// Typing rhythm, in milliseconds.
const HOLD = 1800; // a finished word stays this long
const HOLD_LAST = 3000; // "whole product." stays longer
const GAP = 280; // empty line between deleting and typing
const deleteDelay = () => 55 + Math.random() * 30;
const isCapital = (ch: string) => ch !== ch.toLowerCase();
const typeDelay = (ch: string) => 70 + Math.random() * 85 + (ch === " " ? 60 : 0) + (isCapital(ch) ? 35 : 0);

function BrandMark({ icon, color }: { icon: BrandIcon; color: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={brandIcons[icon]} fill={color} />
    </svg>
  );
}

/**
 * The last word of the headline. It is deleted with backspace and the next word
 * is typed key by key, with a keyboard click for every key.
 */
function TypedWord({ onLights }: { onLights: (lights: Lights) => void }) {
  const [text, setText] = useState(words[0].text);
  const [busy, setBusy] = useState(false); // keys are being pressed: the caret stops blinking
  const [still, setStill] = useState(false); // reduced motion: no typing, no caret

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const headline = document.querySelector(".hero__title");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let inView = true;
    let waiting = false; // a key came due while the headline was off screen or the tab hidden
    let index = 0;
    let shown = words[0].text;
    let phase: "hold" | "delete" | "type" = "hold";

    const later = (ms: number) => {
      timer = setTimeout(step, ms);
    };

    function step() {
      if (!inView || document.hidden) {
        waiting = true;
        return;
      }
      if (phase === "hold") {
        phase = "delete";
        setBusy(true);
      }
      if (phase === "delete") {
        if (shown.length > 0) {
          shown = shown.slice(0, -1);
          setText(shown);
          playKey("back");
          return later(deleteDelay());
        }
        phase = "type";
        index = (index + 1) % words.length;
        onLights("none");
        return later(GAP);
      }
      const target = words[index].text;
      const ch = target[shown.length];
      shown += ch;
      setText(shown);
      if (shown.length === 1) onLights(words[index].lights);
      playKey(ch === " " ? "space" : "key");
      if (shown.length < target.length) return later(typeDelay(target[shown.length]));
      phase = "hold";
      setBusy(false);
      later(index === words.length - 1 ? HOLD_LAST : HOLD);
    }

    const resume = () => {
      if (waiting && inView && !document.hidden) {
        waiting = false;
        step();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      resume();
    });
    if (headline) observer.observe(headline);
    document.addEventListener("visibilitychange", resume);

    const sync = () => {
      clearTimeout(timer);
      waiting = false;
      if (motion.matches) {
        index = words.length - 1;
        shown = words[index].text;
        phase = "hold";
        setText(shown);
        setBusy(false);
        setStill(true);
        onLights("all");
        return;
      }
      setStill(false);
      // finish a word that was cut off, otherwise wait and start the next one
      phase = shown === words[index].text ? "hold" : "type";
      later(phase === "hold" ? HOLD : 0);
    };

    sync();
    motion.addEventListener("change", sync);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", resume);
      motion.removeEventListener("change", sync);
    };
  }, [onLights]);

  return (
    <span className={`typed${busy ? " is-busy" : ""}${still ? " is-still" : ""}`} aria-hidden="true">
      {text}
      <span className="caret" />
    </span>
  );
}

function SoundToggle() {
  const on = useSyncExternalStore(subscribeKeySound, isKeySoundOn, () => false);

  useEffect(() => {
    // The first click or key press anywhere lets the browser play the sound.
    const arm = (event: Event) => {
      if (event.target instanceof Element && event.target.closest("[data-sound-toggle]")) return;
      armKeySound();
    };
    document.addEventListener("click", arm);
    document.addEventListener("keydown", arm);
    return () => {
      document.removeEventListener("click", arm);
      document.removeEventListener("keydown", arm);
    };
  }, []);

  return (
    <button
      type="button"
      className="sound-btn"
      data-sound-toggle=""
      aria-pressed={on}
      aria-label="Keyboard sound"
      title={on ? "Mute the keyboard sound" : "Play the keyboard sound"}
      onClick={toggleKeySound}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 5 6 9H3v6h3l5 4V5z" />
        {on ? (
          <>
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </>
        ) : (
          <>
            <path d="m16 9.5 5 5" />
            <path d="m21 9.5-5 5" />
          </>
        )}
      </svg>
    </button>
  );
}

const Orbit = memo(function Orbit({ lights }: { lights: Lights }) {
  const isLit = (key: Key) => lights === "all" || (lights !== "none" && lights.includes(key));

  return (
    <div
      className="orb"
      role="img"
      aria-label="TypeScript at the centre, with web, iOS, Android, TV, desktop and backend around it"
    >
      <div className="orb__glow" aria-hidden="true" />
      <div className="orb__plane">
        <div className="orb__dots" aria-hidden="true" />
        <div className="orb__inner-glow" aria-hidden="true" />
        <div className="ring ring--out">
          {platforms.map((p, i) => {
            const angle = { "--a": `${i * 60}deg`, "--r": "47cqw" } as CSSProperties;
            return (
              <div key={p.key} className="sat" style={angle}>
                <div className="face" style={angle}>
                  <div className={`tile${isLit(p.key) ? " is-lit" : ""}`} style={{ background: p.bg }} title={p.label}>
                    <BrandMark icon={p.icon} color={p.fg} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="ring ring--in">
          {backend.map((b, i) => {
            const angle = { "--a": `${i * 72 + 36}deg`, "--r": "26cqw" } as CSSProperties;
            return (
              <div key={b.key} className="sat" style={angle}>
                <div className="face" style={angle}>
                  <div className={`tile tile--chip${isLit(b.key) ? " is-lit" : ""}`} title={b.label}>
                    <BrandMark icon={b.icon} color={b.fg} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="core">
          <div className="cube">
            <span className="cube__shine" aria-hidden="true" />
            <span className="cube__label">TS</span>
          </div>
        </div>
      </div>
    </div>
  );
});

export function HeroStage() {
  const [lights, setLights] = useState<Lights>(words[0].lights);

  return (
    <div className="hero__inner">
      <div className="hero__text">
        <p className="badge">
          <span className="badge__dot" aria-hidden="true" />
          <span>
            Available for new projects<span className="badge__where"> · Tashkent, UTC+5</span>
          </span>
        </p>
        <h1 className="hero__title">
          <span className="hero__title-line">I build your</span>
          <span className="sr-only">whole product.</span>
          <TypedWord onLights={setLights} />
        </h1>
        <p className="hero__lead">
          <strong>Shoxrux Asadov, TypeScript full-stack engineer.</strong> One language from the database to the TV.
          Founder of MovieGo, a streaming service on 7 platforms.
        </p>
        <div className="hero__buttons">
          <a href="#contact" className="pill pill--white">
            Start a project
          </a>
          <CvButton className="pill pill--dark">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 4v11" />
              <path d="M7 10l5 5 5-5" />
              <path d="M5 20h14" />
            </svg>
            Download CV
          </CvButton>
          <SoundToggle />
        </div>
      </div>

      <div className="hero__art">
        <Orbit lights={lights} />
      </div>
    </div>
  );
}
