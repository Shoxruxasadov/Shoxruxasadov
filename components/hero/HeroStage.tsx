"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { CvButton } from "@/components/CvButton";
import { armKeySound, isKeySoundOn, playKey, subscribeKeySound, toggleKeySound } from "@/lib/key-sound";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries";

// Typing rhythm, in milliseconds.
const HOLD = 1800; // a finished word stays this long
const HOLD_LAST = 3000; // the last word ("whole product.") stays longer
const GAP = 280; // empty line between deleting and typing
const deleteDelay = () => 55 + Math.random() * 30;
const isCapital = (ch: string) => ch !== ch.toLowerCase();
const typeDelay = (ch: string) => 70 + Math.random() * 85 + (ch === " " ? 60 : 0) + (isCapital(ch) ? 35 : 0);

/**
 * The last word of the headline. It is deleted with backspace and the next word
 * is typed key by key, with a keyboard click for every key.
 */
function TypedWord({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);
  const [busy, setBusy] = useState(false); // keys are being pressed: the caret stops blinking
  const [still, setStill] = useState(false); // reduced motion: no typing, no caret

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const headline = document.querySelector(".hero__title");
    let timer: ReturnType<typeof setTimeout> | undefined;
    let inView = true;
    let waiting = false; // a key came due while the headline was off screen or the tab hidden
    let index = 0;
    let shown = words[0];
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
        return later(GAP);
      }
      const target = words[index];
      const ch = target[shown.length];
      shown += ch;
      setText(shown);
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
        shown = words[index];
        phase = "hold";
        setText(shown);
        setBusy(false);
        setStill(true);
        return;
      }
      setStill(false);
      // finish a word that was cut off, otherwise wait and start the next one
      phase = shown === words[index] ? "hold" : "type";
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
  }, [words]);

  return (
    <span className={`typed${busy ? " is-busy" : ""}${still ? " is-still" : ""}`} aria-hidden="true">
      {text}
      <span className="caret" />
    </span>
  );
}

function SoundToggle({ t }: { t: Dict["hero"] }) {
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
      aria-label={t.sound}
      title={on ? t.soundMute : t.soundPlay}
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

export function HeroStage({ lang, t, cv }: { lang: Locale; t: Dict["hero"]; cv: Dict["cv"] }) {
  // The typed word never wraps, so on a narrow screen the headline shrinks
  // until the longest word fits (Russian words are long).
  const longest = Math.max(...t.words.map((w) => w.length));

  // The twinkling stars repaint on the main thread: rest them, and the apps
  // on the rim, while the hero is off screen.
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => hero.classList.toggle("is-away", !entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hero__inner">
      <div className="hero__text">
        <p className="badge">
          <span className="badge__dot" aria-hidden="true" />
          <span>
            {t.available}
            <span className="badge__where"> · {t.where}</span>
          </span>
        </p>
        <h1 className="hero__title" style={{ "--chars": longest } as CSSProperties}>
          <span className="hero__title-line">{t.before}</span>
          <span className="sr-only">{t.words[t.words.length - 1]}</span>
          <TypedWord words={t.words} />
        </h1>
        <p className="hero__lead">
          <strong>{t.leadStrong}</strong> {t.lead}
        </p>
        <div className="hero__buttons">
          <a href="#contact" className="pill pill--white">
            {t.start}
          </a>
          <CvButton lang={lang} t={cv} className="pill pill--dark">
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
            {t.cv}
          </CvButton>
          <SoundToggle t={t} />
        </div>
      </div>
    </div>
  );
}
