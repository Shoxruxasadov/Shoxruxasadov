"use client";

import { useEffect, useRef, useState } from "react";
import { LangMenu } from "@/components/LangMenu";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries";

// Each link lights up from the first section it covers until the next link's
// section starts. Work covers MovieGo, the apps and the websites; About starts
// at the experience, since experience and the stack are about Shoxrux too.
// Their words come from the dictionary, in this order.
const links = [
  { href: "#work", from: "work" },
  { href: "#services", from: "services" },
  { href: "#about", from: "experience" },
  { href: "#writing", from: "writing" },
  { href: "#contact", from: "contact" },
];

type Mark = { left: number; width: number; on: boolean };

export function Header({ lang, t }: { lang: Locale; t: Dict["nav"] }) {
  const [active, setActive] = useState(-1); // -1: the hero, no link lit
  const [mark, setMark] = useState<Mark>({ left: 0, width: 0, on: false });
  const refs = useRef<(HTMLAnchorElement | null)[]>([]);
  const header = useRef<HTMLElement>(null);

  // The dark band behind the header is clear at the top of the page, so the
  // night sky shows round the glass bar, and comes in over the first 80px of
  // scroll, before the hero's words reach it (Shoxrux, 2026-12-21: the band
  // hid the sky on both sides of the bar when nothing was under it).
  useEffect(() => {
    let frame = 0;
    const paint = () => {
      frame = 0;
      header.current?.style.setProperty("--band", String(Math.min(1, window.scrollY / 80)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // The active section is the last one whose top has passed a reading line
  // a third of the way down the window. At the very bottom it is Contact,
  // which is too short to reach the line.
  //
  // A click on an in-page link moves the pill straight to where the page is
  // going, and the reading line waits until the smooth scroll has stopped;
  // otherwise the pill would hop over every section on the way.
  useEffect(() => {
    let frame = 0;
    let held = false;
    let timer = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let next = -1;
      if (atBottom) next = links.length - 1;
      else
        links.forEach((link, i) => {
          const el = document.getElementById(link.from);
          if (el && el.getBoundingClientRect().top <= line) next = i;
        });
      setActive(next);
    };
    const release = () => {
      held = false;
      update();
    };
    // Released once no scroll event has come for a moment.
    const holdFor = (ms: number) => {
      clearTimeout(timer);
      timer = window.setTimeout(release, ms);
    };
    const onScroll = () => {
      if (held) return holdFor(150);
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const target = a && document.getElementById(a.getAttribute("href")!.slice(1));
      if (!target) return;
      // The link of the last section that starts at or above the target.
      const top = target.getBoundingClientRect().top;
      let next = -1;
      links.forEach((link, i) => {
        const el = document.getElementById(link.from);
        if (el && el.getBoundingClientRect().top <= top + 1) next = i;
      });
      setActive(next);
      held = true;
      holdFor(400); // in case the page does not need to move at all
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // The glass pill slides under the active link. With no active link it fades
  // out where it is, so it slides in from there next time.
  useEffect(() => {
    const place = () => {
      const el = refs.current[active];
      setMark((m) => (el ? { left: el.offsetLeft, width: el.offsetWidth, on: true } : { ...m, on: false }));
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <header ref={header} className="site-header">
      <nav className="nav" aria-label={t.label}>
        <a href="#top" className="nav__brand">
          <img src="/images/logo.png" alt="" width={24} height={20} />
          <span>Shoxrux Asadov</span>
        </a>
        <div className="nav__links">
          <span
            className="nav__mark"
            aria-hidden="true"
            style={{ transform: `translateX(${mark.left}px)`, width: mark.width, opacity: mark.on ? 1 : 0 }}
          />
          {links.map((link, i) => (
            <a
              key={link.href}
              ref={(el) => {
                refs.current[i] = el;
              }}
              href={link.href}
              className={i === active ? "is-active" : undefined}
              aria-current={i === active ? "location" : undefined}
            >
              {t.links[i]}
            </a>
          ))}
        </div>
        <div className="nav__end">
          {/* Another language opens at the section being read. */}
          <LangMenu lang={lang} label={t.language} hash={active >= 0 ? links[active].href : ""} />
          <a href="#contact" className="pill pill--white pill--sm">
            {t.start}
          </a>
        </div>
      </nav>
    </header>
  );
}
