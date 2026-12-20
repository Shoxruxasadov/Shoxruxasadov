"use client";

import Image from "next/image";
import { useRef, type ReactNode, type SyntheticEvent } from "react";
import { LineIcon } from "@/components/ui";
// The two pages of public/Shoxrux-Asadov-CV.pdf, drawn at 180 dpi with
// `pdftoppm -r 180 -png public/Shoxrux-Asadov-CV.pdf images/cv/cv`.
// Pictures, not the PDF itself: phones do not show a PDF inside a page.
// Draw them again whenever the PDF changes.
import page1 from "@/images/cv/cv-1.png";
import page2 from "@/images/cv/cv-2.png";

const PDF = "/Shoxrux-Asadov-CV.pdf";

/** A "Download CV" button that first shows the CV in a window, with a
 *  download button and a close button in its top right corner. */
export function CvButton({ className, children }: { className: string; children: ReactNode }) {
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
            Shoxrux Asadov <span>· CV, 2 pages</span>
          </p>
          <div className="cv-modal__actions">
            <a href={PDF} download className="cv-modal__btn" aria-label="Download CV" title="Download CV">
              <LineIcon name="download" size={17} stroke={2} />
            </a>
            <button ref={closeBtn} type="button" className="cv-modal__btn" aria-label="Close" title="Close" onClick={close}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        </div>
        <div className="cv-modal__pages">
          <Image src={page1} placeholder="blur" alt="CV, page 1 of 2" sizes="(max-width: 860px) 94vw, 780px" className="cv-modal__page" />
          <Image src={page2} placeholder="blur" alt="CV, page 2 of 2" sizes="(max-width: 860px) 94vw, 780px" className="cv-modal__page" />
        </div>
      </dialog>
    </>
  );
}
