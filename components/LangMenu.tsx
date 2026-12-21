"use client";

import { useEffect, useId, useRef, useState } from "react";
import { localeNames, localePath, locales, type Locale } from "@/lib/i18n";

/**
 * The language button (variant A, chosen by Shoxrux on 2026-12-21): a globe,
 * the language code and a chevron; in the header on phones only the globe.
 * It opens a small glass list of the three languages.
 *
 * In the header choosing one opens that language's page at the section you
 * were reading (hash). In the CV window (onPick) it only switches the CV.
 */
export function LangMenu({
  lang,
  label,
  hash = "",
  onPick,
  className,
}: {
  lang: Locale;
  label: string;
  hash?: string;
  onPick?: (lang: Locale) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  // Closes on a click or tap outside, and on Esc (focus goes back to the button).
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Inside the CV window, Esc closes only the list, not the window.
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open]);

  return (
    <div ref={root} className={["lang", open && "is-open", className].filter(Boolean).join(" ")}>
      <button
        ref={button}
        type="button"
        className="lang__btn"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${localeNames[lang]}`}
        onClick={() => setOpen((o) => !o)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9s1.3-6.3 3.8-9z" />
        </svg>
        <span className="lang__code" aria-hidden="true">
          {lang.toUpperCase()}
        </span>
        <svg className="lang__chev" aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <ul id={listId} className="lang__list" hidden={!open}>
        {locales.map((l) => {
          const current = l === lang;
          const inner = (
            <>
              <span className="lang__item-code" aria-hidden="true">
                {l.toUpperCase()}
              </span>
              {localeNames[l]}
              {current ? (
                <svg className="lang__check" aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
              ) : null}
            </>
          );
          return (
            <li key={l}>
              {onPick ? (
                <button
                  type="button"
                  lang={l}
                  aria-pressed={current}
                  className={current ? "is-current" : undefined}
                  onClick={() => {
                    onPick(l);
                    setOpen(false);
                    button.current?.focus();
                  }}
                >
                  {inner}
                </button>
              ) : (
                <a
                  href={localePath(l) + hash}
                  hrefLang={l}
                  lang={l}
                  aria-current={current ? "page" : undefined}
                  className={current ? "is-current" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
