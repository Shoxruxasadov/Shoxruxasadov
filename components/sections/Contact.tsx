import Image from "next/image";
import { Arrow, BrandMark, GlassObject, H2, LineIcon, RoundIcon, Section, Two, external } from "@/components/ui";
import hh from "@/images/logos/logo-hh.png";
import type { Dict } from "@/lib/dictionaries";

export function Writing({ t }: { t: Dict["writing"] }) {
  return (
    <Section id="writing">
      <H2 lead={t.lead} rest={t.rest} />
      <div className="grid grid--320">
        <a href="https://t.me/shoxruxasadovv" className="card link-card" {...external}>
          <RoundIcon>
            {/* Telegram's own mark: the plain paper plane did not read as Telegram */}
            <BrandMark icon="telegram" size={22} />
          </RoundIcon>
          <Two size={20} lead={t.tgLead} rest={t.tgRest} />
          <span className="lnk push-down">
            t.me/shoxruxasadovv <Arrow />
          </span>
        </a>
        <a href="https://www.instagram.com/shoxruxasadovv" className="card link-card" {...external}>
          <RoundIcon>
            <LineIcon name="insta" />
          </RoundIcon>
          <Two size={20} lead={t.igLead} rest={t.igRest} />
          <span className="lnk push-down">
            @shoxruxasadovv <Arrow />
          </span>
        </a>
      </div>
    </Section>
  );
}

const EMAIL = "info@hyperheadz.uz";

export function Contact({ t }: { t: Dict["contact"] }) {
  return (
    <Section id="contact">
      <div className="card cta">
        <div className="dots cta__dots" aria-hidden="true" />
        <div className="cta__inner">
          <GlassObject kind="envelope" width={190} height={158} className="cta__object" />
          <h2 className="cta__title">
            <span className="lead">{t.lead}</span> {t.rest}
          </h2>
          <a href={`mailto:${EMAIL}`} className="cta__email">
            {EMAIL}
          </a>
          <div className="cta__buttons">
            <a href={`mailto:${EMAIL}`} className="pill pill--white">
              {t.email}
            </a>
            <a href="https://t.me/shoxruxasadovv" className="pill pill--dark" {...external}>
              Telegram
            </a>
            <a href="https://www.linkedin.com/in/shoxruxasadov" className="pill pill--dark" {...external}>
              LinkedIn
            </a>
            <a href="https://github.com/Shoxruxasadov" className="pill pill--dark" {...external}>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function Footer({ t }: { t: Dict["footer"] }) {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <a href="#top" className="footer__brand">
          <img src="/images/logo.png" alt="" width={24} height={20} />
          Shoxrux Asadov
        </a>
        <span className="footer__legal">
          <Image src={hh} alt="" width={14} height={17} />
          <span>
            © 2026 Shoxrux Asadov ·{" "}
            <a href="https://hyperheadz.uz" className="footer__company" {...external}>
              {t.company}
            </a>
          </span>
        </span>
      </div>
    </footer>
  );
}
