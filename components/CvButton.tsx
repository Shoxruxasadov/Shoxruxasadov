"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState, type ReactNode, type SyntheticEvent } from "react";
import { LineIcon } from "@/components/ui";
import { LangMenu } from "@/components/LangMenu";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionaries";
// The two pages of each CV in public/, drawn 1490 px wide with
// `pdftoppm -png -scale-to-x 1490 -scale-to-y 2105 public/Shoxrux-Asadov-CV.pdf images/cv/cv`
// (and -UZ / -RU into cv-uz, cv-ru). The PDFs are built in Blog/content/cv.
// Pictures, not the PDF itself: phones do not show a PDF inside a page.
// Draw them again whenever a PDF changes.
import en1 from "@/images/cv/cv-1.png";
import en2 from "@/images/cv/cv-2.png";
import uz1 from "@/images/cv/cv-uz-1.png";
import uz2 from "@/images/cv/cv-uz-2.png";
import ru1 from "@/images/cv/cv-ru-1.png";
import ru2 from "@/images/cv/cv-ru-2.png";

// Each language opens and downloads the CV in that language.
const cvs: Record<Locale, { pdf: string; pages: [StaticImageData, StaticImageData] }> = {
  en: { pdf: "/Shoxrux-Asadov-CV.pdf", pages: [en1, en2] },
  uz: { pdf: "/Shoxrux-Asadov-CV-UZ.pdf", pages: [uz1, uz2] },
  ru: { pdf: "/Shoxrux-Asadov-CV-RU.pdf", pages: [ru1, ru2] },
};

/** A "Download CV" button that first shows the CV in a window, with a
 *  download button and a close button in its top right corner. */
export function CvButton({
  lang,
  t,
  className,
  children,
}: {
  lang: Locale;
  t: Dict["cv"];
  className: string;
  children: ReactNode;
}) {
  // The CV opens in the page's language; its own button (left of download)
  // shows it in another language without leaving the page.
  const [cvLang, setCvLang] = useState<Locale>(lang);
  const cv = cvs[cvLang];
  const pages = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function open() {
    const d = dialog.current;
    if (!d) return;
    d.classList.remove("is-closing");
    d.showModal();
    document.documentElement.classList.add("modal-open");
    closeBtn.current?.focus();
  }

  // Plays the closing animation, then closes. Without motion it closes at once.
  function close() {
    const d = dialog.current;
    if (!d?.open || d.classList.contains("is-closing")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close();
    d.classList.add("is-closing");
    d.addEventListener("animationend", () => d.close(), { once: true });
  }

  function onCancel(e: SyntheticEvent) {
    e.preventDefault(); // Esc: close with the animation too
    close();
  }

  return (
    <>
      <button ref={trigger} type="button" className={className} aria-haspopup="dialog" onClick={open}>
        {children}
      </button>
      <dialog
        ref={dialog}
        className="cv-modal"
        aria-labelledby="cv-modal-title"
        onCancel={onCancel}
        onClose={() => {
          document.documentElement.classList.remove("modal-open");
          trigger.current?.focus(); // back to the button that opened it
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close(); // a click on the dark backdrop
        }}
      >
        <div className="cv-modal__bar">
          <p id="cv-modal-title" className="cv-modal__title">
            Shoxrux Asadov <span>· {t.title}</span>
          </p>
          <div className="cv-modal__actions">
            <LangMenu
              lang={cvLang}
              label={t.language}
              className="lang--cv"
              onPick={(l) => {
                setCvLang(l);
                pages.current?.scrollTo({ top: 0 });
              }}
            />
            <a href={cv.pdf} download className="cv-modal__btn" aria-label={t.download} title={t.download}>
              <LineIcon name="download" size={17} stroke={2} />
            </a>
            <button ref={closeBtn} type="button" className="cv-modal__btn" aria-label={t.close} title={t.close} onClick={close}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
        <div ref={pages} className="cv-modal__pages">
          {cv.pages.map((page, i) => (
            <Image
              key={`${cvLang}-${i}`}
              src={page}
              placeholder="blur"
              alt={t.pages[i]}
              sizes="(max-width: 860px) 94vw, 780px"
              className="cv-modal__page"
            />
          ))}
        </div>
      </dialog>
    </>
  );
}
